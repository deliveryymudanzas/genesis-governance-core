# GENESIS — Health Check Add-on

## Qué es
Un diagnóstico rápido que valida:
- Plantillas HTML requeridas (branding, dark, público).
- Propiedades de Script (SHEET_ID, branding, alertas).
- Estructura de la hoja `kpis` y KPIs base.
- Triggers (`heartbeat`, `alertLowTrust` opcional).
- Guardia de Demo (funciones `_isPublicDemo_` y `_guardedIngest_`).

## Cómo usar
1) Crea un archivo nuevo en tu proyecto: `HealthCheck.gs` y pega el contenido.
2) En tu `doGet(e)`, añade:
   ```js
   if ((e && e.parameter && e.parameter.api) === 'diag') return _json(healthCheck(e));
   ```
3) Implementa o actualiza la WebApp.
4) Abre la URL: `/exec?api=diag` (obtendrás un JSON con el resultado).

## Qué revisar
- `ok: true` → todo correcto.
- `templates`: todas en `true`.
- `properties.SHEET_ID.present: true` y demás recomendadas.
- `sheet.ok: true`, `columnsOk: true`, `requiredKpisOk: true`.
- `triggers.ok: true` si existe `heartbeat` (y `alertLowTrust` si habilitaste alertas).
- `guards.*: true` si aplicaste el perfil Demo.

Pega el JSON en el chat si deseas una revisión final.
