# HANDOFF — Cómo desplegar / operar

## Accesos
- **Ejecutivo:** https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec
- **Técnico:** https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec?mode=tech
- **Sheet (KPIs):** https://docs.google.com/spreadsheets/d/11P1u8NmWnPYYquQPniMI6HjUdqF8VHnDjBtNFllDj3M/edit?usp=drivesdk

## Despliegue (si se clona en otra cuenta)
1) Abrir https://script.google.com → Proyecto nuevo.
2) Subir: `Code.gs`, `frontend_exec.html`, `frontend_tech.html`.
3) Ver → Mostrar archivo de manifiesto → pegar `appsscript.json`.
4) Propiedades del script → agregar `SHEET_ID=<ID_de_tu_Sheet>`.
5) Ejecutar `setup()` y aceptar permisos (siembra `kpis`).
6) Implementar → Nueva implementación → **Aplicación web**
   - Ejecutar como: Yo (propietario)
   - Acceso: Cualquiera con el enlace (o dominio)
   - URLs resultantes: `/exec` (Ejecutivo), `/exec?mode=tech` (Técnico)

## API mínima (para QA / integración)
```bash
# Estado
curl -X POST "https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec" -H "Content-Type: application/json" -d '{"type":"get_state"}'

# Ingesta de evento
curl -X POST "https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec" -H "Content-Type: application/json" -d '{"type":"ingest_event","source":"cli","payload":{"demo":true}}'
```

## Operación
- Panel Técnico → botón “Enviar evento” crea/usa la pestaña `events`.
- Editar la hoja `kpis` respetando: `kpi | value | target | unit`.
- Ajustes: `_computeTrustScore` y `TRUST_FLOOR` en `Code.gs`.
