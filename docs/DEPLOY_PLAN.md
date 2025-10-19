# GENESIS — Plan de despliegue a producción
**Fecha:** 2025-10-19 21:39

## A. Pre-requisitos
- `SHEET_ID` configurado y hoja `kpis` con columnas `kpi|value|target|unit`.
- `setup()` ejecutado (crea `kpis` y trigger `heartbeat`).

## B. Publicación de WebApp
1) Implementar → Nueva implementación → Aplicación web.
2) Ejecutar como: propietario. Acceso: dominio o público (según política).
3) Copiar URL `/exec` y `/exec?mode=tech`.

## C. Opcionales recomendados
- **Alertas:** cargar `Code_with_alerts.gs`, setear `OPS_EMAIL` (y Slack si aplica), ejecutar `setupAlerts()`.
- **Branding:** aplicar `BrandPreset.gs` (logo y colores).
- **Tema:** dark mode y toggle (subir plantillas y parche de `doGet`).

## D. QA (smoke test)
- Ejecutivo: score, 4 KPIs, narrativa, estado Autopilot.
- Técnico: Δ vs meta, botón “Enviar evento” → verificar aparición de hoja `events`.
- API:
```bash
curl -X POST "<URL_EXEC>" -H "Content-Type: application/json" -d '{"type":"get_state"}'
curl -X POST "<URL_EXEC>" -H "Content-Type: application/json" -d '{"type":"ingest_event","source":"cli","payload":{"demo":true}}'
```

## E. Seguridad
- Revisar “Quién tiene acceso” en la implementación y permisos del Sheet.
- Si es externo, considerar verificación de app o limitar por dominio.

## F. Entrega
- Compartir URLs (Exec/Tech), link del Sheet y paquete ZIP (código + docs).
- Anexar Runbook y contacto on-call.
