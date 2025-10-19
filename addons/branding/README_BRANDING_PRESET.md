# GENESIS — Branding Preset (Apps Script)

## Qué incluye
- `Code_branding_patch.gs` → `doGet(e)` que inyecta variables de marca en las plantillas.
- `frontend_exec_brand.html` y `frontend_tech_brand.html` → vistas con branding (gradiente en el título).
- `BrandPreset.gs` → función `applyBrandPreset()` para grabar las propiedades.

## Cómo aplicar (5 minutos)
1) En tu proyecto Apps Script, crea **dos archivos HTML** y pega el contenido de:
   - `frontend_exec_brand.html`
   - `frontend_tech_brand.html`
2) Reemplaza tu `doGet(e)` por el de `Code_branding_patch.gs`.
3) Crea un archivo `.gs` nuevo y pega `BrandPreset.gs`.
4) Sube tu logo a Drive → comparte "Cualquiera con el enlace" → copia el **ID** →
   reemplaza `ID_DEL_ARCHIVO` dentro de `applyBrandPreset()`.
5) Ejecuta `applyBrandPreset()` (te pedirá permisos si no los tenías).
6) **Implementar → Administrar implementaciones → Editar → Actualizar**.

## Variables de marca
- `BRAND_NAME` = "GÉNESIS"
- `BRAND_COLOR` = "#191D25"
- `BRAND_ACCENT` = "#14B8A6"
- `BRAND_ACCENT_ALT` = "#0F66B7" (opcional, para gradiente)
- `BRAND_LOGO_URL` = URL pública del logo (Drive: `https://drive.google.com/uc?export=view&id=...`)

## URLs
- Ejecutiva: `/exec`
- Técnica:   `/exec?mode=tech`
