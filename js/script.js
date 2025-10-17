const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const taskList = document.getElementById('task-list');
const filterInput = document.getElementById('filter-input');

// Tambah tugas
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;

    if (taskText === "" || taskDate === "") {
        alert("Semua field harus diisi!");
        return;
    }

    const li = document.createElement('li');

    const taskInfo = document.createElement('span');
    taskInfo.textContent = `${taskText} - ${taskDate}`;
    li.appendChild(taskInfo);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Hapus';
    deleteBtn.addEventListener('click', () => taskList.removeChild(li));

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    dateInput.value = "";
});

// Filter tugas
filterInput.addEventListener('input', () => {
    const filterValue = filterInput.value.toLowerCase();
    const tasks = taskList.querySelectorAll('li');

    tasks.forEach(task => {
        const text = task.firstChild.textContent.toLowerCase();
        if (text.includes(filterValue)) {
            task.style.display = '';
        } else {
            task.style.display = 'none';
        }
    });
});
