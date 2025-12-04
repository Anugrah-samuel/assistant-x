import React, { useState } from 'react';
import { Plus, Calendar, Filter, CheckSquare } from 'lucide-react';
import { mockTasks, mockCalendarEvents } from '../data/mockData';

const TaskPlanner = ({ user, onAddNotification }) => {
  const [tasks, setTasks] = useState(mockTasks);
  const [filter, setFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    category: 'personal',
    priority: 'medium',
    dueDate: new Date().toISOString().split('T')[0]
  });

  const handleTaskToggle = (taskId) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleAddTask = () => {
    const task = {
      ...newTask,
      id: Date.now(),
      dueDate: new Date(newTask.dueDate),
      completed: false,
      tags: []
    };
    setTasks(prev => [...prev, task]);
    setNewTask({
      title: '',
      description: '',
      category: 'personal',
      priority: 'medium',
      dueDate: new Date().toISOString().split('T')[0]
    });
    setShowAddForm(false);
    onAddNotification({
      type: 'success',
      title: 'Task added!',
      message: `"${task.title}" has been added to your task list.`
    });
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return task.category === filter;
  });

  return (
    <div className="task-planner">
      <div className="container">
        <div className="page-header">
          <h1><CheckSquare size={24} />Task Planner</h1>
          <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
            <Plus size={16} />Add Task
          </button>
        </div>

        <div className="filters">
          {['all', 'pending', 'completed', 'work', 'personal', 'health'].map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="tasks-grid">
          {filteredTasks.map(task => (
            <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
              <div className="task-header">
                <label className="task-checkbox">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleTaskToggle(task.id)}
                  />
                  <span className="checkmark"></span>
                </label>
                <span className={`priority ${task.priority}`}>{task.priority}</span>
              </div>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <div className="task-meta">
                <span className="category">{task.category}</span>
                <span className="due-date">{task.dueDate.toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>

        {showAddForm && (
          <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <h3>Add New Task</h3>
              <input
                placeholder="Task title"
                value={newTask.title}
                onChange={e => setNewTask({...newTask, title: e.target.value})}
                className="form-input"
              />
              <textarea
                placeholder="Description"
                value={newTask.description}
                onChange={e => setNewTask({...newTask, description: e.target.value})}
                className="form-input"
              />
              <select
                value={newTask.category}
                onChange={e => setNewTask({...newTask, category: e.target.value})}
                className="form-input"
              >
                <option value="personal">Personal</option>
                <option value="work">Work</option>
                <option value="health">Health</option>
              </select>
              <select
                value={newTask.priority}
                onChange={e => setNewTask({...newTask, priority: e.target.value})}
                className="form-input"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <input
                type="date"
                value={newTask.dueDate}
                onChange={e => setNewTask({...newTask, dueDate: e.target.value})}
                className="form-input"
              />
              <div className="modal-actions">
                <button className="btn btn-secondary" onClick={() => setShowAddForm(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleAddTask}>Add Task</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .task-planner { padding: 2rem 0; }
        .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .page-header h1 { display: flex; align-items: center; gap: 0.5rem; font-size: 2rem; }
        .filters { display: flex; gap: 0.5rem; margin-bottom: 2rem; flex-wrap: wrap; }
        .filter-btn { padding: 0.5rem 1rem; border: 1px solid var(--border); background: var(--surface); border-radius: var(--radius); cursor: pointer; }
        .filter-btn.active { background: var(--primary-color); color: white; }
        .tasks-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1rem; }
        .task-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.5rem; }
        .task-card.completed { opacity: 0.7; }
        .task-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
        .task-checkbox { position: relative; cursor: pointer; }
        .task-checkbox input { opacity: 0; width: 0; height: 0; }
        .checkmark { position: absolute; top: 0; left: 0; height: 20px; width: 20px; background: var(--surface); border: 2px solid var(--border); border-radius: 4px; }
        .task-checkbox input:checked ~ .checkmark { background: var(--primary-color); border-color: var(--primary-color); }
        .checkmark:after { content: ""; position: absolute; display: none; left: 6px; top: 2px; width: 6px; height: 10px; border: solid white; border-width: 0 2px 2px 0; transform: rotate(45deg); }
        .task-checkbox input:checked ~ .checkmark:after { display: block; }
        .priority { padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.75rem; font-weight: 500; }
        .priority.high { background: rgb(239 68 68 / 0.1); color: var(--error); }
        .priority.medium { background: rgb(245 158 11 / 0.1); color: var(--warning); }
        .priority.low { background: rgb(16 185 129 / 0.1); color: var(--success); }
        .task-card h3 { margin-bottom: 0.5rem; }
        .task-card p { color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 1rem; }
        .task-meta { display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted); }
        .category { text-transform: capitalize; }
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
        .modal { background: var(--surface); border-radius: var(--radius-lg); padding: 2rem; max-width: 500px; width: 90%; }
        .modal h3 { margin-bottom: 1rem; }
        .modal-actions { display: flex; gap: 1rem; margin-top: 1rem; }
        .form-input { width: 100%; margin-bottom: 1rem; }
      `}</style>
    </div>
  );
};

export default TaskPlanner;