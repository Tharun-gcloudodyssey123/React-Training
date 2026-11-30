import { useState } from 'react';
import './App.css';

function App() {
  const[todoName, setTodoName] = useState('');
  const [todoList, setTodoList] = useState([]);
  const[showTodoList, setShowTodoList] = useState(false);

  function saveTodoName(event) {
    setTodoName(event.target.value);
  }
  function addTodo(){
    setTodoList([...todoList, todoName]);
    setTodoName('');
  }
  function displayList() {
    setShowTodoList(true);
  }


  return (
    <>
      <h1>Todo List</h1>
      <input placeholder="Todo name" 
        value={todoName}
        onChange={saveTodoName}
      />
      <button onClick={addTodo}>
        Add Task
      </button>

      <button onClick={displayList}>
        Display TodoList
      </button>

      <div>
        {showTodoList && todoList.map((task, index) => (
          <div key={index}>
            <p>{task}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
