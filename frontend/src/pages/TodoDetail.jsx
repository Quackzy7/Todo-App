import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import api from "../api/api"

function TodoDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [todo, setTodo] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchTodo = async () => {
            try {
                const response = await api.get(`todo/${id}/`)
                setTodo(response.data)
            } catch (err) {
                setError("Failed to load Todo")
                console.log(err)
            } finally {
                setLoading(false)
            }
        }
        fetchTodo()
    }, [id])

    if (loading) return <div>Loading...</div>
    if (error) return <div className="error-msg">Something is wrong: {error}</div>

    return (
        <div className="container">
            <button type="button" className="btn-back" onClick={() => navigate("/")}>
                ← Back
            </button>
            <div className="card">
                <h2>{todo.title}</h2>
                <p className="detail-description">{todo.description}</p>
                <div className="detail-status">
                    <span
                        className="status-dot"
                        style={{ backgroundColor: todo.status === "completed" ? "green" : "red" }}
                    />
                    {todo.status === "completed" ? "Completed" : "Pending"}
                </div>
                <div className="detail-date">
                    <strong>Expected:</strong> {new Date(todo.expected_completion_date).toLocaleString()}
                </div>
                {todo.completion_date && (
                    <div className="detail-date">
                        <strong>Completed on:</strong> {new Date(todo.completion_date).toLocaleString()}
                    </div>
                )}
                <button type="button" className="btn-edit" onClick={() => navigate(`/edit/${todo.id}`)}>
                    Edit
                </button>
            </div>
        </div>
    )
}

export default TodoDetail