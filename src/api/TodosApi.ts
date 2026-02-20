import type { Todo } from '../types/Todo'

export async function fetchTodos(): Promise<Todo[]> {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos')

    if (!response.ok) {
        throw new Error('Failed to fetch todos')
    }
    
    return response.json()
}