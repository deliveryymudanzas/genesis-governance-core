/**
 * doGet con branding: inyecta variables de marca para usar en las plantillas.
 * Propiedades soportadas (⚙️ Propiedades del script):
 *  - BRAND_NAME        (p.ej. "GÉNESIS")
 *  - BRAND_COLOR       (p.ej. "#191D25")  // primario
 *  - BRAND_ACCENT      (p.ej. "#14B8A6")  // acento
 *  - BRAND_ACCENT_ALT  (p.ej. "#0F66B7")  // acento secundario (opcional, para gradiente)
 *  - BRAND_LOGO_URL    (p.ej. "https://drive.google.com/uc?export=view&id=...")
 */
function doGet(e) {
  const p = (e && e.parameter) || {};
  const sp = PropertiesService.getScriptProperties();
  const brand = {
    name:   sp.getProperty('BRAND_NAME')        || 'GÉNESIS',
    primary:sp.getProperty('BRAND_COLOR')       || '#191D25',
    accent: sp.getProperty('BRAND_ACCENT')      || '#14B8A6',
    accent2:sp.getProperty('BRAND_ACCENT_ALT')  || '#0F66B7',
    logo:   sp.getProperty('BRAND_LOGO_URL')    || ''
  };
  const view = (p.mode === "tech") ? "frontend_tech_brand" : "frontend_exec_brand";
  const tpl = HtmlService.createTemplateFromFile(view);
  tpl.brand = brand;
  return tpl.evaluate()
    .setTitle(brand.name + " — Gobernanza IA (" + (p.mode === "tech" ? "Técnico" : "Ejecutivo") + ")")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}
