# GENESIS — Runbook de Operación (v1)
**Fecha:** 2025-10-19 21:39

## 0. Objetivo y alcance
Asegurar disponibilidad del tablero, corrección de KPIs y reacciones dentro del SLA cuando `trustScore < TRUST_FLOOR`.

## 1. Roles
- **Owner Apps Script:** responsable de implementaciones y permisos.
- **On-call (Soporte):** responde alertas y escalaciones.
- **Data Ops:** integra/valida KPIs en la hoja.

## 2. SLO/SLA recomendados
- Uptime WebApp ≥ 99% mensual.
- Latencia objetivo < 300 ms; Automatización > 80%; Costo ≤ 1.00 USD; Rechazos = 0.
- Reacción ante `trustScore < TRUST_FLOOR` ≤ 30 min.

## 3. Dependencias
- Google Apps Script (runtime V8, permisos de Sheets, email y fetch si aplica).
- Google Sheet (`kpis` y `events`).
- (Opcional) Slack Incoming Webhook.

## 4. Operación diaria
1) Revisar **Ejecutivo** (`/exec`): score, Autopilot, narrativa, 4 KPIs.
2) Revisar **Técnico** (`/exec?mode=tech`): Δ vs meta, botón evento (prueba semanal).
3) Confirmar que **triggers** existen: `heartbeat` (1h) y `alertLowTrust` (15m si habilitado).
4) Auditoría: hoja `events` (novedades de las últimas 24 h).

## 5. Alertas
- **Email**: destinatario `OPS_EMAIL`. Informe incluye Autopilot, score, enlaces y estado JSON.
- **Slack**: mensaje con score, KPIs y enlaces (si configurado).
- Anti-spam: máx. 1 alerta / 30 min.

## 6. Gestión de incidentes
1) Ver `?api=state` → confirmar datos.
2) Abrir `kpis` → corregir valores fuera de rango / formateo.
3) Si el score sigue bajo:
   - Aumentar umbral de control o desactivar temporalmente Autopilot en procesos dependientes.
4) **Registro:** crear fila en `events` con la causa y la acción.
5) **Cierre:** confirmar recuperación del score y notificar al canal correspondiente.

## 7. Cambios y releases
- Editar código → **Administrar implementaciones → Nueva versión**.
- Probar en **staging** (acceso limitado), luego promover a **prod**.
- Mantener changelog (v1.1: KPIs reales; v1.2: alertas; v1.3: branding; v1.4: dark mode).

## 8. Accesos y permisos
- WebApp: “Cualquiera con el enlace” o “Usuarios del dominio” según política.
- Sheet: Editors (operación), Viewers (stakeholders). Proteger encabezados/targets/units.

## 9. Backups y auditoría
- Apps Script: historial de versiones.
- Sheet: versión semanal y export CSV de `kpis` y `events` (Drive/Backup).

## 10. Métricas de operación
- Total de alertas/semana, MTTD/MTTR, % tiempo con Autopilot ON, Δ promedio vs meta por KPI.
