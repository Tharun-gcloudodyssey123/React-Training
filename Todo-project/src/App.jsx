import { useState } from 'react';
import './App.css';

function App() {
  const[todoName, setTodoName] = useState('');
  const [todoList, setTodoList] = useState([]);
  const[showTodoList, setShowTodoList] = useState(false);
  const[filterTask, setFilterTask] = useState('all');

  function saveTodoName(event) {
    setTodoName(event.target.value);
  }
  function addTodo(){
    if(todoName === ''){
      return
    }
    setTodoList([...todoList, {
      name: todoName,
      completed: false
    }]);
    setTodoName('');
    setShowTodoList(false);
  }


  function displayList() {
    setFilterTask('all');
    setShowTodoList(true);
  }


  function handleTask(index) {
    const updatedList = todoList.map((task, ind) => {
      if(ind === index) {
        return {...task, completed: !task.completed}
      }
      return task;
    })

    setTodoList(updatedList);
  }
  function handleCompleteTask() {
    setFilterTask('completed');
    setShowTodoList(true);
  }

  function handlePendingTask() {
    setFilterTask('pending');
    setShowTodoList(true);
  }

  function handleDeleteTask(index) {
    const result =todoList.filter((task, ind) => {
      return ind !== index
    })

    setTodoList(result);
  }

  const filteredTasks = todoList.filter((task) => {
    if(filterTask === 'completed') {
      return task.completed === true
    }
    if(filterTask === 'pending') {
      return task.completed === false
    }

    return true;
  })


  return (
    <>
      <h1>Todo List</h1>
      <input  className="input-todo"
        placeholder="Todo name" 
        value={todoName}
        onChange={saveTodoName}
      />
      <button className="add-todo-button"  onClick={addTodo}>
        Add Task
      </button>

      <button className="display-todo-button" onClick={displayList}>
        Display TodoList
      </button>

      <button className="completed-todo-button" onClick={handleCompleteTask}>
        Completed Tasks
      </button>

      <button className="pending-todo-button" onClick={handlePendingTask}>
        Pending Tasks
      </button>

      <div>
        {showTodoList && filteredTasks.map((task) => {
          const index = todoList.indexOf(task);
          return (
            <div className="tasks-container" key={index}>
              <input type='checkbox' 
                checked={task.completed}
                onChange={() => {handleTask(index)}}
              />
              <p>{task.name}</p>
              <button className="delete-task-button"
                onClick={() => {handleDeleteTask(index)}}>
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </>
  )
}

export default App
