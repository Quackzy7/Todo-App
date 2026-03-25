import { useEffect, useState } from "react"
import api from "../api/api"
import { useNavigate } from "react-router-dom"

function Home() {
    const [todos, setTodos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [saving, setSaving] = useState(false)

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        expected_completion_date: ""
    })

    const navigate = useNavigate()

    useEffect(() => {
        const fetchTodos = async () => {
            try {
                const response = await api.get('todos/')
                setTodos(response.data)
            } catch (errorMsg) {
                console.log(errorMsg)
                setError(errorMsg.message)
            } finally {
                setLoading(false)
            }
        }
        fetchTodos()
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSaving(true)
        try {
            const response = await api.post(`todo/add/`, formData)
            setTodos([...todos, response.data])
            setFormData({ title: "", description: "", expected_completion_date: "" })
        } catch (err) {
            setError("Failed to add todo")
        } finally {
            setSaving(false)
        }
    }

    const handleToggleStatus = async (todo) => {
        const newStatus = todo.status === "completed" ? "pending" : "completed"
        try {
            const response = await api.patch(`todo/update/${todo.id}/`, { status: newStatus })
            setTodos(todos.map((t) => (t.id === todo.id ? response.data : t)))
        } catch (err) {
            setError("Failed to update status")
        }
    }

    const handleDelete = async (id) => {
        try {
            await api.delete(`todo/delete/${id}/`)
            setTodos(todos.filter((todo) => todo.id !== id))
        } catch (err) {
            setError("Failed to delete todo")
        }
    }

    if (error) return <div className="error-msg">Something is wrong: {error}</div>
    if (loading) return <div>Loading...</div>

    return (
        <div className="container">

            <div>
                <h2>Todos</h2>
                {todos.length === 0 && <div className="empty-msg">No todos yet!</div>}
                <ol className="todo-list">
                    {todos.map((todo) => (
                        <li key={todo.id} className="todo-item">
                            <button
                                type="button"
                                className="status-btn"
                                onClick={() => handleToggleStatus(todo)}
                                style={{ backgroundColor: todo.status === "completed" ? "green" : "red" }}
                            />
                            <div
                                className="todo-title"
                                onClick={() => navigate(`/todos/${todo.id}`)}
                            >
                                {todo.title}
                            </div>
                            <div className="todo-actions">
                                <button
                                    className="btn-edit"
                                    onClick={() => navigate(`/edit/${todo.id}`)}
                                >
                                    Update
                                </button>
                                <button
                                    type="button"
                                    className="btn-delete"
                                    onClick={() => handleDelete(todo.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>

            {/* Add Todo Form */}
            <div className="card">
                <h3>Add a Todo</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">Title</label>
                        <input
                            id="title"
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="expected_completion_date">Expected Completion Date</label>
                        <input
                            id="expected_completion_date"
                            type="datetime-local"
                            name="expected_completion_date"
                            value={formData.expected_completion_date}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary" disabled={saving}>
                        {saving ? "Saving..." : "Save"}
                    </button>
                </form>
            </div>

        </div>
    )
}

export default Home