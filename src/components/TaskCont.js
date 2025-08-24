import React, { useState } from 'react'
import './TaskCont.css';

export const TaskCont = ({ tasklist, setTasklist, editlist, setEditlist }) => {
  
  const editTask = (id) => {
    const selectedtask = tasklist.find(task => task.id === id);

    setEditlist(selectedtask);
  
  }

  const deletetask= (id)=> {
    
    setTasklist( tasklist.filter(task => task.id !== id)) ;
    
    }
    
  
  
  

  return (
    <section className="showtask">
      <div className="taskhead">
        <div>
          <span className="title">TaskBoard</span>
          <span className="count">{tasklist.length}</span>
        </div>

        <button className="clearbtn" onClick={() => setTasklist([])}>
          Clear All
        </button>
      </div>
      <ul>
        {tasklist.map((task) => (
          <li key={task.id}>
            <p className="insideboxes">
              <span className="name">{task.name}</span>
              <span className="time">{task.time}</span>
            </p>
            <p>
              <i onClick={() => editTask(task.id)} class="bi bi-pencil-square"></i>
              <i onClick={() => deletetask(task.id)} class="bi bi-trash"></i>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};
