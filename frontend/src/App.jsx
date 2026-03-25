import Navbar from "./components/Navbar"
import EditTodo from "./pages/EditTodo"
import Home from "./pages/Home"
import TodoDetail from "./pages/TodoDetail"
import {  Routes, Route } from "react-router-dom"

function App() {
  return (
    <>
      <Navbar />
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/edit/:id" element={<EditTodo/>} />
      <Route path="/todos/:id" element={<TodoDetail/>} />
    </Routes>
      
    </>
  )
}

export default App