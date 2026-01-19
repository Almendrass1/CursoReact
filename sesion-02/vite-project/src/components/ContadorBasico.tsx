/**
 * Crear un contador basico que cada vez que pulsemos un boton aumente o disminuya dicho contador (dos botones)
 */

import { useState } from 'react'
import Boton from './Boton'


const ContadorBasico = () => {
    //hooks
    const [count, setCount] = useState(0)
    //efectos

    //reanderizado del componente
  return (
    <div className='p-6 bg-white rounded-lg shadow'>
        <h3 className='text-lg font-semibold mb-4'>
            Contador: {count}
        </h3>
        <div className='flex gap-2'>
            <button onClick={()=>setCount(count+1)}>Aumentar</button>
            <button onClick={()=>setCount(count-1)}>Decrementar</button>
            <Boton
                texto="Incrementar"
                tipo="primario"
                onClick={()=>setCount(count+1)} 
            />
            <Boton
                texto="Decrementar"
                tipo="primario"
                onClick={()=>setCount(count-1)} 
            />
            <Boton
                texto="Reset"
                tipo="peligro"
                onClick={()=>setCount(0)} 
            />
        </div>
    </div>
  )
}

export default ContadorBasico