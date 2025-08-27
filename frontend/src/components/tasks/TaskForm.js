import React, { useState, useEffect } from 'react';
import api from '../../utils/Api';

const TaskForm = ({ fetchTasks, taskToEdit, setEditingTask }) => {

  const [formData, setFormData] = useState({ tittle: '', description: '' });

  useEffect(() => {
    if (taskToEdit) {
      setFormData({ tittle: taskToEdit.tittle, description: taskToEdit.description });
    } else {
      setFormData({ tittle: '', description: '' });
    }
  }, [taskToEdit]);

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });


  const onSubmit = async e => {
    e.preventDefault();
    try {
      if (taskToEdit) {
      
        await api.put(`/tasks/${taskToEdit._id}`, formData);
      } else {
     
        await api.post('/tasks', formData);
      }
      setEditingTask(null); 
      setFormData({ tittle: '', description: '' });
      fetchTasks(); 
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>{taskToEdit ? 'Edit Task' : 'Add a New Task'}</h2>
      <form onSubmit={onSubmit}>
        <input 
          type="text" 
          name="tittle" 
          value={formData.tittle} 
          onChange={onChange} 
          placeholder="Task Title" 
          required 
        />
        <textarea 
          name="description" 
          value={formData.description} 
          onChange={onChange} 
          placeholder="Task Description">
        </textarea>

        <button type="submit" className="btn">
          {taskToEdit ? 'Update Task' : 'Add Task'}
        </button>

        {taskToEdit && (
          <button 
            type="button" 
            className="btn" 
            onClick={() => setEditingTask(null)} 
            style={{marginTop: '10px', backgroundColor: '#7f8c8d'}}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};

export default TaskForm;
