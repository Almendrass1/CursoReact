import { Link, useParams } from "react-router-dom"

const Saludo = () => {
    const { nombre } = useParams<{nombre:string}>();
  return (
    <>
        <Link to="/">volver al panel 🏠</Link>
        <div className="p-20 text-center animate-bounce"> 
            <span>Hola {nombre}👋 !!</span>
            <p>Dato recuperado desde le hook useParams</p>
        </div>
    </>
  )
}

export default Saludo