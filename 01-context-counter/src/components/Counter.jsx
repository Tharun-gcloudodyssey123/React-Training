import { useContext } from 'react'
import { CounterContext } from './CounterContext'

export function Counter() {
    const { count, dispatch } = useContext(CounterContext)

    return (
        <>
            <button onClick={() => dispatch({ type: 'INCREMENT' })}>+1</button><br />
            <button onClick={() => dispatch({ type: 'DECREMENT' })}>-1</button><br />
            <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button><br />
            <p>Count: {count}</p>
        </>
    )
}