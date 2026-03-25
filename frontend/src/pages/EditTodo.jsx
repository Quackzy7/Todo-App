import { useEffect,useState } from "react"
import {useParams,useNavigate} from "react-router-dom"
import api from "../api/api"
function EditTodo() {
const { id } = useParams()
const navigate = useNavigate()
const [formData, setFormData] = useState({
        title: "",
        description:"",
        status:"pending",
        expected_completion_date:""
        
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [saving, setSaving] = useState(false)

    useEffect(()=>{
        const fetchTodo=async ()=>{
            try{
                const response=await api.get(`todo/${id}/`)
                 const todo = response.data 
                 setFormData({
                    title: todo.title,
                    description: todo.description,
                    status: todo.status,
                    // format to "YYYY-MM-DDThh:mm" for datetime-local input
                    expected_completion_date: todo.expected_completion_date
                        ? todo.expected_completion_date.slice(0, 16)
                        : "",
                })
            }catch(err){
                setError("Failed to load Todo")
            }
            finally{
                setLoading(false)
            }
        }
        fetchTodo()
    },[id])

    const handleSubmit= async (e)=>{
        e.preventDefault()
        setSaving(true) 
        try{
        await api.put(`todo/update/${id}/`,formData)
        navigate("/")
        }catch(err){
            setError("Failed to update todo")
        }finally{
            setSaving(false)
        }
    }

    const handleChange= (e)=>{
        const {name,value}=e.target
        setFormData((prev)=>({
            ...prev,
            [name]:value,
        }))
    }

    if(loading) return <div>Loading...</div>
    if(error) return <div>Something is wrong : {error} </div>
    
  return (
            <div>
            <h2>Edit Todo</h2>
            <form onSubmit={handleSubmit}>
 
                <div>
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
 
                <div>
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>
 
                <div>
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
 
                <div>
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
 
                <div>
                    <button type="submit" disabled={saving}>
                        {saving ? "Saving..." : "Save"}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                    >
                        Cancel
                    </button>
                </div>
 
            </form>
        </div>


  )
}

export default EditTodo