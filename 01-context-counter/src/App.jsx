import { CounterProvider } from './components/CounterProvider'
import { Counter } from './components/Counter'
import './App.css'



function App() {

  // function handleClick() {
  //   setCount(count+1);
  // }

  return (
    <>
      <h1>Context Counter</h1>
      <CounterProvider>
        <Counter />
      </CounterProvider>
    </>
  )
}

export default App
