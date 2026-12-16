'use strict';

const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const descriptionInput = document.getElementById('task-description');
const colorInput = document.getElementById('task-color');
const DEFAULT_COLOR = '#1754bc';
const normalizeColor = value => /^#[0-9a-f]{6}$/i.test(value) ? value : DEFAULT_COLOR;
const submitButton = document.getElementById('task-submit');
const cancelButton = document.getElementById('cancel-edit');
const list = document.getElementById('task-list');
const statusMessage = document.getElementById('status-message');
const refreshButton = document.getElementById('refresh-tasks');
let config;
let tasks = [];
let editingId = null;
let busy = false;

function showStatus(message, error = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle('error', error);
}

function setBusy(value) {
  busy = value;
  form.querySelectorAll('input, textarea, button').forEach(element => { element.disabled = value; });
  list.querySelectorAll('button').forEach(element => { element.disabled = value; });
  refreshButton.disabled = value;
}

async function request(path, options = {}) {
  const response = await fetch(`${config.supabaseUrl}/rest/v1/${config.tableName}${path}`, {
    ...options,
    headers: {
      apikey: config.supabasePublishableKey,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...options.headers
    },
    signal: AbortSignal.timeout(15000)
  });
  const text = await response.text();
  let body;
  try { body = text ? JSON.parse(text) : null; } catch { body = null; }
  if (!response.ok) throw new Error(body?.message || `Request failed (HTTP ${response.status}).`);
  return body;
}

async function loadTasks() {
  // Paginate so a project with more than the default REST row limit still displays all tasks.
  const loaded = [];
  let offset = 0;
  while (true) {
    const page = await request(`?select=*&order=id.asc&limit=100&offset=${offset}`);
    if (!Array.isArray(page)) throw new Error('The API returned an invalid task list.');
    if (!page.length) break;
    loaded.push(...page);
    offset += page.length;
  }
  tasks = loaded;
  renderTasks();
}

function resetForm() {
  editingId = null;
  form.reset();
  submitButton.textContent = 'Add task';
  document.getElementById('form-heading').textContent = 'New task';
  cancelButton.hidden = true;
}

function renderTasks() {
  list.replaceChildren();
  if (!tasks.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No tasks yet. Add your first task above.';
    list.append(empty);
  }
  for (const task of tasks) {
    const item = document.createElement('article');
    item.className = 'task-item';
    item.dataset.id = String(task.id);
    item.style.borderLeft = `6px solid ${normalizeColor(task.color)}`;
    item.classList.toggle('completed', task.completed);
    for (const [tag, className, value] of [
      ['h3', 'task-title', task.title],
      ['p', 'task-description', task.description || ''],
      ['span', 'task-status', task.completed ? 'Completed' : 'Incomplete']
    ]) {
      const element = document.createElement(tag);
      element.className = className;
      element.textContent = value;
      item.append(element);
    }
    const actions = document.createElement('div');
    actions.className = 'actions';
    for (const [className, label, action] of [
      ['edit-task', 'Edit', 'edit'],
      ['toggle-task', task.completed ? 'Mark incomplete' : 'Mark completed', 'toggle'],
      ['delete-task', 'Delete', 'delete']
    ]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `${className} secondary`;
      button.textContent = label;
      button.dataset.action = action;
      button.disabled = busy;
      actions.append(button);
    }
    item.append(actions);
    list.append(item);
  }
}

async function runOperation(operation, successMessage) {
  if (busy) return;
  setBusy(true);
  showStatus('Working…');
  try {
    await operation();
    showStatus(successMessage);
  } catch (error) {
    showStatus(error.name === 'TimeoutError' ? 'The request timed out. Check your connection and try again.' : error.message, true);
  } finally {
    setBusy(false);
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) { showStatus('Please enter a task title.', true); titleInput.focus(); return; }
  const id = editingId;
  const record = { title, description: descriptionInput.value.trim(), color: normalizeColor(colorInput.value) };
  return runOperation(async () => {
    const changed = await request(id === null ? '' : `?id=eq.${encodeURIComponent(id)}`, {
      method: id === null ? 'POST' : 'PATCH',
      body: JSON.stringify(id === null ? { ...record, completed: false } : record)
    });
    if (!changed?.length) throw new Error('This task is no longer available. Refresh the list.');
    resetForm();
    showStatus('Task saved. Refreshing the list…');
    try { await loadTasks(); } catch (error) { throw new Error(`Task saved, but the list could not be refreshed: ${error.message}`); }
  }, 'Task saved.');
});

list.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button || busy) return;
  const id = button.closest('.task-item').dataset.id;
  const task = tasks.find(candidate => String(candidate.id) === id);
  if (!task) return;
  if (button.dataset.action === 'edit') {
    editingId = id;
    titleInput.value = task.title;
    descriptionInput.value = task.description || '';
    colorInput.value = normalizeColor(task.color);
    submitButton.textContent = 'Save changes';
    document.getElementById('form-heading').textContent = 'Edit task';
    cancelButton.hidden = false;
    titleInput.focus();
    showStatus('Editing task. Save your changes or cancel.');
    return;
  }
  const deleting = button.dataset.action === 'delete';
  return runOperation(async () => {
    const changed = await request(`?id=eq.${encodeURIComponent(id)}`, {
      method: deleting ? 'DELETE' : 'PATCH',
      ...(deleting ? {} : { body: JSON.stringify({ completed: !task.completed }) })
    });
    if (!changed?.length) throw new Error('This task is no longer available. Refresh the list.');
    if (deleting && editingId === id) resetForm();
    try { await loadTasks(); } catch (error) { throw new Error(`Change saved, but the list could not be refreshed: ${error.message}`); }
  }, deleting ? 'Task deleted.' : 'Task status updated.');
});

cancelButton.addEventListener('click', () => { resetForm(); showStatus('Editing cancelled.'); });
refreshButton.addEventListener('click', () => {
  if (busy) { window.location.reload(); return; }
  return runOperation(loadTasks, 'Tasks refreshed.');
});

async function initialize() {
  await runOperation(async () => {
    const response = await fetch('config.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Could not load config.json. Serve this folder over HTTP.');
    config = await response.json();
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(config.supabaseUrl) ||
        !config.supabasePublishableKey?.startsWith('sb_publishable_') ||
        config.supabasePublishableKey.includes('REPLACE') || config.tableName !== 'tasks') {
      throw new Error('Setup required: enter your Supabase Project URL and public publishable key in config.json.');
    }
    config.supabaseUrl = config.supabaseUrl.replace(/\/$/, '');
    await loadTasks();
  }, 'Tasks loaded.');
  if (!config || statusMessage.classList.contains('error')) {
    // Keep Refresh available to retry after fixing the configuration.
    setBusy(true);
    refreshButton.disabled = false;
  }
}
initialize();
