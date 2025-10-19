/**
 * GÉNESIS — Núcleo de Gobernanza (Apps Script)
 * Variantes de audiencia: Ejecutivo (default) y Técnico (?mode=tech)
 */
const CONFIG = {
  SHEET_ID: PropertiesService.getScriptProperties().getProperty("SHEET_ID") || "",
  SHEET_KPIS: "kpis",
  SHEET_EVENTS: "events",
  TRUST_FLOOR: 60
};
function doGet(e) {
  var mode = (e && e.parameter && e.parameter.mode) || "exec";
  if ((e && e.parameter && e.parameter.api) === 'diag') return _json(healthCheck(e));
  var tpl = HtmlService.createTemplateFromFile(mode === "tech" ? "frontend_tech" : "frontend_exec");
  return tpl.evaluate()
    .setTitle("GÉNESIS — Gobernanza IA (" + (mode === "tech" ? "Técnico" : "Ejecutivo") + ")")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}
function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    const { type } = payload;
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
  if (!sh) throw new Error('Missing sheet "kpis"');
  const values = sh.getDataRange().getValues();
  const [headers, ...rows] = values;
  const idx = Object.fromEntries(headers.map((h, i) => [String(h).toLowerCase(), i]));
  return rows.filter(r => r.join("").trim() !== "").map(r => ({
    kpi:   r[idx["kpi"]]   || "",
    value: Number(r[idx["value"]]  || 0),
    target:Number(r[idx["target"]] || 0),
    unit:  r[idx["unit"]]  || "",
  }));
}
function _computeTrustScore(kpis) {
  const kv = Object.fromEntries(kpis.map(k => [String(k.kpi).toLowerCase(), k]));
  const latency = Number((kv["latencia_ms"]?.value)        ?? 300);
  const autoPct = Number((kv["automatizacion_pct"]?.value) ?? 80);
  const cost    = Number((kv["costo_usd"]?.value)          ?? 1.0);
  const rejects = Number((kv["rechazos"]?.value)           ?? 0);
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
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const sh = ss.getSheetByName(CONFIG.SHEET_EVENTS) || ss.insertSheet(CONFIG.SHEET_EVENTS);
  const now = new Date();
  sh.appendRow([now, payload.source || "api", JSON.stringify(payload)]);
  return _json({ ok: true, storedAt: now });
}
function setup() {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const kpis = ss.getSheetByName(CONFIG.SHEET_KPIS) || ss.insertSheet(CONFIG.SHEET_KPIS);
  if (kpis.getLastRow() === 0) {
    kpis.getRange(1, 1, 1, 4).setValues([["kpi", "value", "target", "unit"]]);
    kpis.appendRow(["latencia_ms", 290, 300, "ms"]);
    kpis.appendRow(["automatizacion_pct", 82, 80, "%"]);
    kpis.appendRow(["costo_usd", 1.00, 1.00, "USD"]);
    kpis.appendRow(["rechazos", 0, 0, "count"]);
  }
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === "heartbeat")) {
    ScriptApp.newTrigger("heartbeat").timeBased().everyHours(1).create();
  }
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
function getState() { return _getState(); }
function ingestTestEvent() { return _apiIngestEvent({ type: "ingest_event", source: "ui", payload: { test: true } }); }



function applyDeploymentConfig() {
  const sp = PropertiesService.getScriptProperties();
  sp.setProperties({
    // Proyecto (ajusta si cambia)
    SHEET_ID: '11P1u8NmWnPYYquQPniMI6HjUdqF8VHnDjBtNFllDj3M',
    EXEC_URL: 'https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec',
    SHEET_URL: 'https://docs.google.com/spreadsheets/d/11P1u8NmWnPYYquQPniMI6HjUdqF8VHnDjBtNFllDj3M/edit',

    // Alertas
    OPS_EMAIL: 'ops@tudominio.com',
    SLACK_WEBHOOK_URL: '',

    // Branding
    BRAND_NAME: 'GÉNESIS',
    BRAND_COLOR: '#191D25',
    BRAND_ACCENT: '#14B8A6',
    BRAND_ACCENT_ALT: '#0F66B7',
    BRAND_LOGO_URL: 'https://drive.google.com/uc?export=view&id=REEMPLAZA_ID_LOGO',

    // Guardia (informativo / futuro uso)
    ONCALL_EMAIL: 'soporte@tudominio.com',
    ONCALL_SCHEDULE: 'L-V 08:00–20:00 America/Mexico_City'
  }, true);
}

