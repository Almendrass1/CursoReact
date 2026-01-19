import { useState } from 'react'
import Boton from './Boton'

interface Tarea {
  id: number
  texto: string
  completada: boolean
}

const Tareas = () => {
  // Guardamos la lista de tareas y lo que escribe el usuario
  const [tareas, setTareas] = useState<Tarea[]>([])
  // Guarda lo que escribe en el cuadro de texto
  const [inputValue, setInputValue] = useState('')

  // Función para agregar una tarea nueva
  const agregarTarea = () => {
    // Si el cuadro está vacío, no hace nada
    if (inputValue.trim() === '') return
    
    // Crea la tarea con un número único, el texto y sin estar completada
    const nuevaTarea: Tarea = {
      id: Date.now(), // Número único basado en el momento actual
      texto: inputValue, // Lo que escribió el usuario
      completada: false // Al inicio no está hecha
    }
    
    // Agrega la tarea a la lista
    setTareas([...tareas, nuevaTarea])
    // Limpia el cuadro de texto después de agregar
    setInputValue('')
  }

  // Función para borrar una tarea
  const eliminarTarea = (id: number) => {
    // Guarda solo las tareas que no tengan ese número
    setTareas(tareas.filter(tarea => tarea.id !== id))
  }

  // Función para marcar una tarea como hecha o sin hacer
  const alternarCompletar = (id: number) => {
    // Busca la tarea y cambia si está completada o no
    setTareas(tareas.map(tarea =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ))
  }

  // Función que detecta si presionó Enter en el teclado
  const handleKeyPress = (e: React.KeyboardEvent) => {
    // Si presionó Enter, agrega la tarea
    if (e.key === 'Enter') {
      agregarTarea()
    }
  }

  // renderizado del componente
  return (
    <div className='p-6 bg-white rounded-lg shadow'>
      <h3 className='text-lg font-semibold mb-4'>Lista de Tareas</h3>
      
      <div className='flex gap-2 mb-4'>
        <input
          type='text'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder='Agregar nueva tarea...'
          className='flex-1 px-3 py-2 border border-gray-300 rounded'
        />
        <Boton
          texto='Agregar'
          tipo='primario'
          onClick={agregarTarea}
        />
      </div>

      <ul className='space-y-2'>
        {tareas.map(tarea => (
          <li key={tarea.id} className='flex items-center gap-3 p-3 bg-gray-50 rounded'>
            <input
              type='checkbox'
              checked={tarea.completada}
              onChange={() => alternarCompletar(tarea.id)}
              className='cursor-pointer'
            />
            <span className={tarea.completada ? 'line-through text-gray-400' : ''}>
              {tarea.texto}
            </span>
            <Boton
              texto='Eliminar'
              tipo='peligro'
              onClick={() => eliminarTarea(tarea.id)}
            />
          </li>
        ))}
      </ul>

      {tareas.length === 0 && (
        <p className='text-center text-gray-400 mt-4'>No hay tareas aún</p>
      )}
    </div>
  )
}

export default Tareas