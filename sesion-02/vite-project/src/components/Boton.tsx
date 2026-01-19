/**
 * Crear un componente llamado Boton al que le pase tres props , el texto q va a tener el boton, 
 * el tipo de boton (primario, secundario, peligro) y la accion onclick.
 * Si el boton es primario sera de color azul 550 y si estoy encima azul-700 secundario gris-500 y encima gris-700
 *  y si es peligro rojo 500 y encima rojo-700. Todos con letra blanca 
 */
type TipoBoton = 'primario' | 'secundario' | 'peligro';
interface BotonProps{
    texto:string,
    tipo: TipoBoton,
    onClick: ()=> void
}

const Boton = ({texto, tipo , onClick}: BotonProps) => {
    const estilos = {
        primario : 'bg-blue-500 hover:bg-blue-700 text-white',
        secundario : 'bg-gray-500 hover:bg-gray-700 text-white',
        peligro : 'bg-red-500 hover:bg-red-700 text-white',
    }
    /**Pintart un boton  */
  return (
    <button className={`px-4 py-2 rounded font-semibold transition ${estilos[tipo]}`} onClick={onClick}>
      {texto}
    </button>
  )
}

export default Boton