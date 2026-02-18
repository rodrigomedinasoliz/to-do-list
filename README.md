# 📝 To-Do List con Sincronización en Tiempo Real

Una aplicación moderna de lista de tareas con sincronización en tiempo real usando Supabase, diseñada con Tailwind CSS y modo oscuro elegante.

## ✨ Características

- ✅ Añadir, completar y eliminar tareas
- 🔄 Sincronización en tiempo real entre dispositivos
- 🌓 Modo oscuro/claro elegante
- 📊 Estadísticas de tareas (total, completadas, pendientes)
- 📱 Diseño responsive para móvil y escritorio
- ⚡ Interfaz rápida y fluida

## 🚀 Configuración

### 1. Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea una cuenta gratuita
2. Crea un nuevo proyecto
3. Espera a que el proyecto se inicialice (1-2 minutos)

### 2. Crear la tabla de tareas

En el panel de Supabase, ve a **SQL Editor** y ejecuta este código:

```sql
-- Crear tabla de tareas
CREATE TABLE tasks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    completed BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Crear política para permitir todas las operaciones (para desarrollo)
CREATE POLICY "Permitir todo acceso público" ON tasks
    FOR ALL
    USING (true)
    WITH CHECK (true);

-- Habilitar Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE tasks;
```

### 3. Obtener credenciales

1. En tu proyecto de Supabase, ve a **Settings** → **API**
2. Copia:
   - **Project URL** (algo como: `https://xxxxx.supabase.co`)
   - **anon/public key** (una clave larga que empieza con `eyJ...`)

### 4. Configurar la aplicación

Abre el archivo `app.js` y reemplaza estas líneas:

```javascript
const SUPABASE_URL = 'TU_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'TU_SUPABASE_ANON_KEY';
```

Con tus credenciales:

```javascript
const SUPABASE_URL = 'https://xxxxx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
```

### 5. Ejecutar la aplicación

Simplemente abre `index.html` en tu navegador. Para mejor experiencia, usa un servidor local:

**Opción 1 - Python:**
```bash
python -m http.server 8000
```

**Opción 2 - Node.js (npx):**
```bash
npx serve
```

**Opción 3 - VS Code:**
Instala la extensión "Live Server" y haz clic derecho en `index.html` → "Open with Live Server"

Luego abre `http://localhost:8000` en tu navegador.

## 📱 Probar sincronización

1. Abre la aplicación en tu PC
2. Abre la misma URL en tu celular (asegúrate de estar en la misma red)
3. Añade una tarea en un dispositivo
4. ¡Verás el cambio instantáneamente en el otro dispositivo! ⚡

## 🎨 Características del diseño

- **Modo oscuro por defecto** con toggle para cambiar
- **Animaciones suaves** en todas las interacciones
- **Diseño responsive** que se adapta a cualquier pantalla
- **Indicador de conexión** para saber el estado de sincronización
- **Estadísticas visuales** de tus tareas

## 🔒 Seguridad (Producción)

Para producción, deberías:

1. Implementar autenticación de usuarios
2. Modificar las políticas RLS para que cada usuario solo vea sus tareas:

```sql
-- Eliminar la política pública
DROP POLICY "Permitir todo acceso público" ON tasks;

-- Añadir columna de usuario
ALTER TABLE tasks ADD COLUMN user_id UUID REFERENCES auth.users(id);

-- Nueva política basada en usuario
CREATE POLICY "Los usuarios solo ven sus tareas" ON tasks
    FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);
```

## 🛠️ Tecnologías

- **Supabase** - Base de datos PostgreSQL con realtime
- **Tailwind CSS** - Framework de CSS utility-first
- **JavaScript Vanilla** - Sin frameworks, puro y rápido

## 📝 Licencia

MIT - Úsalo como quieras

---

¡Disfruta tu nueva To-Do List sincronizada! 🎉
