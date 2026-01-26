import { Route, Routes } from "react-router-dom"
import NavBar from "./components/NavBar"
import Home from "./pages/Home"
import Productos from "./pages/Productos"
import NotFound from "./components/NotFound"
import AcercaDe from "./components/AcercaDe"

// App 02 navegacion
const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-200 selection:text-indigo-600 mt-8">
        {/* barra de navegacion  */}
        <NavBar />
        <main className="max-w-5xl mx-auto mt-16 px-8 mb-10">
            {/* aqui pondré mis rutas  */}
            <div className="bg-white rounded border-slate-200 shadow-2xl min-h-[500px] flex items-center justify-center overflow-hidden">
                <Routes>
                    <Route path="/" element={<Home />}/>
                    <Route path="/productos" element={<Productos /> }/>
                    <Route path="/acerca-de" element={<AcercaDe/>}/>
                    <Route path="*" element={<NotFound/>}/>
                    <Route />
                </Routes>
            </div>
        </main>
    </div>
  )
}

export default App