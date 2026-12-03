import { useContext } from 'react'
import { CounterContext } from './CounterContext'

export function DecrementCounter() {
    const { dispatch } = useContext(CounterContext)

    return (
        <>
            <button onClick={() => dispatch({ type: 'DECREMENT' })}>Counter decrement</button><br />
        </>

    )
}