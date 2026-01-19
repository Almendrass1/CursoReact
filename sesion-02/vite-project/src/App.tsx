import React from 'react'
import Header from './components/Header'
import Boton from './components/Boton'
import ContadorBasico from './components/ContadorBasico'
import FormularioLogin from './components/FormularioLogin'
import Tareas from './components/Tareas'

const App = () => {
  return (
    
    <>
      <Header />
      <div>Hola Mundo</div>
      <div className='mt-4 mb-2'>
        <Boton 
        texto= "Aceptar" 
        tipo="primario" 
        onClick={()=> alert("Hola Mundo")} 
        />
      </div>
      <div className='mt-4 mb-2'>
        <Boton 
        texto= "Cancelar" 
        tipo="secundario" 
        onClick={()=> alert("Hola Mundo")} 
        />
      </div>
      <div className='mt-4 mb-2'>
        <Boton 
        texto= "Error" 
        tipo="peligro" 
        onClick={()=> alert("Hola Mundo")} 
        />
      </div>
      <div>
        <ContadorBasico />
      </div>
      <div>
        <FormularioLogin />
      </div>
      <div>
        <Tareas />
      </div>
    </>
  )
}

export default App