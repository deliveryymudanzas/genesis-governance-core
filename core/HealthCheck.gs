/**
 * GENESIS — Health Check (diagnóstico rápido)
 * Añade estas dos líneas a tu doGet(e) para habilitar el endpoint:
 *   if ((e && e.parameter && e.parameter.api) === 'diag') return _json(healthCheck(e));
 *
 * Luego abre: /exec?api=diag
 */

function healthCheck(e) {
  const out = {};
  try {
    const sp = PropertiesService.getScriptProperties();
    const props = sp.getProperties();

    // --- 1) Templates requeridas ---
    const templates = [
      'frontend_exec_brand',
      'frontend_exec_brand_dark',
      'frontend_tech_brand',
      'frontend_tech_brand_dark',
      'frontend_exec_brand_public',
      'frontend_tech_brand_public'
    ];
    const templateStatus = {};
    templates.forEach(name => templateStatus[name] = _templateExists(name));

    // --- 2) Propiedades ---
    const requiredProps = ['SHEET_ID'];
    const recommendedProps = [
      'EXEC_URL','SHEET_URL','OPS_EMAIL',
      'BRAND_NAME','BRAND_COLOR','BRAND_ACCENT','BRAND_LOGO_URL',
      'PUBLIC_DEMO','DEMO_BANNER_TEXT'
    ];
    const propStatus = {};
    requiredProps.concat(recommendedProps).forEach(k => {
      propStatus[k] = { present: props.hasOwnProperty(k), value: props[k] || '' };
    });

    // --- 3) Hoja y KPIs ---
    let sheetInfo = {};
    try {
      const ss = SpreadsheetApp.openById(props.SHEET_ID);
      const sh = ss.getSheetByName('kpis');
      if (!sh) throw new Error("Falta hoja 'kpis'");
      const values = sh.getDataRange().getValues();
      const headers = (values[0] || []).map(h => String(h).toLowerCase());
      const requiredCols = ['kpi','value','target','unit'];
      const hasAllCols = requiredCols.every(c => headers.includes(c));
      const rows = values.slice(1).filter(r => r.join('').trim() !== '');
      const kmap = Object.fromEntries(rows.map(r => [String(r[0]).toLowerCase(), r]));
      const requiredKpis = ['latencia_ms','automatizacion_pct','costo_usd','rechazos'];
      const hasAllKpis = requiredKpis.every(k => !!kmap[k]);
      sheetInfo = {
        ok: !!sh && hasAllCols && hasAllKpis,
        sheetName: sh ? sh.getName() : null,
        columnsOk: hasAllCols,
        requiredKpisOk: hasAllKpis,
        rows: rows.length
      };
    } catch (errSheet) {
      sheetInfo = { ok:false, error: String(errSheet) };
    }

    // --- 4) Triggers ---
    const triggers = ScriptApp.getProjectTriggers().map(t => ({
      handler: t.getHandlerFunction(),
      type: String(t.getEventType && t.getEventType() || ''),
      source: String(t.getTriggerSource && t.getTriggerSource() || '')
    }));
    const triggerOk = triggers.some(t => t.handler === 'heartbeat') &&
                      (triggers.some(t => t.handler === 'alertLowTrust') || true); // opcional

    // --- 5) Funciones de guardia (demo) ---
    const guards = {
      has_isPublicDemo: (typeof _isPublicDemo_ === 'function'),
      has_guardedIngest: (typeof _guardedIngest_ === 'function')
    };

    // --- 6) Resumen ---
    const templatesOk = Object.values(templateStatus).every(Boolean);
    const propsOk = requiredProps.every(k => propStatus[k].present);
    const ok = !!(templatesOk && propsOk && sheetInfo.ok);

    out.ok = ok;
    out.templates = templateStatus;
    out.properties = propStatus;
    out.sheet = sheetInfo;
    out.triggers = { list: triggers, ok: triggerOk };
    out.guards = guards;
    out.demoActive = (typeof _isPublicDemo_ === 'function') ? _isPublicDemo_(e) : (String(props.PUBLIC_DEMO || 'false').toLowerCase() === 'true');
    out.timestamp = new Date();
    return out;
  } catch (err) {
    return { ok:false, error:String(err), timestamp:new Date() };
  }
}

function _templateExists(name) {
  try {
    HtmlService.createTemplateFromFile(name);
    return true;
  } catch (e) {
    return false;
  }
}

