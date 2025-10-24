import { Routes, Route } from "react-router-dom"
import Home from './pages/home.jsx'
import Destination from "./pages/destination.jsx"
import Crew from "./pages/crew.jsx"
import Technology from "./pages/technology.jsx"
import './scss/index.scss'

function App() {

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destination" element={<Destination />} />
        <Route path="/crew" element={<Crew />} />
        <Route path="/technology" element={<Technology />} />
      </Routes>
    </div>
  )
}

export default App
