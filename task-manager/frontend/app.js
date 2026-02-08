// Configuration
const API_BASE_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('authToken');
let currentUser = null;
let editingTaskId = null;

// DOM Elements
const elements = {
  authContainer: document.getElementById('authContainer'),
  mainContainer: document.getElementById('mainContainer'),
  navbar: document.getElementById('navbar'),
  navActions: document.getElementById('navActions'),
  userName: document.getElementById('userName'),
  loginForm: document.getElementById('loginForm'),
  registerForm: document.getElementById('registerForm'),
  taskForm: document.getElementById('taskForm'),
  taskList: document.getElementById('taskList'),
  statusFilter: document.getElementById('statusFilter'),
  authError: document.getElementById('authError'),
  toast: document.getElementById('toast'),
  loadingSpinner: document.getElementById('loadingSpinner'),
  logoutBtn: document.getElementById('logoutBtn'),
  cancelBtn: document.getElementById('cancelBtn'),
  formTitle: document.getElementById('formTitle'),
  submitBtn: document.getElementById('submitBtn')
};

// Utility Functions
const showLoading = () => elements.loadingSpinner.style.display = 'flex';
const hideLoading = () => elements.loadingSpinner.style.display = 'none';

const showToast = (message, type = 'success') => {
  elements.toast.textContent = message;
  elements.toast.className = `toast ${type} show`;
  setTimeout(() => elements.toast.classList.remove('show'), 3000);
};

const showAuthError = (message) => {
  elements.authError.textContent = message;
  elements.authError.classList.add('show');
  setTimeout(() => elements.authError.classList.remove('show'), 5000);
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// API Functions
const apiCall = async (endpoint, options = {}) => {
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(authToken && { 'Authorization': `Bearer ${authToken}` })
    },
    ...options
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Authentication Functions
const login = async (email, password) => {
  showLoading();
  try {
    const data = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    authToken = data.data.token;
    currentUser = data.data.user;
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    showApp();
    showToast('Login successful!');
    await loadTasks();
    await loadStats();
  } catch (error) {
    showAuthError(error.message);
  } finally {
    hideLoading();
  }
};

const register = async (username, email, password) => {
  showLoading();
  try {
    const data = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password })
    });

    authToken = data.data.token;
    currentUser = data.data.user;
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    showApp();
    showToast('Registration successful!');
    await loadTasks();
    await loadStats();
  } catch (error) {
    showAuthError(error.message);
  } finally {
    hideLoading();
  }
};

const logout = () => {
  authToken = null;
  currentUser = null;
  localStorage.removeItem('authToken');
  localStorage.removeItem('currentUser');
  showAuth();
  resetForms();
  showToast('Logged out successfully');
};

// UI Display Functions
const showAuth = () => {
  elements.authContainer.style.display = 'flex';
  elements.mainContainer.style.display = 'none';
  elements.navbar.style.display = 'none';
};

const showApp = () => {
  elements.authContainer.style.display = 'none';
  elements.mainContainer.style.display = 'block';
  elements.navbar.style.display = 'block';
  elements.userName.textContent = currentUser?.username || '';
};

// Task Management Functions
const loadTasks = async (status = '') => {
  showLoading();
  try {
    const endpoint = status ? `/tasks?status=${status}` : '/tasks';
    const data = await apiCall(endpoint);
    renderTasks(data.data);
  } catch (error) {
    showToast('Failed to load tasks', 'error');
  } finally {
    hideLoading();
  }
};

const loadStats = async () => {
  try {
    const data = await apiCall('/tasks/stats');
    updateStats(data.data);
  } catch (error) {
    console.error('Failed to load stats:', error);
  }
};

const createTask = async (taskData) => {
  showLoading();
  try {
    await apiCall('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData)
    });

    showToast('Task created successfully!');
    resetTaskForm();
    await loadTasks(elements.statusFilter.value);
    await loadStats();
  } catch (error) {
    showToast(error.message, 'error');
  } finally {
    hideLoading();
  }
};

const updateTask = async (id, taskData) => {
  showLoading();
  try {
    await apiCall(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData)
    });

    showToast('Task updated successfully!');
    resetTaskForm();
    await loadTasks(elements.statusFilter.value);
    await loadStats();
  } catch (error) {
    showToast(error.message, 'error');
  } finally {
    hideLoading();
  }
};

