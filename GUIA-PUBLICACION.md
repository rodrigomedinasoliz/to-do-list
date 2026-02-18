# 🚀 Guía para Publicar tu To-Do List en Internet

## Paso 1: Subir a GitHub

### 1.1 Crear repositorio en GitHub

1. Ve a [github.com](https://github.com) e inicia sesión (o crea una cuenta gratis)
2. Haz clic en el botón **"+"** arriba a la derecha → **"New repository"**
3. Ponle un nombre, por ejemplo: `todo-list-realtime`
4. Déjalo en **"Public"** (público)
5. **NO marques** "Add a README file" (ya lo tienes)
6. Haz clic en **"Create repository"**

### 1.2 Subir tu código

GitHub te mostrará instrucciones. Abre la terminal en la carpeta de tu proyecto y ejecuta:

```bash
git init
git add .
git commit -m "Primera versión de mi To-Do List"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/todo-list-realtime.git
git push -u origin main
```

**Nota:** Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub.

Si te pide usuario y contraseña, usa un **Personal Access Token** en lugar de tu contraseña:
- Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
- Generate new token → Marca "repo" → Generate
- Copia el token y úsalo como contraseña

---

## Paso 2: Publicar en Netlify (GRATIS)

### 2.1 Conectar GitHub con Netlify

1. Ve a [netlify.com](https://netlify.com) y haz clic en **"Sign up"**
2. Elige **"Sign up with GitHub"** (más fácil)
3. Autoriza a Netlify para acceder a tus repositorios
4. Haz clic en **"Add new site"** → **"Import an existing project"**
5. Selecciona **"GitHub"**
6. Busca y selecciona tu repositorio `todo-list-realtime`

### 2.2 Configurar el despliegue

En la configuración de despliegue:
- **Branch to deploy:** main
- **Build command:** (déjalo vacío)
- **Publish directory:** (déjalo vacío o pon `.`)

Haz clic en **"Deploy site"**

### 2.3 ¡Listo!

En 1-2 minutos, Netlify te dará una URL como:
```
https://random-name-123456.netlify.app
```

¡Tu To-Do List ya está en línea! 🎉

### 2.4 Cambiar el nombre (opcional)

1. En Netlify, ve a **Site settings** → **Site details**
2. Haz clic en **"Change site name"**
3. Elige un nombre único, por ejemplo: `mi-todo-list-2025`
4. Tu nueva URL será: `https://mi-todo-list-2025.netlify.app`

---

## 🔄 Actualizar tu sitio

Cada vez que hagas cambios:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

Netlify detectará los cambios automáticamente y actualizará tu sitio en 1-2 minutos.

---

## 📱 Probar en tu celular

1. Abre la URL de Netlify en tu celular
2. Añade una tarea
3. Abre la misma URL en tu PC
4. ¡Verás la tarea aparecer instantáneamente! ⚡

---

## ❓ Problemas comunes

### "No se conecta a Supabase"
- Verifica que copiaste bien las credenciales en `app.js`
- Asegúrate de que ejecutaste el SQL en Supabase

### "Git no está instalado"
- Descarga Git desde [git-scm.com](https://git-scm.com)
- Reinicia tu terminal después de instalarlo

### "No puedo hacer push a GitHub"
- Usa un Personal Access Token en lugar de tu contraseña
- O usa GitHub Desktop (más fácil): [desktop.github.com](https://desktop.github.com)

---

## 🎓 ¿Qué aprendiste?

✅ Conectar una base de datos en tiempo real (Supabase)  
✅ Crear una interfaz moderna con Tailwind CSS  
✅ Usar Git para control de versiones  
✅ Publicar un sitio web en internet (Netlify)  
✅ Sincronización en tiempo real entre dispositivos  

¡Felicidades! 🎉
