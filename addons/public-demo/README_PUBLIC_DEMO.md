# GENESIS — Public Demo Profile

Este paquete habilita un **perfil público de solo lectura** para compartir el tablero sin riesgo.
Bloquea la ingesta de eventos y muestra un **banner de Demo**.

## Qué incluye
- `Code_public_profile_patch.gs` → utilidades y guard de demo (bloqueo de ingesta).
- `frontend_exec_brand_public.html` → Ejecutivo con banner Demo (solo lectura).
- `frontend_tech_brand_public.html` → Técnico con banner Demo (botón deshabilitado).

## Cómo aplicar (5 pasos)
1) Sube `Code_public_profile_patch.gs` a tu proyecto Apps Script.
2) En tu `doGet(e)` existente, **antes de `tpl.evaluate()`**, añade:
   ```js
   const isDemo = _isPublicDemo_(e);
   tpl.readOnly = isDemo;
   tpl.demoBanner = isDemo ? (PropertiesService.getScriptProperties().getProperty('DEMO_BANNER_TEXT') || 'Demo pública — Solo lectura') : '';
   ```
3) En tu `doPost(e)`, cuando manejes `"ingest_event"`, reemplaza la llamada directa por:
   ```js
   return _guardedIngest_(payload, e);
   ```
4) Crea dos nuevas plantillas HTML en el proyecto:
   - `frontend_exec_brand_public.html` (pega el contenido provisto)
   - `frontend_tech_brand_public.html` (pega el contenido provisto)
   Puedes mapearlas desde `doGet` con un parámetro (p. ej., `?public=1`) o reemplazar las vistas estándar si la demo será el default externo.
5) Activa propiedades del perfil Demo:
   - Ejecuta `applyPublicProfile()` (crea `PUBLIC_DEMO=true` y banner).
   - Implementa la WebApp con **“Cualquiera con el enlace”**.
   - Comparte el Sheet en **solo lectura** a “Cualquiera con el enlace” (si aplica).

## Uso
- Para forzar demo por query param (sin tocar propiedades): añade `?demo=1` a la URL.
- Para volver a interno: ejecuta `applyInternalProfile()` y **actualiza la implementación**.
