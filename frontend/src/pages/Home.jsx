import { useEffect, useState } from "react"
import api from "../api/api"
import { useNavigate } from "react-router-dom"
function Home() {
    const [todos, setTodos] = useState([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState(null)
    const navigate = useNavigate()
    
    useEffect(() => {
        const fetchTodos = async () => {
            try {
                const response = await api.get('todos/')
                setTodos(response.data)

            }
            catch (errorMsg) {
                console.log(errorMsg)
                setError(errorMsg.message)
            }
            finally{
                setLoading(false)
            }
        }
        fetchTodos()
    }, [])

    const handleDelete = async (id) => {
    try {
        await api.delete(`todo/delete/${id}/`)
        setTodos(todos.filter((todo) => todo.id !== id))  
    } catch (err) {
        console.log(err)
        setError("Failed to delete todo")
    }
}

    if (error) return <div>Something is wrong : {error}</div>

    if(loading ) return (<div>
        Loading...
    </div>)

    if (todos.length === 0) return <div>No todos yet!</div>

    return (
        <div>
            <h2>Todos:</h2>
            <div>
            <ol>
                {todos.map((todo) => {  
                    return(
                    <li key={todo.id}>
                        <div>{todo.title}</div>
                        <div>
                            <span><button onClick={() => navigate(`/todos/${todo.id}/edit`)}>Update</button></span>
                            <span><button type="button"  onClick={() => handleDelete(todo.id)}>Delete</button></span>
                        </div>
                    </li>
                    )
                })}
            </ol>
            </div>
        </div>
    )
}

export default Home