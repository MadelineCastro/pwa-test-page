import OfflineBanner from './components/OfflineBanner'
import PetForm from './components/PetForm'
import PetList from './components/PetList'
import ReloadPrompt from './components/ReloadPrompt'
import { usePets } from './hooks/usePets'

function App() {
  const { pets, addPet, removePet } = usePets()

  return (
     <>
      <OfflineBanner />
        <main className="app">
          <header className="app-header">
            <h1>Mascotas de la Empresa de Canella</h1>
            <p>¡Registra las mascotas de tus compañeros!</p>
          </header>

          <PetForm onAdd={addPet} />
          <PetList pets={pets} onRemove={removePet} />
        </main>
      <ReloadPrompt />
    </>
  )
}

export default App