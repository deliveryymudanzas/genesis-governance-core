/**
 * GÉNESIS — Núcleo de Gobernanza (Apps Script)
 * Variantes: Ejecutivo (default) y Técnico (?mode=tech)
 */
const CONFIG = {
  SHEET_ID: PropertiesService.getScriptProperties().getProperty("SHEET_ID") || "",
  SHEET_KPIS: "kpis",
  SHEET_EVENTS: "events",
  TRUST_FLOOR: 60, // bloquea Autopilot si el TrustScore cae por debajo
};

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.api === "state") return _json(_getState()); // Diagnóstico opcional
  var mode = p.mode || "exec";
  var tpl = HtmlService.createTemplateFromFile(mode === "tech" ? "frontend_tech" : "frontend_exec");
  return tpl.evaluate()
    .setTitle("GÉNESIS — Gobernanza IA (" + (mode === "tech" ? "Técnico" : "Ejecutivo") + ")")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    const type = payload.type;
    if (type === "ingest_event") return _apiIngestEvent(payload);
    if (type === "get_state")    return _json(_getState());
    return _json({ ok: false, error: "Unknown type" }, 400);
  } catch (err) {
    return _json({ ok: false, error: String(err) }, 500);
  }
}

function _getState() {
  const kpis = _readKpis();
  const trustScore = _computeTrustScore(kpis);
  const narrative = _buildNarrative(kpis, trustScore);
  const autopilotBlocked = trustScore < CONFIG.TRUST_FLOOR;
  return { ok: true, kpis, trustScore, narrative, autopilotBlocked, updatedAt: new Date() };
}

function _readKpis() {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const sh = ss.getSheetByName(CONFIG.SHEET_KPIS);
  if (!sh) throw new Error("Missing sheet 'kpis'");
  const values = sh.getDataRange().getValues();
  const [headers, ...rows] = values;
  const idx = Object.fromEntries(headers.map((h,i)=>[String(h).toLowerCase(), i]));
  return rows
    .filter(r => r.join("").trim() !== "")
    .map(r => ({
      kpi:   r[idx["kpi"]]   || "",
      value: Number(r[idx["value"]]  || 0),
      target:Number(r[idx["target"]] || 0),
      unit:  r[idx["unit"]]  || "",
    }));
}

// Heurística simple de confianza
function _computeTrustScore(kpis) {
  const kv = Object.fromEntries(kpis.map(k => [String(k.kpi).toLowerCase(), k]));
  const latency = Number((kv["latencia_ms"]?.value)) ?? 0;
  const autoPct = Number((kv["automatizacion_pct"]?.value)) ?? 0;
  const cost    = Number((kv["costo_usd"]?.value)) ?? 0;
  const rejects = Number((kv["rechazos"]?.value)) ?? 0;

  let score = 100;
  const latOver = Math.max(0, latency - 300);
  score -= Math.min(30, Math.floor(latOver / 100) * 2);
  if (autoPct < 80) score -= Math.min(25, Math.round((80 - autoPct) * 0.8));
  const costOver = Math.max(0, cost - 1.0);
  score -= Math.min(24, Math.floor(costOver / 0.2) * 3);
  score -= Math.min(30, rejects * 6);
  return Math.max(0, Math.min(100, score));
}

function _buildNarrative(kpis, trustScore) {
  const ok = trustScore >= CONFIG.TRUST_FLOOR;
  if (!ok) return "⚠️ Riesgo alto: Autopilot bloqueado. Revisa latencia/costo o rechazos antes de reactivar.";
  return "✅ Operación estable. Gobernanza habilitada. Monitorear latencia, % automatización y costo por ciclo.";
}

function _apiIngestEvent(payload) {
  const ss  = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const sh  = ss.getSheetByName(CONFIG.SHEET_EVENTS) || ss.insertSheet(CONFIG.SHEET_EVENTS);
  const now = new Date();
  sh.appendRow([now, payload.source || "api", JSON.stringify(payload.payload || {})]);
  return _json({ ok: true, stored: true });
}

