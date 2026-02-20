import type { Todo } from '../../types/Todo'
import '../styles/TodoTable.css'

type Props = {
    todos: Todo[]
}

function TodoTable({ todos }: Props) {
    return (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {todos.map(todo => (
              <tr key={todo.id}>
                <td>{todo.id}</td>
                <td>{todo.title}</td>
                <td>
                  <span className={
                    todo.completed ? 'status completed' : 'status pending'
                  }>
                    {todo.completed ? 'Completed' : 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
  )
}

export default TodoTable