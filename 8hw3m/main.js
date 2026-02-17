const input = document.getElementById('input');
const add = document.getElementById('add');
const list = document.getElementById('list');

let taskList = localStorage.getItem('tasks')
    ? JSON.parse(localStorage.getItem('tasks'))
    : [
        { id: 1, text: "abc1", checked: false },
        { id: 2, text: "abc2", checked: false },
        { id: 3, text: "abc3", checked: false }
      ];

renderList();

function saveToLocal() {
    localStorage.setItem('tasks', JSON.stringify(taskList));
}

function addTask() {
    const newTask = {
        id: Date.now(),
        text: input.value,
        checked: false
    };

    taskList.unshift(newTask);
    saveToLocal();
    renderList();
}

function deleteTask(id) {
    taskList = taskList.filter(item => item.id !== id);
    saveToLocal();
    renderList();
}

function toggleTask(id) {
    taskList = taskList.map(task => {
        if (task.id === id) {
            return { ...task, checked: !task.checked };
        }
        return task;
    });
    saveToLocal();
    renderList();
}

function renderList() {
    list.innerHTML = '';

    taskList.forEach(item => {
        const li = document.createElement('li');

        const left = document.createElement('div');
        const checkbox = document.createElement('input');
        const span = document.createElement('span');

        checkbox.type = 'checkbox';
        checkbox.checked = item.checked;

        span.textContent = item.text;
        if (item.checked) span.classList.add('done');

        checkbox.onchange = () => toggleTask(item.id);

        left.appendChild(checkbox);
        left.appendChild(span);

        const btn = document.createElement('button');
        btn.textContent = 'Delete';
        btn.classList.add('delete');
        btn.onclick = () => deleteTask(item.id);

        li.appendChild(left);
        li.appendChild(btn);

        list.appendChild(li);
    });
}

add.onclick = () => {
    if (input.value.trim()) {
        addTask();
        input.value = '';
    }
};
