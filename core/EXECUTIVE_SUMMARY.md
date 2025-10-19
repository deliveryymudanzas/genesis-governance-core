# Resumen ejecutivo — GENESIS Governance Core (Apps Script)

**Fecha:** 2025-10-19 21:05 UTC

## Enlaces
- **WebApp – Ejecutivo:** https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec
- **WebApp – Técnico:** https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec?mode=tech
- **Google Sheet (KPIs):** https://docs.google.com/spreadsheets/d/11P1u8NmWnPYYquQPniMI6HjUdqF8VHnDjBtNFllDj3M/edit?usp=drivesdk

---

**Qué verás en el Tablero Ejecutivo**
- Trust Score actual (0–100)
- Estado de Autopilot (ON/OFF)
- 4 KPIs principales (latencia, automatización, costo, rechazos)
- Narrativa operativa con recomendaciones

**Qué incluye el Panel Técnico**
- KPIs con delta (diferencia vs meta)
- Botón de prueba para ingerir eventos
- Ejemplo de `curl` para integrar con el API

**KPIs (esquema requerido en la hoja `kpis`)**
```
kpi,value,target,unit
latencia_ms,290,300,ms
automatizacion_pct,82,80,%
costo_usd,1.00,1.00,USD
rechazos,0,0,count
```

**Contrato de API (mínimo)**
- `POST https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec` con `{"type":"get_state"}` → retorna estado.
- `POST https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec` con `{"type":"ingest_event","source":"cli","payload":{...}}` → registra evento en `events`.

**Notas**
- Umbral por defecto: `TRUST_FLOOR = 60` (bloquea Autopilot si el score cae).
- Diagnóstico opcional: `https://script.google.com/macros/s/AKfycbyQy-ye_XNTChLBqs0niTe-U8ZEFgAf3OrEN0IL7OOSL5-Yn7WBEIjNZuMFhfyu9BgF/exec?api=state` retorna JSON con el estado.
