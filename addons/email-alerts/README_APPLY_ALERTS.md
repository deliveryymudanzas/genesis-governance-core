# Cómo aplicar las alertas (email + Slack)

1) Reemplaza el manifiesto por `appsscript_alerts.json` (o agrega los scopes nuevos).
2) Abre **⚙️ Propiedades del proyecto → Propiedades del script** y agrega:
   - OPS_EMAIL = ops@tu-dominio.com
   - (opcional) SLACK_WEBHOOK_URL = https://hooks.slack.com/services/…
   - (opcional) EXEC_URL = https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec
   - (opcional) SHEET_URL = https://docs.google.com/spreadsheets/d/11P1u8NmWnPYYquQPniMI6HjUdqF8VHnDjBtNFllDj3M/edit?usp=drivesdk
3) Abre tu `Code.gs` y pega el contenido de `Code_with_alerts.gs` (o solo el bloque de ALERTAS al final).
4) Ejecuta `setup()` (crea hojas/triggers) o `setupAlerts()` directamente para activar el trigger.
5) Implementa de nuevo: **Implementar → Administrar implementaciones → Editar → Actualizar**.
6) Prueba: baja automatizacion_pct a 50 o sube TRUST_FLOOR a 101 y corre `alertLowTrust()` manualmente.

URLs del proyecto:
- Ejecutivo: https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec
- Técnico:   https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec?mode=tech
- Sheet:     https://docs.google.com/spreadsheets/d/11P1u8NmWnPYYquQPniMI6HjUdqF8VHnDjBtNFllDj3M/edit?usp=drivesdk
