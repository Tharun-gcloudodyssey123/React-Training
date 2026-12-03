import { useContext } from 'react'
import { CountContext } from '../App'

export function IncrementCounter() {
    const { count, setCount } = useContext(CountContext)

    return (
        <>
            <button onClick={() => setCount(count + 1)}>Counter increment</button><br />
        </>

    )
}