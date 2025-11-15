 const form = document.querySelector('#task-form');
const taskList = document.querySelector('#task-list');

function addTask(task) {
    const listItem = document.createElement('li');

    listItem.innerHTML = `
        <input type="checkbox">
        <span>${task}</span>
        <button class="delete-btn">Delete</button>
    `;

    
    const checkbox = listItem.querySelector('input[type="checkbox"]');
    const span = listItem.querySelector('span');

    checkbox.addEventListener('change', () => {
        listItem.classList.toggle('completed');
    });

    
    const deleteBtn = listItem.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        taskList.removeChild(listItem);
    });

    taskList.appendChild(listItem);
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.querySelector('#task-input');
    const task = input.value.trim();

    if (task !== "") {
        addTask(task);
    }

    input.value = "";
});
