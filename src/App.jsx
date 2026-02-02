import { useEffect, useState } from "react"
import { createClient } from "@supabase/supabase-js"
import "./index.css"

const supabase = createClient(
  "CHANGE_ME",
  "CHANGE_ME"
)

export default function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState("")

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchTodos()
  }, [])

  async function fetchTodos() {
    const { data, error } = await supabase
      .from("todos")
      .select("*")
      .order("created_at", { ascending: false })

    if (!error) setTodos(data)
  }

  async function addTodo() {
    if (!text.trim()) return

    const { data, error } = await supabase
      .from("todos")
      .insert([{ text }])
      .select()

    if (!error) {
      setTodos([data[0], ...todos])
      setText("")
    }
  }

  async function deleteTodo(id) {
    await supabase.from("todos").delete().eq("id", id)
    setTodos(todos.filter(t => t.id !== id))
  }

  return (
    <div className="container">
      <h2>📝 Supabase Todo</h2>

      <div className="input-row">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="New todo..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul className="list">
        {todos.map(todo => (
          <li key={todo.id} className="todo">
            <span>{todo.text}</span>
            <button
              className="delete"
              onClick={() => deleteTodo(todo.id)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
