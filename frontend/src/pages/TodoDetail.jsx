import { useEffect,useState } from "react"
import { useParams,useNavigate } from "react-router"
import api from "../api/api"

function TodoDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [todo, setTodo] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(()=>{
        const fetchTodo=async ()=>{
            try{
            const response=await api.get(`todo/${id}/`)
                setTodo(response.data)
            }catch(err){
                setError("Failed to load Todo")
                console.log(err)

            }finally{
                setLoading(false)
            }
        }
        fetchTodo()
    },[id])

    if (loading) return <div>Loading...</div>
    if (error) return <div>Something is wrong: {error}</div>

  return (
    <div>
            <button type="button" onClick={() => navigate("/")}>← Back</button>
 
            <h2>{todo.title}</h2>
 
            <p>{todo.description}</p>
 
            <div>
                <span
                    style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        backgroundColor: todo.status === "completed" ? "green" : "red",
                        display: "inline-block",
                        marginRight: "6px"
                    }}
                />
                {todo.status === "completed" ? "Completed" : "Pending"}
            </div>
 
            <div>
                <strong>Expected:</strong> {new Date(todo.expected_completion_date).toLocaleString()}
            </div>
 
            {todo.completion_date && (
                <div>
                    <strong>Completed on:</strong> {new Date(todo.completion_date).toLocaleString()}
                </div>
            )}
 
            <div>
                <button type="button" onClick={() => navigate(`/edit/${todo.id}`)}>Edit</button>
            </div>
        </div>
    
  )
}

export default TodoDetail