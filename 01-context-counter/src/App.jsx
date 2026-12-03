import { CounterProvider } from './components/CounterProvider'
import { IncrementCounter } from './components/IncrementCounter'
import { DecrementCounter } from './components/DecrementCounter'
import { ResetCounter } from './components/ResetCounter'
import { Display } from './components/Display'
import './App.css'



function App() {

  // function handleClick() {
  //   setCount(count+1);
  // }

  return (
    <>
      <h1>Context Counter</h1>
      <CounterProvider>
        <IncrementCounter />
        <DecrementCounter />
        <ResetCounter />
        <Display />
      </CounterProvider>
    </>
  )
}

export default App
