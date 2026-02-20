import { useEffect, useState } from 'react'
import { fetchTodos } from '../api/TodosApi'
import type { Todo } from '../types/Todo'
import TodoTable from '../components/todotable/TodoTable'

function TodosPage() {
    // vars
    const [todos, setTodos] = useState<Todo[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        fetchTodos()
        .then(setTodos)
        .catch(err => {
            console.error('Error fetching todos:', err)
            setError(err.message)
        })
        .finally(() => setLoading(false))
    }, [])

    if (loading) return <p>Loading Todos...</p>

    if (error) {
        return <p style={{ color: 'red'}}>{error}</p>
    }
    
    return (
        <>
            <div>
                <h2>Todos:</h2>

                <TodoTable todos={todos} />
            </div>
            <p className="read-the-docs">
                Footer for Todo page.
            </p>
        </>
    )
}

export default TodosPage


