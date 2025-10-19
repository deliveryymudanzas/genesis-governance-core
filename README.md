# GENESIS Governance Core

**Sistema de Monitoreo y Gobernanza basado en Google Apps Script**

GENESIS Governance Core es una plataforma de monitoreo en tiempo real que proporciona visibilidad completa del estado operativo de sistemas mediante un **Trust Score** (Puntaje de Confianza), KPIs clave y paneles de control diferenciados para perfiles ejecutivos y técnicos.

---

## 🎯 Características Principales

- **Trust Score Dinámico**: Cálculo automático de confianza basado en KPIs operativos (latencia, automatización, costo, rechazos)
- **Vistas Diferenciadas**: Paneles ejecutivos y técnicos con información adaptada a cada audiencia
- **Sistema de Alertas**: Notificaciones automáticas por email y Slack cuando el Trust Score cae por debajo del umbral
- **API de Ingesta**: Endpoint para registrar eventos y consultar el estado del sistema programáticamente
- **Branding Personalizable**: Configuración de marca (colores, logo, nombre) mediante propiedades de script
- **Modo Oscuro**: Soporte completo para tema claro/oscuro con alternancia dinámica
- **Perfil Demo Público**: Modo de solo lectura para compartir el tablero sin riesgo
- **Health Check**: Diagnóstico automático de configuración y estado del sistema

---

## 📁 Estructura del Proyecto

```
genesis-governance-core/
├── core/                          # Núcleo del sistema
│   ├── Code.gs                    # Lógica principal y API
│   ├── HealthCheck.gs             # Diagnóstico del sistema
│   ├── frontend_exec.html         # Vista ejecutiva
│   ├── frontend_tech.html         # Vista técnica
│   ├── appsscript.json            # Manifiesto de Apps Script
│   ├── EXECUTIVE_SUMMARY.md       # Resumen ejecutivo
│   ├── HANDOFF.md                 # Guía de despliegue
│   └── ACTION_PLAN.md             # Plan de acción
│
├── addons/                        # Extensiones modulares
│   ├── branding/                  # Personalización de marca
│   ├── dark-mode/                 # Tema oscuro
│   ├── theme-toggle/              # Alternador de tema
│   ├── email-alerts/              # Alertas por email y Slack
│   ├── public-demo/               # Perfil de demostración pública
│   └── health-check/              # Diagnóstico de configuración
│
└── docs/                          # Documentación operativa
    ├── TECH_SUMMARY.md            # Resumen técnico completo
    ├── RUNBOOK.md                 # Manual de operaciones
    ├── DEPLOY_PLAN.md             # Plan de despliegue
    └── NEXT_ACTIONS.txt           # Acciones recomendadas
```

---

## 🚀 Inicio Rápido

### Requisitos Previos

- Cuenta de Google con acceso a Google Apps Script
- Google Sheet para almacenar KPIs
- (Opcional) Webhook de Slack para alertas

### Instalación Básica

