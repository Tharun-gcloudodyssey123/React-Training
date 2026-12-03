import { useContext } from 'react'
import { CounterContext } from './CounterContext'

export function IncrementCounter() {
    const { dispatch } = useContext(CounterContext)

    return (
        <>
            <button onClick={() => dispatch({ type: 'INCREMENT' })}>Counter increment</button><br />
        </>
    )
}