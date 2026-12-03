import { useContext } from 'react'
import { CountContext } from '../App'

export function DecrementCounter() {
    const { count, setCount } = useContext(CountContext)

    return (
        <>
            <button onClick={() => setCount(count -1)}>Counter decrement</button><br />
        </>

    )
}