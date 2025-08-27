import React, { useEffect, useState } from 'react';
import api from '../../utils/Api';
import TaskList from '../tasks/TaskList';
import TaskForm from '../tasks/TaskForm';

const Dashboard = () => {

  const [tasks, setTasks] = useState([]);

  const [editingTask, setEditingTask] = useState(null);

  const [viewType, setViewType] = useState('list');


  useEffect(() => {
    fetchTasks();
  }, []);


  const fetchTasks = async () => {
    try {

      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);

      if (err.response.status === 401) {
        localStorage.removeItem('token');
        window.location = '/login';
      }
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="welcome-message">
          <h2>Your Dashboard</h2>
          <p>Here's what you have for today.</p>
        </div>


        <div className="view-switcher">
          <button
            onClick={() => setViewType('list')}
            className={viewType === 'list' ? 'active' : ''}
            title="List View"
          >

            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M3 4h18v2H3V4zm0 7h18v2H3v-2zm0 7h18v2H3v-2z"></path>
            </svg>
          </button>


          <button
            onClick={() => setViewType('grid')}
            className={viewType === 'grid' ? 'active' : ''}
            title="Grid View"
          >

            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 13h8v-8h-8v8z"></path>
            </svg>
          </button>
        </div>
      </div>

      <TaskForm
        fetchTasks={fetchTasks}
        taskToEdit={editingTask}
        setEditingTask={setEditingTask}
      />


      <TaskList
        tasks={tasks}
        fetchTasks={fetchTasks}
        setEditingTask={setEditingTask}
        viewType={viewType}
      />
    </div>
  );
};

export default Dashboard;