function setup() {
  const ss   = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const kpis = ss.getSheetByName(CONFIG.SHEET_KPIS) || ss.insertSheet(CONFIG.SHEET_KPIS);
  if (kpis.getLastRow() === 0) {
    kpis.getRange(1,1,1,4).setValues([["kpi","value","target","unit"]]);
    kpis.appendRow(["latencia_ms",        290, 300, "ms"]);
    kpis.appendRow(["automatizacion_pct", 82,   80,  "%"]);
    kpis.appendRow(["costo_usd",         1.00, 1.00,"USD"]);
    kpis.appendRow(["rechazos",            0,    0,  "count"]);
  }
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === "heartbeat")) {
    ScriptApp.newTrigger("heartbeat").timeBased().everyHours(1).create();
  }
  // activar alertas recurrentes (cada 15 min) si no existe el trigger
  setupAlerts();
}

function heartbeat() {
  const state = _getState();
  console.log("Heartbeat @", new Date(), "trust", state.trustScore);
}

function _json(obj, code) {
  const out = ContentService.createTextOutput(JSON.stringify(obj));
  out.setMimeType(ContentService.MimeType.JSON);
  if (code) out.setContent(JSON.stringify({ code, ...obj }));
  return out;
}

// Exponer funciones para google.script.run
function getState() { return _getState(); }
function ingestTestEvent() { return _apiIngestEvent({ type:"ingest_event", source:"ui", payload:{ test:true } }); }

/** =====================
 * ALERTAS — Email + Slack (opcional)
 * Requiere scopes: script.send_mail y script.external_request
 * Propiedades recomendadas:
 *  - OPS_EMAIL (email de destino, p. ej. ops@tu-dominio.com)
 *  - SLACK_WEBHOOK_URL (opcional; Incoming Webhook)
 *  - EXEC_URL, SHEET_URL (opcionales; para incluir links en el mensaje)
 * ===================== */
function alertLowTrust() {
  const st = _getState();
  if (st.trustScore >= CONFIG.TRUST_FLOOR) return;
  const sp = PropertiesService.getScriptProperties();
  const last = Number(sp.getProperty('ALERT_TS') || 0);
  const now  = Date.now();
  if (now - last < 30 * 60 * 1000) return; // máx 1 alerta cada 30 min

  try {
    _notifyEmail(st);
    _notifySlack(st);
  } finally {
    sp.setProperty('ALERT_TS', String(now));
  }
}

function _notifyEmail(state) {
  const to = PropertiesService.getScriptProperties().getProperty('OPS_EMAIL');
  if (!to) return;
  const execUrl  = PropertiesService.getScriptProperties().getProperty('EXEC_URL')  || '';
  const sheetUrl = PropertiesService.getScriptProperties().getProperty('SHEET_URL') || '';
  const subject  = `⚠️ Trust Score bajo: ${state.trustScore} ${state.autopilotBlocked ? '(AUTOPILOT OFF)' : ''}`;
  const bodyHtml =
    `Autopilot: <b>${state.autopilotBlocked ? 'OFF' : 'ON'}</b><br>` +
    `Trust Score: <b>${state.trustScore}</b><br>` +
    (execUrl ? `Exec: <a href="${execUrl}">${execUrl}</a><br>` : '') +
    (sheetUrl ? `Sheet: <a href="${sheetUrl}">${sheetUrl}</a><br>` : '') +
    `<pre style="white-space:pre-wrap">${JSON.stringify(state, null, 2)}</pre>`;
  MailApp.sendEmail({ to, subject, htmlBody: bodyHtml });
}

function _notifySlack(state) {
  const sp  = PropertiesService.getScriptProperties();
  const url = sp.getProperty('SLACK_WEBHOOK_URL');
  if (!url) return;
  const execUrl  = sp.getProperty('EXEC_URL')  || '';
  const sheetUrl = sp.getProperty('SHEET_URL') || '';
  const text =
    `:warning: Trust Score ${state.trustScore} ${state.autopilotBlocked ? '(AUTOPILOT OFF)' : ''}\n` +
    `KPIs: ${state.kpis.map(k => `${k.kpi}: ${k.value}${k.unit ? ' ' + k.unit : ''}`).join(', ')}\n` +
    (execUrl  ? `Exec: ${execUrl}\n`   : '') +
    (sheetUrl ? `Sheet: ${sheetUrl}\n` : '');
  UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({ text }),
    muteHttpExceptions: true
  });
}

function setupAlerts(){
  const exists = ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'alertLowTrust');
  if (!exists) ScriptApp.newTrigger('alertLowTrust').timeBased().everyMinutes(15).create();
}
