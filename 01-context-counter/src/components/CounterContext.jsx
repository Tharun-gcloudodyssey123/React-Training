import { createContext } from 'react'

export const CounterContext = createContext()

export function countReducer(state, action) {
    switch (action.type) {
        case 'INCREMENT':
            return state + 1
        case 'DECREMENT':
            return state - 1
        case 'RESET':
            return 0
        default:
            throw new Error(`Unknown action type: ${action.type}`)
    }
}