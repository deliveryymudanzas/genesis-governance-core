# GENESIS — Dark Mode Add-on (Apps Script)

## Qué incluye
- `Code_darkmode_patch.gs` → `doGet(e)` con parámetro `theme` (light/dark) y branding.
- `frontend_exec_brand_dark.html` → vista Ejecutiva oscura.
- `frontend_tech_brand_dark.html` → vista Técnica oscura.

## Cómo aplicar
1) Sube los dos HTML oscuros a tu proyecto Apps Script.
2) Reemplaza tu `doGet(e)` por el de `Code_darkmode_patch.gs` (o integra la lógica del parámetro `theme`).
3) Implementa de nuevo: **Implementar → Administrar implementaciones → Editar → Actualizar**.

## Cómo usar
- Modo claro (por defecto):
  - Ejecutivo: `/exec`
  - Técnico:   `/exec?mode=tech`
- **Modo oscuro**:
  - Ejecutivo: `/exec?theme=dark`
  - Técnico:   `/exec?mode=tech&theme=dark`

> Reutiliza tus mismas propiedades de marca: `BRAND_*`. Si no existen, se usan valores por defecto.
