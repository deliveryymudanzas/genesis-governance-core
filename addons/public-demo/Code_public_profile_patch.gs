/**
 * Public Demo Profile — Patch
 * Habilita modo DEMO (solo lectura) para despliegues públicos.
 * - Bloquea acciones de escritura (ingesta de eventos) cuando DEMO está activo.
 * - Expone una variable de plantilla `readOnly` y `demoBanner` para mostrar el ribbon.
 *
 * Propiedades (⚙️ Propiedades del Script):
 *  - PUBLIC_DEMO = "true" | "false"
 *  - DEMO_BANNER_TEXT (opcional) — texto del banner (por defecto: "Demo pública — Solo lectura").
 */

function _isPublicDemo_(e) {
  const sp = PropertiesService.getScriptProperties();
  const prop = String(sp.getProperty('PUBLIC_DEMO') || 'false').toLowerCase() === 'true';
  const qp = e && e.parameter && (
    String(e.parameter.demo || '').toLowerCase() === 'true' ||
    String(e.parameter.demo || '') === '1'
  );
  return prop || qp;
}

/**
 * Pega estas líneas dentro de tu doGet(e) actual **sin** reemplazar el resto:
 *   const isDemo = _isPublicDemo_(e);
 *   tpl.readOnly = isDemo;
 *   tpl.demoBanner = isDemo ? (PropertiesService.getScriptProperties().getProperty('DEMO_BANNER_TEXT') || 'Demo pública — Solo lectura') : '';
 *
 * Si usas createTemplateFromFile(...), asegúrate de setear esas propiedades en el template antes de evaluate().
 */

/** Envuelve la ingesta para bloquearla si es DEMO.
 *  Llama a esta función en tu doPost cuando type==='ingest_event':
 *    return _guardedIngest_(payload, e);
 */
function _guardedIngest_(payload, e) {
  if (_isPublicDemo_(e)) {
    return _json({ ok:false, error:'Read-only: Demo pública no permite ingesta.' }, 403);
  }
  // Llama a tu función real de ingesta si no es demo (ajusta el nombre si difiere)
  return _apiIngestEvent(payload);
}

/** Helpers útiles para setear perfiles de propiedades rápidamente */
function applyPublicProfile() {
  const sp = PropertiesService.getScriptProperties();
  sp.setProperties({
    PUBLIC_DEMO: 'true',
    DEMO_BANNER_TEXT: 'Demo pública — Solo lectura',
    OPS_EMAIL: '',            // desactiva email por defecto
    SLACK_WEBHOOK_URL: ''     // desactiva Slack por defecto
  }, true);
}

function applyInternalProfile() {
  const sp = PropertiesService.getScriptProperties();
  sp.setProperties({
    PUBLIC_DEMO: 'false',
    DEMO_BANNER_TEXT: ''
  }, true);
}
