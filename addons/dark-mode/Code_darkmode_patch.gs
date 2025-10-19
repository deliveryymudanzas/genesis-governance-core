/**
 * doGet con soporte de tema (light/dark) + branding.
 * Uso:
 *   /exec                → claro por defecto
 *   /exec?theme=dark     → tema oscuro
 *   /exec?mode=tech&theme=dark → panel técnico oscuro
 */
function doGet(e) {
  const p = (e && e.parameter) || {};
  const theme = (String(p.theme || '').toLowerCase() === 'dark') ? 'dark' : 'light';
  const sp = PropertiesService.getScriptProperties();
  const brand = {
    name:   sp.getProperty('BRAND_NAME')        || 'GÉNESIS',
    primary:sp.getProperty('BRAND_COLOR')       || '#191D25',
    accent: sp.getProperty('BRAND_ACCENT')      || '#14B8A6',
    accent2:sp.getProperty('BRAND_ACCENT_ALT')  || '#0F66B7',
    logo:   sp.getProperty('BRAND_LOGO_URL')    || ''
  };
  // escogemos plantilla según modo + tema
  var view;
  if (p.mode === 'tech') {
    view = (theme === 'dark') ? 'frontend_tech_brand_dark' : 'frontend_tech_brand';
  } else {
    view = (theme === 'dark') ? 'frontend_exec_brand_dark' : 'frontend_exec_brand';
  }
  const tpl = HtmlService.createTemplateFromFile(view);
  tpl.brand = brand;
  tpl.theme = theme;
  return tpl.evaluate()
    .setTitle(brand.name + " — Gobernanza IA (" + (p.mode === "tech" ? "Técnico" : "Ejecutivo") + (theme==='dark'?' · Dark':'') + ")")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}