const deleteTask = async (id) => {
  if (!confirm('Are you sure you want to delete this task?')) return;

  showLoading();
  try {
    await apiCall(`/tasks/${id}`, { method: 'DELETE' });
    showToast('Task deleted successfully!');
    await loadTasks(elements.statusFilter.value);
    await loadStats();
  } catch (error) {
    showToast(error.message, 'error');
  } finally {
    hideLoading();
  }
};

const editTask = (task) => {
  editingTaskId = task.id;
  document.getElementById('taskId').value = task.id;
  document.getElementById('taskTitle').value = task.title;
  document.getElementById('taskDescription').value = task.description || '';
  document.getElementById('taskStatus').value = task.status;
  
  elements.formTitle.textContent = 'Edit Task';
  elements.submitBtn.textContent = 'Update Task';
  elements.cancelBtn.style.display = 'inline-block';
  
  // Scroll to form
  document.querySelector('.task-form-section').scrollIntoView({ behavior: 'smooth' });
};

const resetTaskForm = () => {
  editingTaskId = null;
  elements.taskForm.reset();
  document.getElementById('taskId').value = '';
  elements.formTitle.textContent = 'Add New Task';
  elements.submitBtn.textContent = 'Add Task';
  elements.cancelBtn.style.display = 'none';
};

// Render Functions
const renderTasks = (tasks) => {
  if (tasks.length === 0) {
    elements.taskList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📝</div>
        <h3>No tasks found</h3>
        <p>Create your first task to get started!</p>
      </div>
    `;
    return;
  }

  elements.taskList.innerHTML = tasks.map(task => `
    <div class="task-item ${task.status}">
      <div class="task-header">
        <h3 class="task-title">${escapeHtml(task.title)}</h3>
        <span class="task-status ${task.status}">${task.status}</span>
      </div>
      ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
      <div class="task-meta">
        <span>Created: ${formatDate(task.created_at)}</span>
        ${task.updated_at !== task.created_at ? `<span>Updated: ${formatDate(task.updated_at)}</span>` : ''}
      </div>
      <div class="task-actions">
        <button class="btn btn-primary btn-sm" onclick="editTask(${JSON.stringify(task).replace(/"/g, '&quot;')})">
          Edit
        </button>
        <button class="btn btn-danger btn-sm" onclick="deleteTask(${task.id})">
          Delete
        </button>
      </div>
    </div>
  `).join('');
};

const updateStats = (stats) => {
  document.getElementById('totalTasks').textContent = stats.total || 0;
  document.getElementById('pendingTasks').textContent = stats.pending || 0;
  document.getElementById('inProgressTasks').textContent = stats.in_progress || 0;
  document.getElementById('completedTasks').textContent = stats.completed || 0;
};

const escapeHtml = (text) => {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
};

const resetForms = () => {
  elements.loginForm.reset();
  elements.registerForm.reset();
  resetTaskForm();
};

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  // Check authentication
  if (authToken) {
    currentUser = JSON.parse(localStorage.getItem('currentUser'));
    showApp();
    loadTasks();
    loadStats();
  } else {
    showAuth();
  }

  // Auth tab switching
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      
      const tabName = e.target.dataset.tab;
      elements.loginForm.style.display = tabName === 'login' ? 'flex' : 'none';
      elements.registerForm.style.display = tabName === 'register' ? 'flex' : 'none';
      elements.authError.classList.remove('show');
    });
  });

  // Login form
  elements.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    login(email, password);
  });

  // Register form
  elements.registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    register(username, email, password);
  });

  // Task form
  elements.taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskData = {
      title: document.getElementById('taskTitle').value,
      description: document.getElementById('taskDescription').value,
      status: document.getElementById('taskStatus').value
    };

    if (editingTaskId) {
      updateTask(editingTaskId, taskData);
    } else {
      createTask(taskData);
    }
  });

  // Cancel edit
  elements.cancelBtn.addEventListener('click', resetTaskForm);

  // Status filter
  elements.statusFilter.addEventListener('change', (e) => {
    loadTasks(e.target.value);
  });

  // Logout
  elements.logoutBtn.addEventListener('click', logout);
});

// Make functions globally accessible
window.editTask = (task) => editTask(task);
window.deleteTask = (id) => deleteTask(id);
