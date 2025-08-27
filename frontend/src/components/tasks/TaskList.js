import React from 'react';
import TaskItem from './TaskItem';


const TaskList = ({ tasks, fetchTasks, setEditingTask, viewType }) => {
  

  const listClassName = `task-list ${viewType === 'grid' ? 'task-list-grid' : ''}`;

  return (
    <div className={listClassName}>

      {tasks.length > 0 && <h2>Your Tasks</h2>}
      
 
      {tasks.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#6c757d', marginTop: '2rem' }}>
          You have no tasks. Add one using the form above!
        </p>
      ) : (
        tasks.map(task => (
          <TaskItem
            key={task._id}          
            task={task}               
            fetchTasks={fetchTasks}   
            setEditingTask={setEditingTask} 
          />
        ))
      )}
    </div>
  );
};

export default TaskList;
