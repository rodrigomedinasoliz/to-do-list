// ============================================
// 🔧 CONFIGURACIÓN DE SUPABASE
// ============================================
// ✅ Configuración completa y lista para usar
const SUPABASE_URL = 'https://jxtzhdxogvtusvjlfds.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp4dHpoemR4b2d5dHVzdmpsZmRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzNzM5NzUsImV4cCI6MjA4Njk0OTk3NX0.MYFEc4Z0C_BYaokZLRz81n0cGkH_6MDn6Bup8KkmBzQ';
// ============================================

let supabase;
let tasksSubscription;

// Inicializar Supabase
function initSupabase() {
    if (SUPABASE_URL === 'TU_SUPABASE_URL' || SUPABASE_ANON_KEY === 'TU_SUPABASE_ANON_KEY') {
        updateConnectionStatus('error', 'Configura Supabase en app.js');
        console.error('Por favor, configura las credenciales de Supabase en app.js');
        return false;
    }
    
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    return true;
}

// Elementos del DOM
const taskInput = document.getElementById('taskInput');
const addTaskForm = document.getElementById('addTaskForm');
const tasksList = document.getElementById('tasksList');
const emptyState = document.getElementById('emptyState');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const pendingTasksEl = document.getElementById('pendingTasks');

// Estado del tema
let isDark = true;

// Inicializar aplicación
async function init() {
    if (!initSupabase()) return;
    
    setupTheme();
    setupEventListeners();
    await loadTasks();
    subscribeToChanges();
}

// Configurar tema
function setupTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    isDark = savedTheme === 'dark';
    updateTheme();
}

function updateTheme() {
    if (isDark) {
        document.documentElement.classList.add('dark');
        themeIcon.textContent = '🌙';
    } else {
        document.documentElement.classList.remove('dark');
        themeIcon.textContent = '☀️';
    }
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function toggleTheme() {
    isDark = !isDark;
    updateTheme();
}

// Event Listeners
function setupEventListeners() {
    addTaskForm.addEventListener('submit', handleAddTask);
    themeToggle.addEventListener('click', toggleTheme);
}

// Añadir tarea
async function handleAddTask(e) {
    e.preventDefault();
    
    const title = taskInput.value.trim();
    if (!title) return;
    
    try {
        const { error } = await supabase
            .from('tareas')
            .insert([{ 
                title, 
                completed: false,
                created_at: new Date().toISOString()
            }]);
        
        if (error) throw error;
        
        taskInput.value = '';
        taskInput.focus();
    } catch (error) {
        console.error('Error al añadir tarea:', error);
        alert('Error al añadir la tarea. Verifica tu conexión.');
    }
}

// Cargar tareas
async function loadTasks() {
    try {
        updateConnectionStatus('loading', 'Cargando tareas...');
        
        const { data, error } = await supabase
            .from('tareas')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        
        renderTasks(data || []);
        updateConnectionStatus('connected', 'Conectado');
    } catch (error) {
        console.error('Error al cargar tareas:', error);
        updateConnectionStatus('error', 'Error de conexión');
    }
}

// Renderizar tareas
function renderTasks(tasks) {
    if (tasks.length === 0) {
        tasksList.innerHTML = '';
        emptyState.classList.remove('hidden');
        updateStats(0, 0, 0);
        return;
    }
    
    emptyState.classList.add('hidden');
    
    const completed = tasks.filter(t => t.completed).length;
    const pending = tasks.length - completed;
    updateStats(tasks.length, completed, pending);
    
    tasksList.innerHTML = tasks.map(task => createTaskElement(task)).join('');
    
    // Añadir event listeners a los botones
    tasks.forEach(task => {
        const taskEl = document.getElementById(`task-${task.uuid}`);
        if (taskEl) {
            taskEl.querySelector('.toggle-btn').addEventListener('click', () => toggleTask(task.uuid, !task.completed));
            taskEl.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.uuid));
        }
    });
}

// Crear elemento de tarea
function createTaskElement(task) {
    return `
        <div id="task-${task.uuid}" class="flex items-center gap-3 p-4 rounded-lg bg-gray-50 dark:bg-dark-hover hover:shadow-md transition-all duration-300 group">
            <button class="toggle-btn flex-shrink-0 w-6 h-6 rounded-full border-2 ${
                task.completed 
                    ? 'bg-green-500 border-green-500' 
                    : 'border-gray-300 dark:border-gray-600 hover:border-green-500'
            } transition-all duration-300 flex items-center justify-center">
                ${task.completed ? '<span class="text-white text-sm">✓</span>' : ''}
            </button>
            <span class="flex-1 ${
                task.completed 
                    ? 'line-through text-gray-400 dark:text-gray-500' 
                    : 'text-gray-800 dark:text-white'
            } transition-all duration-300">
                ${escapeHtml(task.title)}
            </span>
            <button class="delete-btn opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-300">
                🗑️
            </button>
        </div>
    `;
}

// Actualizar estadísticas
function updateStats(total, completed, pending) {
    totalTasksEl.textContent = total;
    completedTasksEl.textContent = completed;
    pendingTasksEl.textContent = pending;
}

// Toggle tarea completada
async function toggleTask(id, completed) {
    try {
        const { error } = await supabase
            .from('tareas')
            .update({ completed })
            .eq('uuid', id);
        
        if (error) throw error;
    } catch (error) {
        console.error('Error al actualizar tarea:', error);
        alert('Error al actualizar la tarea.');
    }
}

// Eliminar tarea
async function deleteTask(id) {
    try {
        const { error } = await supabase
            .from('tareas')
            .delete()
            .eq('uuid', id);
        
        if (error) throw error;
    } catch (error) {
        console.error('Error al eliminar tarea:', error);
        alert('Error al eliminar la tarea.');
    }
}

// Suscribirse a cambios en tiempo real
function subscribeToChanges() {
    tasksSubscription = supabase
        .channel('tareas-channel')
        .on('postgres_changes', 
            { event: '*', schema: 'public', table: 'tareas' }, 
            (payload) => {
                console.log('Cambio detectado:', payload);
                loadTasks();
            }
        )
        .subscribe((status) => {
            if (status === 'SUBSCRIBED') {
                updateConnectionStatus('connected', 'Sincronizado');
            }
        });
}

// Actualizar estado de conexión
function updateConnectionStatus(status, text) {
    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');
    
    const colors = {
        connected: 'bg-green-500',
        loading: 'bg-yellow-500',
        error: 'bg-red-500'
    };
    
    statusDot.className = `w-2 h-2 rounded-full ${colors[status] || 'bg-gray-400'}`;
    statusText.textContent = text;
}

// Utilidad para escapar HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Limpiar al cerrar
window.addEventListener('beforeunload', () => {
    if (tasksSubscription) {
        supabase.removeChannel(tasksSubscription);
    }
});

// Iniciar aplicación
init();
