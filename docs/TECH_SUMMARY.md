# GENESIS — Resumen técnico de paquetes
**Fecha:** 2025-10-19 21:39

## 1) Paquete principal (código + docs)
- `Code.gs` — Backend (doGet/doPost, KPIs, Trust Score, narrativa, events, setup/heartbeat).
- `frontend_exec.html` — Tablero Ejecutivo.
- `frontend_tech.html` — Panel Técnico (Δ, botón evento, ejemplo curl).
- `appsscript.json` — Manifiesto V8 + scopes.
- `EXECUTIVE_SUMMARY.md`, `HANDOFF.md`, `ACTION_PLAN.md`.

**Integración:** Subir archivos al proyecto Apps Script, configurar `SHEET_ID`, ejecutar `setup()`, publicar WebApp.

## 2) Email & Alerts Add-on
- `appsscript_alerts.json` — manifiesto con scopes para MailApp y UrlFetch.
- `Code_with_alerts.gs` — agrega `alertLowTrust`, `_notifyEmail`, `_notifySlack`, `setupAlerts()`.
- `README_APPLY_ALERTS.md` — pasos para activar.
- `DELIVERY_EMAIL.txt` — plantilla de correo de entrega.

**Propiedades:** `OPS_EMAIL`, `SLACK_WEBHOOK_URL` (opcional), `EXEC_URL`, `SHEET_URL`.

## 3) Branding Preset
- `Code_branding_patch.gs` — doGet que inyecta `brand` (name, colors, logo).
- `frontend_exec_brand.html` / `frontend_tech_brand.html` — vistas con branding.
- `BrandPreset.gs` — función `applyBrandPreset()` para grabar propiedades BRAND_*.
- `README_BRANDING_PRESET.md` — instrucciones.

**Propiedades:** `BRAND_NAME`, `BRAND_COLOR`, `BRAND_ACCENT`, `BRAND_ACCENT_ALT`, `BRAND_LOGO_URL`.

## 4) Dark Mode Add-on
- `Code_darkmode_patch.gs` — doGet con parámetro `theme` (light/dark).
- `frontend_exec_brand_dark.html` / `frontend_tech_brand_dark.html` — vistas oscuras.
- `README_DARKMODE.md`.

**Uso:** `/exec?theme=dark` y `/exec?mode=tech&theme=dark`.

## 5) Theme Toggle Add-on
- 4 frontends (claro/oscuro) cada uno con botón **Cambiar tema** que preserva parámetros.
- `README_THEME_TOGGLE.md`.

**Uso:** Botón en el header alterna `?theme=dark/light` en todas las vistas.
