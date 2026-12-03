import { useContext } from 'react'
import { CounterContext } from './CounterContext'

export function ResetCounter() {
    const { dispatch } = useContext(CounterContext)

    return (
        <>
            <button onClick={() => dispatch({ type: 'RESET' })}>Counter Reset</button><br />
        </>

    )
}