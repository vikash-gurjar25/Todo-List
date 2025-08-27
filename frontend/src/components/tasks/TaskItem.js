import React from 'react';
import api from '../../utils/Api';

const TaskItem = ({ task, fetchTasks, setEditingTask }) => {

  const { _id, tittle, description, status } = task;

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${_id}`); 
        fetchTasks();
      } catch (err) {
        console.error(err);
      }
    }
  };

 
  const handleStatusChange = async (newStatus) => {
    try {
      await api.put(`/tasks/${_id}`, { status: newStatus }); 
      fetchTasks(); 
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusClass = () => {
    switch (status) {
      case 'To-Do': return 'status-to-do';
      case 'In Progress': return 'status-in-progress';
      case 'Done': return 'status-done';
      default: return '';
    }
  };

  return (
    <div className="task-item">
      <div className="task-content">
        <h3>{tittle}</h3>
        <p>{description || 'No description'}</p>
        <p>
          Status: <span className={`task-status ${getStatusClass()}`}>{status}</span>
        </p>

        <div>
          <button onClick={() => handleStatusChange('To-Do')}>To-Do</button>
          <button onClick={() => handleStatusChange('In Progress')} style={{margin: '0 10px'}}>In Progress</button>
          <button onClick={() => handleStatusChange('Done')}>Done</button>
        </div>
      </div>

      <div className="task-actions">
        <button onClick={() => setEditingTask(task)} className="btn-update">Edit</button>
        <button onClick={handleDelete} className="btn-delete">Delete</button>
      </div>
    </div>
  );
};

export default TaskItem;
