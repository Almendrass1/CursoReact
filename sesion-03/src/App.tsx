import { Suspense, useState } from 'react'
import Header from './component/Header'
import { fetchPlatos } from './utils/api'
import PlatosList from './component/PlatosList'
import LoadingFallback from './component/LoadingFallback'

const App = () => {
  // Estado que guarda la peticion de los platos(fetchPlatos)
  const [platosPromise, setPlatosPromise] = useState(() => fetchPlatos())

  return (
    <div className='min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl  mx-auto'>
        <Header />
        <Suspense fallback = { <LoadingFallback message='Cocinando para ti ...' /> }>
          <PlatosList platosPromise={platosPromise} />
        </Suspense>
      </div>
      
    </div>
  )
}

export default App