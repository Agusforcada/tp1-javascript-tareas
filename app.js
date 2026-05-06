// 1. Captura de elementos del DOM
const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const userSearchInput = document.querySelector('#user-search-input');
const userSearchResults = document.querySelector('#user-search-results');

// 2. Inicialización
let tasks = JSON.parse(localStorage.getItem('misTareas')) || [];
let usersFromAPI = [];

// Traer usuarios de la API ni bien carga la página
async function fetchUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        usersFromAPI = await response.json();
    } catch (error) {
        console.error('Error en API:', error);
    }
}
fetchUsers();

// 3. Lógica del Buscador
userSearchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    userSearchResults.innerHTML = '';
    if (searchTerm === '') return;

    const filteredUsers = usersFromAPI.filter(user => 
        user.name.toLowerCase().includes(searchTerm)
    );

    filteredUsers.forEach(user => {
        const li = document.createElement('li');
        li.className = 'list-group-item list-group-item-action';
        li.style.cursor = 'pointer';
        li.innerText = user.name;
        li.addEventListener('click', () => {
            userSearchInput.value = user.name;
            userSearchResults.innerHTML = '';
        });
        userSearchResults.appendChild(li);
    });
});

// 4. Lógica de Tareas
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = taskInput.value.trim();
    // Tomamos el valor del buscador como responsable (o 'Sin asignar')
    const responsable = userSearchInput.value.trim() || 'Sin asignar';

    if (taskText === '') return;

    const existe = tasks.some(task => task.texto.toLowerCase() === taskText.toLowerCase());
    if (existe) {
        alert('Esta tarea ya existe.');
        return;
    }

    const newTask = {
        id: Date.now(),
        texto: taskText,
        responsable: responsable, // Vinculamos el usuario
        completada: false
    };

    tasks.push(newTask);
    taskInput.value = '';
    userSearchInput.value = ''; // Limpiamos también el buscador
    actualizarYRenderizar();
});

function actualizarYRenderizar() {
    localStorage.setItem('misTareas', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task) => {
        const li = document.createElement('li');
        li.className = `list-group-item d-flex justify-content-between align-items-center ${task.completada ? 'list-group-item-success' : ''}`;

        const divInfo = document.createElement('div');
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'form-check-input me-3';
        checkbox.checked = task.completada;
        checkbox.addEventListener('change', () => {
            task.completada = !task.completada;
            actualizarYRenderizar();
        });

        const spanText = document.createElement('span');
        // Mostramos la tarea y entre paréntesis el responsable
        spanText.innerHTML = `<strong>${task.texto}</strong> <small class="text-muted ml-2">(${task.responsable})</small>`;
        if (task.completada) spanText.style.textDecoration = 'line-through';

        divInfo.appendChild(checkbox);
        divInfo.appendChild(spanText);

        const btnDelete = document.createElement('button');
        btnDelete.className = 'btn btn-danger btn-sm';
        btnDelete.innerText = 'Eliminar';
        btnDelete.addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            actualizarYRenderizar();
        });

        li.appendChild(divInfo);
        li.appendChild(btnDelete);
        taskList.appendChild(li);
    });
}

renderTasks();