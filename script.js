class TodoApp {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.storageKey = 'todoList_tasks';
        this.selectedPriority = 'none';
        this.editingTaskId = null;
        
        // DOM elements
        this.addBtn = document.getElementById('addBtn');
        this.taskList = document.getElementById('taskList');
        this.taskCount = document.getElementById('taskCount');
        this.clearBtn = document.getElementById('clearBtn');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        
        // Modal elements
        this.modal = document.getElementById('taskModal');
        this.taskForm = document.getElementById('taskForm');
        this.taskTextInput = document.getElementById('taskText');
        this.taskDateInput = document.getElementById('taskDate');
        this.taskTimeInput = document.getElementById('taskTime');
        this.priorityInput = document.getElementById('priorityInput');
        this.priorityBtns = document.querySelectorAll('.priority-btn');
        this.closeModalBtn = document.getElementById('closeModalBtn');
        this.cancelModalBtn = document.getElementById('cancelModalBtn');
        this.charCount = document.getElementById('charCount');
        this.modalTitle = document.querySelector('.modal-header h2');
        this.submitBtn = document.querySelector('.submit-btn');
        
        this.init();
    }

    init() {
        // Load tasks from localStorage
        this.loadTasks();
        
        // Render initial tasks
        this.render();
        
        // Event listeners - Modal
        this.addBtn.addEventListener('click', () => this.openModal());
        this.closeModalBtn.addEventListener('click', () => this.closeModal());
        this.cancelModalBtn.addEventListener('click', () => this.closeModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });
        
        // Form submission
        this.taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.editingTaskId) {
                this.updateTask();
            } else {
                this.addTask();
            }
        });
        
        // Priority buttons
        this.priorityBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.selectPriority(e.target.closest('.priority-btn')));
        });
        
        // Character counter
        this.taskTextInput.addEventListener('input', () => {
            this.charCount.textContent = this.taskTextInput.value.length;
        });
        
        // Set minimum date to today
        this.setMinDate();
        
        // Update min time when date is set to today
        this.taskDateInput.addEventListener('change', () => this.updateMinTime());
        
        // Filter buttons
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.setFilter(e.target.dataset.filter));
        });
        
        // Clear completed
        this.clearBtn.addEventListener('click', () => this.clearCompleted());
        
        // Clear all
        const clearAllBtn = document.getElementById('clearAllBtn');
        if (clearAllBtn) {
            clearAllBtn.addEventListener('click', () => this.clearAllTasks());
        }
    }

    setMinDate() {
        const today = new Date().toISOString().split('T')[0];
        this.taskDateInput.min = today;
    }

    updateMinTime() {
        const today = new Date().toISOString().split('T')[0];
        const selectedDate = this.taskDateInput.value;

        if (selectedDate === today) {
            // If date is today, set minimum time to current time
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            this.taskTimeInput.min = `${hours}:${minutes}`;
        } else {
            // If date is in the future, allow any time
            this.taskTimeInput.min = '';
        }
    }

    selectPriority(btn) {
        this.priorityBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedPriority = btn.dataset.priority;
        this.priorityInput.value = this.selectedPriority;
    }

    openModal() {
        this.editingTaskId = null;
        this.modalTitle.textContent = 'Add New Task';
        this.submitBtn.textContent = 'Create Task';
        this.modal.classList.add('open');
        this.taskTextInput.focus();
        this.resetForm();
    }

    openEditModal(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;

        this.editingTaskId = taskId;
        this.modalTitle.textContent = 'Edit Task';
        this.submitBtn.textContent = 'Save Changes';

        // Populate form with task data
        this.taskTextInput.value = task.text;
        this.taskDateInput.value = task.dueDate || '';
        this.taskTimeInput.value = task.dueTime || '';
        this.selectedPriority = task.priority || 'none';
        this.priorityInput.value = this.selectedPriority;

        // Update character count
        this.charCount.textContent = task.text.length;

        // Set active priority button
        this.priorityBtns.forEach(btn => btn.classList.remove('active'));
        const activePriorityBtn = document.querySelector(`[data-priority="${this.selectedPriority}"]`);
        if (activePriorityBtn) {
            activePriorityBtn.classList.add('active');
        }

        // Update min date for editing
        this.setMinDate();
        this.updateMinTime();

        this.modal.classList.add('open');
        this.taskTextInput.focus();
    }

    closeModal() {
        this.modal.classList.remove('open');
        this.editingTaskId = null;
        this.resetForm();
    }

    resetForm() {
        this.taskForm.reset();
        this.selectedPriority = 'none';
        this.priorityInput.value = 'none';
        this.charCount.textContent = '0';
        
        // Reset priority buttons
        this.priorityBtns.forEach(btn => btn.classList.remove('active'));
        document.querySelector('[data-priority="none"]').classList.add('active');
        
        // Set default date/time
        this.taskDateInput.value = '';
        this.taskTimeInput.value = '';
        this.setMinDate();
        this.updateMinTime();
    }

    loadTasks() {
        const stored = localStorage.getItem(this.storageKey);
        this.tasks = stored ? JSON.parse(stored) : [];
    }

    saveTasks() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
    }

    validateDateTime() {
        const date = this.taskDateInput.value;
        const time = this.taskTimeInput.value;

        if (!date && !time) {
            return true; // Both optional
        }

        if (date && time) {
            const selectedDateTime = new Date(`${date}T${time}`);
            const now = new Date();
            now.setSeconds(0);
            now.setMilliseconds(0);

            if (selectedDateTime < now) {
                alert('Due date and time cannot be in the past!');
                return false;
            }
        } else if (date) {
            const selectedDate = new Date(date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                alert('Due date cannot be in the past!');
                return false;
            }
        } else if (time) {
            const now = new Date();
            const [hours, minutes] = time.split(':');
            const selectedTime = new Date();
            selectedTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

            if (selectedTime < now) {
                alert('Time cannot be in the past!');
                return false;
            }
        }

        return true;
    }

    addTask() {
        const text = this.taskTextInput.value.trim();
        
        if (!text) {
            this.taskTextInput.focus();
            return;
        }

        if (!this.validateDateTime()) {
            return;
        }

        const task = {
            id: Date.now(),
            text: text,
            priority: this.selectedPriority === 'none' ? null : this.selectedPriority,
            dueDate: this.taskDateInput.value,
            dueTime: this.taskTimeInput.value,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.closeModal();
        this.render();
    }

    updateTask() {
        const text = this.taskTextInput.value.trim();
        
        if (!text) {
            this.taskTextInput.focus();
            return;
        }

        if (!this.validateDateTime()) {
            return;
        }

        const task = this.tasks.find(t => t.id === this.editingTaskId);
        if (!task) return;

        task.text = text;
        task.priority = this.selectedPriority === 'none' ? null : this.selectedPriority;
        task.dueDate = this.taskDateInput.value;
        task.dueTime = this.taskTimeInput.value;

        this.saveTasks();
        this.closeModal();
        this.render();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.render();
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();
        }
    }

    clearCompleted() {
        if (confirm('Are you sure you want to clear all completed tasks?')) {
            this.tasks = this.tasks.filter(task => !task.completed);
            this.saveTasks();
            this.render();
        }
    }

    clearAllTasks() {
        if (confirm('Are you sure you want to clear ALL tasks? This cannot be undone.')) {
            this.tasks = [];
            this.saveTasks();
            this.render();
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        this.render();
    }

    getFilteredTasks() {
        let filtered;
        switch (this.currentFilter) {
            case 'active':
                filtered = this.tasks.filter(task => !task.completed);
                break;
            case 'completed':
                filtered = this.tasks.filter(task => task.completed);
                break;
            default:
                filtered = this.tasks;
        }
        
        return this.sortTasks(filtered);
    }

    sortTasks(tasks) {
        // Separate completed and non-completed tasks
        const nonCompleted = tasks.filter(task => !task.completed);
        const completed = tasks.filter(task => task.completed);

        // Sort non-completed tasks chronologically
        const sorted = nonCompleted.sort((a, b) => {
            // Create comparable datetime values
            const aHasDateTime = a.dueDate || a.dueTime;
            const bHasDateTime = b.dueDate || b.dueTime;

            // If only one has a datetime, the one with datetime comes first
            if (aHasDateTime && !bHasDateTime) return -1;
            if (!aHasDateTime && bHasDateTime) return 1;

            // If both have datetimes, sort chronologically
            if (aHasDateTime && bHasDateTime) {
                // Create Date objects for comparison
                const aDate = a.dueDate || new Date().toISOString().split('T')[0];
                const aTime = a.dueTime || '00:00';
                const bDate = b.dueDate || new Date().toISOString().split('T')[0];
                const bTime = b.dueTime || '00:00';

                const aDateTime = new Date(`${aDate}T${aTime}`);
                const bDateTime = new Date(`${bDate}T${bTime}`);

                if (aDateTime.getTime() !== bDateTime.getTime()) {
                    return aDateTime.getTime() - bDateTime.getTime();
                }

                // If dates and times are equal, tasks with specific time come before those without
                if (a.dueTime && !b.dueTime) return -1;
                if (!a.dueTime && b.dueTime) return 1;
            }

            // If all else is equal, maintain original order (by creation time)
            return new Date(a.createdAt) - new Date(b.createdAt);
        });

        // Return non-completed tasks followed by completed tasks
        return [...sorted, ...completed];
    }

    updateTaskCount() {
        const activeTasks = this.tasks.filter(task => !task.completed).length;
        const completedTasks = this.tasks.filter(task => task.completed).length;
        const totalTasks = this.tasks.length;
        
        if (totalTasks === 0) {
            this.taskCount.textContent = 'No tasks';
        } else {
            this.taskCount.textContent = `${activeTasks} active, ${completedTasks} completed`;
        }
    }

    formatDateTime(date, time) {
        if (!date && !time) return '';

        const dateObj = date ? new Date(date) : new Date();
        const options = { month: 'short', day: 'numeric', year: dateObj.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined };
        
        let result = date ? dateObj.toLocaleDateString('en-US', options) : '';
        
        if (time) {
            const [hours, minutes] = time.split(':');
            const timeObj = new Date();
            timeObj.setHours(parseInt(hours), parseInt(minutes));
            result += (result ? ' ' : '') + timeObj.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
        }

        return result;
    }

    isOverdue(task) {
        if (!task.dueDate && !task.dueTime) return false;
        if (task.completed) return false;

        const dueDateTime = new Date(`${task.dueDate || new Date().toISOString().split('T')[0]}T${task.dueTime || '23:59'}`);
        return new Date() > dueDateTime;
    }

    render() {
        const filteredTasks = this.getFilteredTasks();
        this.taskList.innerHTML = '';

        if (filteredTasks.length === 0) {
            this.taskList.innerHTML = '<div class="empty-state"><p>No tasks to show</p></div>';
        } else {
            filteredTasks.forEach(task => {
                const li = document.createElement('li');
                li.className = `task-item ${task.priority ? task.priority : ''} ${task.completed ? 'completed' : ''}`;
                
                const dueDateTime = this.formatDateTime(task.dueDate, task.dueTime);
                const isOverdue = this.isOverdue(task);

                li.innerHTML = `
                    <input 
                        type="checkbox" 
                        class="task-checkbox" 
                        ${task.completed ? 'checked' : ''}
                        data-id="${task.id}"
                    >
                    <div class="task-content">
                        <div class="task-header">
                            <span class="task-text">${this.escapeHtml(task.text)}</span>
                            ${task.priority ? `<span class="priority-badge ${task.priority}">
                                ${task.priority === 'low' ? 'Low' : task.priority === 'med' ? 'Med' : 'High'}
                            </span>` : ''}
                        </div>
                        ${dueDateTime ? `<div class="task-meta"><span class="due-date ${isOverdue ? 'overdue' : ''}">📅 ${this.escapeHtml(dueDateTime)}${isOverdue ? ' (Overdue)' : ''}</span></div>` : ''}
                    </div>
                    <div class="task-actions">
                        <button class="task-edit" data-id="${task.id}">Edit</button>
                        <button class="task-delete" data-id="${task.id}">Delete</button>
                    </div>
                `;

                // Add event listeners
                li.querySelector('.task-checkbox').addEventListener('change', () => {
                    this.toggleTask(task.id);
                });

                li.querySelector('.task-edit').addEventListener('click', () => {
                    this.openEditModal(task.id);
                });

                li.querySelector('.task-delete').addEventListener('click', () => {
                    this.deleteTask(task.id);
                });

                this.taskList.appendChild(li);
            });
        }

        this.updateTaskCount();
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});
