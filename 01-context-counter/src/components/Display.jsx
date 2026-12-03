import { CounterContext } from "./CounterContext"
import { useContext } from "react"

export function Display() {
    const { count } = useContext(CounterContext)
    return (
        <p>Count: {count}</p>
    )
}