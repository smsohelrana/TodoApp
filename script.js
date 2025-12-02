let todos = [];

// DOM Elements
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('addbtn');
const todoList = document.getElementById('todo-list');
const singleTodoView = document.getElementById('single-view');
const todoDetail = document.getElementById('todo-detail');
const closeDetailBtn = document.getElementById('close-detail');




//  Add new todos
addBtn.addEventListener('click', () => {
    const todoText = todoInput.value.trim();
    if (todoText === '') return alert('Please enter a todo!');
    
    const newTodo = {
        id: Date.now(),
        text: todoText,
        completed: false
    };
    todos.push(newTodo);
    todoInput.value = '';
    renderTodos();
    
});


// Display todos
function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = todo.completed ? 'completed' : '';
        li.innerHTML = `
            <span>${todo.text}</span>
            <div>
                <button onclick="markTodo(${todo.id})">✔ Mark</button>
                <button onclick="deleteTodo(${todo.id})">🗑 Delete</button>
                <button onclick="editTodo(${todo.id})">✏️ Edit</button>
                <button onclick="viewTodo(${todo.id})">👁 View</button>
               
            </div>
        `;
        todoList.appendChild(li);
    });
}

// Mark todos as completed
function markTodo(id) {
    todos = todos.map(todo => 
        todo.id === id ? {...todo, completed: !todo.completed} : todo
    );
    renderTodos();
}


// Delete todo
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}

// Edit todo
function editTodo(id) {
    const todo = todos.find(todo => todo.id === id);
    const newText = prompt('Edit todo:', todo.text);
    if (newText !== null) {
        todo.text = newText.trim() !== '' ? newText : todo.text;
        renderTodos();
    }
}



function viewTodo(id) {
    const todo = todos.find(todo => todo.id === id);
    todoDetail.textContent = `Todo: ${todo.text} | Completed: ${todo.completed}`;
    singleTodoView.classList.remove('hidden');
}


// Close single todo view
closeDetailBtn.addEventListener('click', () => {
    singleTodoView.classList.add('hidden');
});