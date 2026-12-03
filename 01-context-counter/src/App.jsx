import { useState } from 'react'
import { createContext } from 'react'
import { IncrementCounter } from './components/IncrementCounter'
import { DecrementCounter } from './components/DecrementCounter'
import { ResetCounter } from './components/ResetCounter'
import './App.css'

export const CountContext = createContext()

function App() {
  const [count, setCount] = useState(0)

  // function handleClick() {
  //   setCount(count+1);
  // }

  return (
    <>
      <h1>Context Counter</h1>
      <CountContext.Provider value={{ count, setCount }}>
        <IncrementCounter />
        <DecrementCounter />
        <ResetCounter />
      </CountContext.Provider>
      <p>Count: {count}</p>
    </>
  )
}

export default App
