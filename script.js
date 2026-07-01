// ===== script.js – complete to-do logic =====

(function() {
  "use strict";

  // ----- DOM refs -----
  const input = document.getElementById('todoInput');
  const addBtn = document.getElementById('addBtn');
  const todoList = document.getElementById('todoList');
  const taskCount = document.getElementById('taskCount');
  const clearBtn = document.getElementById('clearBtn');
  const emptyMsg = document.getElementById('emptyMsg');

  // ----- state -----
  let tasks = [];        // each: { id, text, done }

  // ----- render -----
  function render() {
    todoList.innerHTML = '';

    if (tasks.length === 0) {
      emptyMsg.style.display = 'block';
    } else {
      emptyMsg.style.display = 'none';
    }

    tasks.forEach(task => {
      const li = document.createElement('li');
      li.dataset.id = task.id;

      const textSpan = document.createElement('span');
      textSpan.className = 'todo-text' + (task.done ? ' done' : '');
      textSpan.textContent = task.text;

      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'task-actions';

      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'toggle-btn';
      toggleBtn.textContent = task.done ? '↩' : '✓';
      toggleBtn.setAttribute('aria-label', 'Toggle task');
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleTask(task.id);
      });

      const delBtn = document.createElement('button');
      delBtn.className = 'del-btn';
      delBtn.textContent = '✕';
      delBtn.setAttribute('aria-label', 'Delete task');
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteTask(task.id);
      });

      actionsDiv.appendChild(toggleBtn);
      actionsDiv.appendChild(delBtn);
      li.appendChild(textSpan);
      li.appendChild(actionsDiv);
      todoList.appendChild(li);
    });

    // update count
    const pending = tasks.filter(t => !t.done).length;
    const total = tasks.length;
    taskCount.textContent = `${total} task${total !== 1 ? 's' : ''} · ${pending} pending`;
  }

  // ----- CRUD -----
  function addTask(text) {
    const trimmed = text.trim();
    if (trimmed === '') {
      input.focus();
      return;
    }
    tasks.push({
      id: Date.now() + Math.random() * 1000,
      text: trimmed,
      done: false,
    });
    render();
    input.value = '';
    input.focus();
  }

  function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    render();
  }

  function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.done = !task.done;
      render();
    }
  }

  function clearAllTasks() {
    if (tasks.length === 0) return;
    if (window.confirm('Delete all tasks?')) {
      tasks = [];
      render();
      input.focus();
    }
  }

  // ----- event listeners -----
  addBtn.addEventListener('click', () => addTask(input.value));

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTask(input.value);
    }
  });

  clearBtn.addEventListener('click', clearAllTasks);

  // ----- initial demo data (so it's not empty) -----
  tasks = [
    { id: 1, text: '⭐ learn JS demos', done: false },
    { id: 2, text: '📦 build a to‑do app', done: false },
    { id: 3, text: '📝 review quiz', done: true },
  ];
  render();

  // focus input on load
  input.focus();
})();