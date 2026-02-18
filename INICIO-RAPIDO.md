# ⚡ Inicio Rápido - Para Principiantes

## 🎯 Lo que vas a hacer (en orden)

### ✅ Paso 1: Configurar Supabase (5 minutos)

Ya tienes tu cuenta de Supabase. Ahora:

1. **Crear la tabla de tareas:**
   - En Supabase, busca el icono **</>** (SQL Editor) en el menú izquierdo
   - Clic en **"New query"**
   - Copia TODO el código SQL del archivo `README.md` (sección "Crear la tabla de tareas")
   - Pega en el editor
   - Clic en **"Run"** (botón verde abajo)
   - ✅ Deberías ver "Success"

2. **Copiar tus credenciales:**
   - En Supabase, clic en el icono **⚙️** (Settings) abajo en el menú
   - Clic en **"API"**
   - Copia el **"Project URL"** (ejemplo: `https://xxxxx.supabase.co`)
   - Copia el **"anon public"** (una clave larga que empieza con `eyJ...`)

3. **Pegar en tu código:**
   - Abre el archivo `app.js` en tu editor
   - Busca las líneas que dicen `TU_SUPABASE_URL` y `TU_SUPABASE_ANON_KEY`
   - Reemplázalas con tus credenciales (entre comillas)
   - Guarda el archivo

### ✅ Paso 2: Probar localmente (2 minutos)

1. Abre el archivo `index.html` con tu navegador (doble clic)
2. Deberías ver tu To-Do List
3. Prueba añadir una tarea
4. Si funciona, ¡ya está! 🎉

### ✅ Paso 3: Subir a GitHub (10 minutos)

**Opción A - Con GitHub Desktop (MÁS FÁCIL):**

1. Descarga [GitHub Desktop](https://desktop.github.com)
2. Instala e inicia sesión con tu cuenta de GitHub
3. Clic en **"File"** → **"Add local repository"**
4. Selecciona la carpeta de tu proyecto
5. Si dice "not a git repository", clic en **"create a repository"**
6. Clic en **"Publish repository"**
7. Desmarca **"Keep this code private"** (para que sea público)
8. Clic en **"Publish repository"**
9. ✅ ¡Ya está en GitHub!

**Opción B - Con comandos (si sabes usar la terminal):**

```bash
git init
git add .
git commit -m "Mi primera To-Do List"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/todo-list-realtime.git
git push -u origin main
```

### ✅ Paso 4: Publicar en Netlify (5 minutos)

1. Ve a [netlify.com](https://netlify.com)
2. Clic en **"Sign up"** → **"Sign up with GitHub"**
3. Autoriza a Netlify
4. Clic en **"Add new site"** → **"Import an existing project"**
5. Clic en **"GitHub"**
6. Busca tu repositorio `todo-list-realtime` y selecciónalo
7. Deja todo como está y clic en **"Deploy site"**
8. Espera 1-2 minutos
9. ✅ ¡Tu sitio está en línea!

Netlify te dará una URL como: `https://random-name-123456.netlify.app`

### 🎉 ¡Terminaste!

Ahora puedes:
- Abrir la URL en tu PC
- Abrir la misma URL en tu celular
- Añadir tareas en un dispositivo
- Ver cómo aparecen instantáneamente en el otro

---

## 🆘 ¿Necesitas ayuda?

### No funciona localmente
- ¿Copiaste bien las credenciales de Supabase en `app.js`?
- ¿Ejecutaste el código SQL en Supabase?
- Abre la consola del navegador (F12) para ver errores

### No puedo subir a GitHub
- Usa GitHub Desktop, es mucho más fácil
- O crea el repositorio en GitHub primero y sigue las instrucciones que te da

### No aparece en Netlify
- Espera 2-3 minutos, a veces tarda
- Verifica que el repositorio sea público en GitHub
- Revisa el log de despliegue en Netlify para ver errores

---

## 📚 ¿Qué tecnologías usaste?

- **HTML/CSS/JavaScript**: El código de tu página
- **Tailwind CSS**: Para que se vea bonito
- **Supabase**: Base de datos en la nube con sincronización en tiempo real
- **Git**: Para guardar versiones de tu código
- **GitHub**: Para almacenar tu código en línea
- **Netlify**: Para publicar tu sitio web gratis

¡Felicidades por tu primer proyecto! 🚀
