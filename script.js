
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Add a task right here
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') {
    alert('Bequizzy Is asking that, you Please enter a task!');
    return;
  }

  // Create task container here
  const taskItem = document.createElement('div');
  taskItem.classList.add('task-item');

  // Task text
  const taskSpan = document.createElement('span');
  taskSpan.textContent = taskText;
  taskItem.appendChild(taskSpan);

  // Complete button
  const completeBtn = document.createElement('button');
  completeBtn.textContent = 'Complete';
  completeBtn.classList.add('complete');
  completeBtn.onclick = () => {
    taskSpan.classList.add('completed');
    completeBtn.style.display = 'none';
    undoBtn.style.display = 'inline-block';
  };

  // Undo your completion
  const undoBtn = document.createElement('button');
  undoBtn.textContent = 'Undo';
  undoBtn.classList.add('undo');
  undoBtn.style.display = 'none';
  undoBtn.onclick = () => {
    taskSpan.classList.remove('completed');
    undoBtn.style.display = 'none';
    completeBtn.style.display = 'inline-block';
  };

  // Edit your task (s) right here 
  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.classList.add('edit');
  editBtn.onclick = () => {
    const newTask = prompt('Edit your task bro/Sist:', taskSpan.textContent);
    if (newTask !== null && newTask.trim() !== '') {
      taskSpan.textContent = newTask;
    }
  };

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete');
  deleteBtn.onclick = () => {
    taskList.removeChild(taskItem);
  };

  // Append buttons (Push at the end)
  taskItem.appendChild(completeBtn);
  taskItem.appendChild(undoBtn);
  taskItem.appendChild(editBtn);
  taskItem.appendChild(deleteBtn);

  // Add task to your tasks list
  taskList.appendChild(taskItem);

  taskInput.value = '';
}

// Clear All added Tasks here
function clearAllTasks() {
  if (confirm('Are you really sure of removing all of your tasks, from the list? Remember this can not be undo!')) {
    taskList.innerHTML = '';
  }
}
