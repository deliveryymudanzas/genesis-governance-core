# Branding para GENESIS (Apps Script)

## Qué hace
- Inyecta **nombre, colores y logo** desde Propiedades del Script en las vistas Ejecutiva/Técnica.
- Nuevas plantillas: `frontend_exec_brand.html` y `frontend_tech_brand.html`.
- Parche de `doGet` para pasar `brand` al HTML.

## Propiedades (⚙️ Propiedades del script)
- BRAND_NAME = ACME
- BRAND_COLOR = #0F172A  (color primario)
- BRAND_ACCENT = #16A34A (acento)
- BRAND_LOGO_URL = https://.../logo.png

## Cómo aplicar
1) Crea dos archivos nuevos en tu proyecto:
   - `frontend_exec_brand.html`
   - `frontend_tech_brand.html`
   Pega su contenido (incluido en este paquete).
2) Reemplaza tu `doGet(e)` por el del archivo `Code_branding_patch.gs`.
3) Guarda. Luego **Implementar → Administrar implementaciones → Editar → Actualizar**.
4) Abre:
   - Ejecutiva (marca): `/exec`  (usa la nueva plantilla por defecto)
   - Técnica (marca): `/exec?mode=tech`

> Si quieres mantener las plantillas anteriores, cambia las líneas del patch que seleccionan el nombre del archivo HTML.
