import { Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Home from "./pages/Home"
import NotFound from "./components/NotFound"
import Contacto from "./components/Contacto"
import About from "./components/About"


// App 01-rutas-basicas
const App = () => {
  return (
    <div className="min-h-screen bg-white mt-8">
        <Header />
        <main>
            {/* aqui pondré mis rutas  */}
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/contacto" element={<Contacto /> }/>
                <Route path="/about" element={<About/>}/>
                <Route path="*" element={<NotFound/>}/>
                <Route />
            </Routes>
        </main>
    </div>
  )
}

export default App