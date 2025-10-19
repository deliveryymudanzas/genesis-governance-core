/**
 * Aplica preset de marca "GÉNESIS".
 * Cambia ID_DEL_ARCHIVO por el ID real del logo en Drive.
 */
function applyBrandPreset() {
  const sp = PropertiesService.getScriptProperties();
  sp.setProperties({
    BRAND_NAME: 'GÉNESIS',
    BRAND_COLOR: '#191D25',     // primario (navy)
    BRAND_ACCENT: '#14B8A6',    // acento teal
    BRAND_ACCENT_ALT: '#0F66B7',// acento azul (gradiente)
    BRAND_LOGO_URL: 'https://drive.google.com/uc?export=view&id=ID_DEL_ARCHIVO'
  }, true);
}