1. **Crear un nuevo proyecto en Apps Script**
   - Ir a [script.google.com](https://script.google.com)
   - Crear un nuevo proyecto

2. **Subir los archivos del núcleo**
   - Copiar el contenido de `core/Code.gs` y `core/HealthCheck.gs`
   - Crear archivos HTML: `frontend_exec.html` y `frontend_tech.html`
   - Actualizar el manifiesto con el contenido de `appsscript.json`

3. **Configurar propiedades del script**
   ```javascript
   function applyDeploymentConfig() {
     const sp = PropertiesService.getScriptProperties();
     sp.setProperties({
       SHEET_ID: 'TU_SHEET_ID_AQUI',
       OPS_EMAIL: 'ops@tudominio.com',
       BRAND_NAME: 'TU_MARCA',
       BRAND_COLOR: '#191D25',
       BRAND_ACCENT: '#14B8A6',
       BRAND_LOGO_URL: 'https://tu-logo-url.com/logo.png'
     }, true);
   }
   ```

4. **Ejecutar setup inicial**
   - Ejecutar la función `applyDeploymentConfig()`
   - Ejecutar la función `setup()` para crear la estructura de datos
   - (Opcional) Ejecutar `setupAlerts()` para activar alertas

5. **Implementar como Web App**
   - Implementar → Nueva implementación → Aplicación web
   - Ejecutar como: propietario
   - Acceso: según tu política (dominio o público)

### Verificación

Acceder al endpoint de diagnóstico:
```
https://script.google.com/macros/s/TU_DEPLOYMENT_ID/exec?api=diag
```

Si `"ok": true`, el sistema está correctamente configurado.

---

## 📊 Estructura de KPIs

La hoja `kpis` en Google Sheets debe seguir este formato:

| kpi | value | target | unit |
|-----|-------|--------|------|
| latencia_ms | 290 | 300 | ms |
| automatizacion_pct | 82 | 80 | % |
| costo_usd | 1.00 | 1.00 | USD |
| rechazos | 0 | 0 | count |

---

## 🔌 API

### Obtener Estado del Sistema

```bash
curl -X POST "https://script.google.com/macros/s/TU_DEPLOYMENT_ID/exec" \
  -H "Content-Type: application/json" \
  -d '{"type":"get_state"}'
```

### Ingerir Evento

```bash
curl -X POST "https://script.google.com/macros/s/TU_DEPLOYMENT_ID/exec" \
  -H "Content-Type: application/json" \
  -d '{"type":"ingest_event","source":"cli","payload":{"demo":true}}'
```

### Diagnóstico del Sistema

```bash
curl "https://script.google.com/macros/s/TU_DEPLOYMENT_ID/exec?api=diag"
```

---

## 🎨 Addons Disponibles

### Branding
Personaliza colores, logo y nombre de la marca mediante propiedades de script.

**Instalación**: Ver `addons/branding/README_BRANDING.md`

### Dark Mode
Soporte completo para tema oscuro con parámetro `?theme=dark`.

**Instalación**: Ver `addons/dark-mode/README_DARKMODE.md`

### Theme Toggle
Botón para alternar entre tema claro y oscuro preservando otros parámetros.

**Instalación**: Ver `addons/theme-toggle/README_THEME_TOGGLE.md`

### Email & Alerts
Sistema de alertas automáticas por email y Slack cuando el Trust Score es bajo.

**Instalación**: Ver `addons/email-alerts/README_APPLY_ALERTS.md`

### Public Demo Profile
Modo de solo lectura para compartir el tablero públicamente sin riesgo.

**Instalación**: Ver `addons/public-demo/README_PUBLIC_DEMO.md`

### Health Check
Diagnóstico automático de configuración, templates, propiedades y triggers.

**Instalación**: Ver `addons/health-check/README_HEALTHCHECK.md`

---

## 📖 Documentación

- **[Resumen Técnico](docs/TECH_SUMMARY.md)**: Descripción detallada de todos los componentes
- **[Runbook de Operaciones](docs/RUNBOOK.md)**: Procedimientos diarios, alertas e incidentes
- **[Plan de Despliegue](docs/DEPLOY_PLAN.md)**: Guía paso a paso para producción
- **[Handoff](core/HANDOFF.md)**: Instrucciones de despliegue y operación

---

## 🔐 Seguridad

- **Acceso a la WebApp**: Configurable por dominio o público
- **Permisos del Sheet**: Lectura para viewers, edición solo para operación
- **Modo Demo**: Bloquea la ingesta de eventos en modo público
- **Scopes requeridos**: `script.send_mail`, `script.external_request`, `spreadsheets`

---

## 📈 Métricas de Éxito

- **Uptime**: > 99%
- **Latencia**: < 300ms
- **Automatización**: > 80%
- **Costo por ciclo**: ≤ 1 USD
- **Rechazos**: 0
- **Tiempo de reacción ante score bajo**: < 30 minutos

---

## 🛠️ Mantenimiento

### Actualización de KPIs
Editar directamente la hoja `kpis` respetando el formato `kpi | value | target | unit`.

### Ajuste del Trust Score
Modificar la función `_computeTrustScore()` en `Code.gs` según las necesidades del negocio.

### Cambio de Umbral
Ajustar `TRUST_FLOOR` en la constante `CONFIG` (valor por defecto: 60).

---

## 📝 Licencia

Este proyecto está disponible bajo licencia MIT.

---

## 👥 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o pull request para sugerencias o mejoras.

---

## 📞 Soporte

Para preguntas o soporte, contactar al equipo de operaciones en `ops@tudominio.com`.

---

**Versión**: 1.0  
**Fecha**: 2025-10-19  
**Autor**: Manus AI

