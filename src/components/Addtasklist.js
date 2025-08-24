import { useState } from 'react';
import './Addtasklist.css';

export const Addtasklist = ({ tasklist, setTasklist, editlist, setEditlist }) => {

    
    const handleSubmit = (e) => {
        e.preventDefault();
        
     
        if (editlist.id) {
            const date = new Date();
            const updatedList = tasklist.map((task) => {
               return task.id === editlist.id ? { id: task.id, name: e.target.addtask.value, time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}` } : task
            });
        
            setTasklist(updatedList);
            setEditlist({});
           

          } else{
        
                const date = new Date();
                const addItems = {
                    id: date.getTime(),
                    name: e.target.addtask.value,
                    time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
        
                }
                setTasklist([...tasklist, addItems])
                console.log(addItems);
            setEditlist({});
        }
        
        }
    
    return (
        <div className='Addtext'>
            <form onSubmit={handleSubmit}>
                <input type='text'  placeholder='add task' name='addtask' value={editlist.name || ""} onChange={(e) => setEditlist({ ...editlist, name: e.target.value})}input/>
                <button type='submit'>{ editlist.id ? "Update" : "Add"}</button>
            </form>
                
        </div>
    )

}