import { useState } from 'react';
import './App.css';

function App() {
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (taskInput.trim()) {
      const newTask = {
        id: Date.now(),
        text: taskInput,
        completed: false
      };
      setTasks([...tasks, newTask]);
      setTaskInput('');
    }
  };
   
  const toggleComplete = (id) => {
    setTasks(tasks.filter(task => task.id !== id ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className='container'>
      <h1>My To_Do_List</h1>

      <div className='add-task'>
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a new task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className='task-list'>
        {tasks.length === 0 ? (
          <p>No tasks yet! Add one above ⬆️</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className={`task ${task.completed ? 'completed' : ''}`}>
              <span className='task-text'>
                {task.completed ? '✔️ ' : ''}{task.text}
              </span>
              <div className='task-actions'>
                <button onClick={() => toggleComplete(task.id)}>
                  {task.completed ? 'Undo' : 'Complete'}
                </button>
                <button onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
