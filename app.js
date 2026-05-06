const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');


let tasks = JSON.parse(localStorage.getItem('misTareas')) || [];

taskForm.addEventListener('submit', (e) => {
    e.preventDefault(); 
    const taskText = taskInput.value.trim();

    if (taskText === '') return;

    const existe = tasks.some(task => task.texto.toLowerCase() === taskText.toLowerCase());
    if (existe) {
        alert('Esta tarea ya existe en tu lista.');
        return;
    }

    const newTask = {
        id: Date.now(), 
        texto: taskText,
        completada: false
    };

    tasks.push(newTask);
    taskInput.value = '';
    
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
        spanText.innerText = task.texto;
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