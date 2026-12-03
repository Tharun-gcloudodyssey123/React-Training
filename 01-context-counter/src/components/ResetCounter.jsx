import { useContext } from 'react'
import { CountContext } from '../App'

export function ResetCounter() {
    const { setCount } = useContext(CountContext)

    return (
        <>
            <button onClick={() => setCount(0)}>Counter Reset</button><br />
        </>

    )
}