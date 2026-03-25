import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import api from "../api/api"

function EditTodo() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "pending",
        expected_completion_date: ""
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        const fetchTodo = async () => {
            try {
                const response = await api.get(`todo/${id}/`)
                const todo = response.data
                setFormData({
                    title: todo.title,
                    description: todo.description,
                    status: todo.status,
                    expected_completion_date: todo.expected_completion_date
                        ? todo.expected_completion_date.slice(0, 16)
                        : "",
                })
            } catch (err) {
                setError("Failed to load Todo")
            } finally {
                setLoading(false)
            }
        }
        fetchTodo()
    }, [id])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSaving(true)
        try {
            await api.put(`todo/update/${id}/`, formData)
            navigate("/")
        } catch (err) {
            setError("Failed to update todo")
        } finally {
            setSaving(false)
        }
    }

    if (loading) return <div>Loading...</div>
    if (error) return <div className="error-msg">Something is wrong: {error}</div>

    return (
        <div className="container">
            <div className="card">
                <h2>Edit Todo</h2>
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
                        <label htmlFor="status">Status</label>
                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                        </select>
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
                    <div className="btn-group">
                        <button type="submit" className="btn-primary" disabled={saving}>
                            {saving ? "Saving..." : "Save"}
                        </button>
                        <button type="button" className="btn-secondary" onClick={() => navigate("/")}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditTodo