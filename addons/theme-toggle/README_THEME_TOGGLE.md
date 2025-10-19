# GENESIS — Theme Toggle Add-on

Este paquete añade un **botón Cambiar tema** al header que alterna `?theme=dark/light`
y **preserva el resto de parámetros** (p. ej. `mode=tech`).

## Incluye
- `frontend_exec_brand.html` (claro con toggle)
- `frontend_exec_brand_dark.html` (oscuro con toggle)
- `frontend_tech_brand.html` (claro con toggle)
- `frontend_tech_brand_dark.html` (oscuro con toggle)

> Asume que ya usas un `doGet(e)` compatible con el parámetro `theme` (por ejemplo, el del paquete *DarkMode*).

## Cómo aplicar
1) Sube/actualiza estos 4 archivos HTML en tu proyecto Apps Script.
2) **Implementar → Administrar implementaciones → Editar → Actualizar**.
3) Listo: prueba `/exec` y `/exec?theme=dark`. El botón alterna claro/oscuro.
