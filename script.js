document.addEventListener('DOMContentLoaded', function() {
  const taskInput = document.getElementById('taskInput');
  const addBtn = document.getElementById('addBtn');
  const tasksContainer = document.getElementById('tasks');
  const taskCount = document.getElementById('taskCount');
  const clearCompletedBtn = document.getElementById('clearCompleted');
  
  function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
      alert('Please enter a task');
      return;
    }
    
    const taskElement = document.createElement('div');
    taskElement.className = 'task';
    
    taskElement.innerHTML = `
      <input type="checkbox" class="complete-checkbox">
      <span>${taskText}</span>
      <div class="task-actions">
        <button class="complete-btn" title="Complete"><i class="fas fa-check"></i></button>
        <button class="delete-btn" title="Delete"><i class="fas fa-trash-alt"></i></button>
      </div>
    `;
    
    tasksContainer.appendChild(taskElement);
    
    taskInput.value = '';
    
    addTaskEventListeners(taskElement);
    
    updateTaskCount();
  }
  
  function addTaskEventListeners(taskElement) {
    const completeCheckbox = taskElement.querySelector('.complete-checkbox');
    const completeBtn = taskElement.querySelector('.complete-btn');
    const deleteBtn = taskElement.querySelector('.delete-btn');
    const taskText = taskElement.querySelector('span');
    
    function completeTask() {
      taskText.classList.toggle('completed');
      completeCheckbox.checked = taskText.classList.contains('completed');
      updateTaskCount();
    }
    
    completeCheckbox.addEventListener('change', completeTask);
    completeBtn.addEventListener('click', completeTask);
    
    deleteBtn.addEventListener('click', function() {
      taskElement.remove();
      updateTaskCount();
    });
    
    taskText.addEventListener('dblclick', function() {
      const currentText = taskText.innerText;
      const input = document.createElement('input');
      input.type = 'text';
      input.value = currentText;
      input.className = 'edit-input';
      
      taskText.replaceWith(input);
      input.focus();
      
      function     // Edit task on double click
saveEdit() {
        const newText = input.value.trim();
        if (newText) {
          taskText.innerText = newText;
        }
        input.replaceWith(taskText);
      }
      
      input.addEventListener('blur', saveEdit);
      input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
          saveEdit();
        }
      });
    });
  }
  
  function updateTaskCount() {
    const totalTasks = document.querySelectorAll('.task').length;
    const completedTasks = document.querySelectorAll('.task .completed').length;
    
    taskCount.textContent = `${totalTasks - completedTasks} of ${totalTasks} tasks remaining`;
  }
  
  clearCompletedBtn.addEventListener('click', function() {
    const completedTasks = document.querySelectorAll('.task .completed');
    
    completedTasks.forEach(completedTask => {
      completedTask.closest('.task').remove();
    });
    
    updateTaskCount();
  });
  
  addBtn.addEventListener('click', addTask);
  
  taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      addTask();
    }
  });
  
  function initialize() {
    const exampleTasks = [
      'Learn JavaScript',
      'Build a project',
      'Exercise for 30 minutes'
    ];
    
    exampleTasks.forEach(task => {
      taskInput.value = task;
      addTask();
    });
  }
  
});