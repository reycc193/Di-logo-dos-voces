# 📱 GUÍA PARA GENERAR EL APK — Diálogo de Voces
## Sin programar · Sin Android Studio · 15 minutos

---

## LO QUE NECESITAS

✅ Cuenta gratuita en GitHub (github.com)
✅ Los 5 archivos de este ZIP
✅ 15 minutos

---

## PASO 1 — SUBIR A GITHUB PAGES (5 min)

### 1.1 Crear repositorio

1. Ve a **github.com** → inicia sesión
2. Clic en **"New"** (botón verde arriba a la izquierda)
3. Nombre del repositorio: `dialogo-voces`
4. Selecciona **"Public"**
5. Marca ✅ **"Add a README file"**
6. Clic en **"Create repository"**

### 1.2 Subir los archivos

1. En tu repositorio, clic en **"Add file" → "Upload files"**
2. Arrastra y suelta los **5 archivos** del ZIP:
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `icon-192.png`
   - `icon-512.png`
3. En el campo de texto escribe: `Subir app`
4. Clic en **"Commit changes"**

### 1.3 Activar GitHub Pages

1. Clic en **"Settings"** (pestaña del repositorio)
2. Menú izquierdo → **"Pages"**
3. En "Branch" selecciona **"main"** y carpeta **"/ (root)"**
4. Clic en **"Save"**
5. Espera 2-3 minutos
6. Aparecerá: **"Your site is live at https://TU_USUARIO.github.io/dialogo-voces/"**

⚠️ **Copia esa URL — la necesitas en el Paso 2**

---

## PASO 2 — GENERAR APK CON PWABUILDER (5 min)

1. Ve a **pwabuilder.com**
2. Pega tu URL de GitHub Pages:
   ```
   https://TU_USUARIO.github.io/dialogo-voces/
   ```
3. Clic en **"Start"**
4. Espera 30 segundos — analiza tu app
5. Verás puntuación verde ✅ (la app cumple todos los requisitos PWA)
6. Clic en **"Package for stores"**
7. Clic en **"Android"**
8. Clic en **"Generate Package"**
9. Configuración (puedes dejar los valores por defecto):
   - Package ID: `cu.icsa.dialogovoces`
   - App Name: `Diálogo de Voces`
   - Version: `1.0`
10. Clic en **"Generate"**
11. Se descarga un **ZIP con el APK dentro** ✅

---

## PASO 3 — INSTALAR EN EL ANDROID (3 min)

### Método A: Por WhatsApp o correo
1. Extrae el APK del ZIP descargado
2. Envíatelo por WhatsApp o correo electrónico
3. En el teléfono, abre el archivo APK
4. Si aparece advertencia → **"Instalar de todos modos"**
5. Activa: **Ajustes → Seguridad → Instalar fuentes desconocidas**
6. Vuelve al APK y clic en **"Instalar"** ✅

### Método B: Cable USB
1. Conecta el Android a la computadora
2. Copia el APK al teléfono
3. Ábrelo desde el administrador de archivos

---

## ✅ VERIFICACIÓN

Al abrir la app deberías ver:
- [ ] Pantalla con las tarjetas de Martí y Fidel
- [ ] Al tocar una tarjeta → animación cinemática → chat
- [ ] Funciona SIN internet (modo offline)
- [ ] Menú: Diálogo · Debate · Dúo · Evaluar · Juegos · Sesiones

---

## ❓ PROBLEMAS FRECUENTES

| Problema | Solución |
|---|---|
| PWABuilder dice "no manifest" | Espera 5 min y vuelve a intentar |
| Puntuación baja en PWABuilder | Asegúrate de subir los 5 archivos |
| APK no instala | Activa "Fuentes desconocidas" en Ajustes |
| Pantalla en blanco | Verifica que subiste `index.html` (no `dialogo-voces.html`) |

---

## 🔄 ACTUALIZAR LA APP

Para cambiar contenido en el futuro:
1. Ve a tu repositorio en GitHub
2. Clic en `index.html` → ✏️ (editar)
3. Haz los cambios → **"Commit changes"**
4. La app se actualiza automáticamente

---

*Diálogo de Voces · Martí & Fidel · ICSA Property Management · 2025*
