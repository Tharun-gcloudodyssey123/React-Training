import { useReducer } from 'react'
import { CounterContext } from './CounterContext'
import { countReducer } from './CounterContext'



export function CounterProvider( { children }) {
    const [count, dispatch] = useReducer(countReducer, 0)

    return (
        <CounterContext.Provider value={{ count, dispatch }}>
            { children }
        </CounterContext.Provider>

    )
}