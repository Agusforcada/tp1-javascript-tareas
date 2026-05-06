// 1. Captura de elementos del DOM
const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');

// 2. Inicializar el Array leyendo el localStorage (Persistencia)
// Si no hay nada guardado, iniciamos con un array vacío []
let tasks = JSON.parse(localStorage.getItem('misTareas')) || [];

// 3. Escuchar el evento de envío del formulario
taskForm.addEventListener('submit', (e) => {
    e.preventDefault(); 
    const taskText = taskInput.value.trim();

    if (taskText === '') return;

    // Validación extra: evitar duplicados
    const existe = tasks.some(task => task.texto.toLowerCase() === taskText.toLowerCase());
    if (existe) {
        alert('Esta tarea ya existe en tu lista.');
        return;
    }

    // Crear la tarea como un OBJETO
    const newTask = {
        id: Date.now(), // Generamos un ID único con la fecha actual
        texto: taskText,
        completada: false
    };

    tasks.push(newTask);
    taskInput.value = '';
    
    actualizarYRenderizar();
});

// 4. Función centralizada para guardar en LocalStorage y actualizar el DOM
function actualizarYRenderizar() {
    // Guardamos el array convertido a texto JSON
    localStorage.setItem('misTareas', JSON.stringify(tasks));
    renderTasks();
}

// 5. Función para inyectar los elementos en el HTML
function renderTasks() {
    taskList.innerHTML = ''; // Limpiamos antes de dibujar

    tasks.forEach((task) => {
        const li = document.createElement('li');
        // Usamos clases de Bootstrap y cambiamos el fondo si está completada
        li.className = `list-group-item d-flex justify-content-between align-items-center ${task.completada ? 'list-group-item-success' : ''}`;

        // Contenedor izquierdo: Checkbox + Texto
        const divInfo = document.createElement('div');
        
        // Checkbox para marcar completada
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'form-check-input me-3';
        checkbox.checked = task.completada;
        
        // Evento para cambiar el estado al hacer click en el checkbox
        checkbox.addEventListener('change', () => {
            task.completada = !task.completada; // Invierte el estado
            actualizarYRenderizar();
        });

        // Texto de la tarea
        const spanText = document.createElement('span');
        spanText.innerText = task.texto;
        if (task.completada) spanText.style.textDecoration = 'line-through';

        divInfo.appendChild(checkbox);
        divInfo.appendChild(spanText);

        // Botón derecho: Eliminar
        const btnDelete = document.createElement('button');
        btnDelete.className = 'btn btn-danger btn-sm';
        btnDelete.innerText = 'Eliminar';
        
        // Evento para eliminar la tarea filtrando por su ID
        btnDelete.addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            actualizarYRenderizar();
        });

        // Ensamblamos todo en el li
        li.appendChild(divInfo);
        li.appendChild(btnDelete);
        
        // Agregamos el li al DOM
        taskList.appendChild(li);
    });
}

// 6. Renderizado inicial al cargar la página por primera vez
renderTasks();