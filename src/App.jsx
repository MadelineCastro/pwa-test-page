import PetForm from './components/PetForm'
import PetList from './components/PetList'
import { usePets } from './hooks/usePets'

function App() {
  const { pets, addPet, removePet } = usePets()

  return (
    <main className="app">
      <header className="app-header">
        <h1>Mascotas de la Empresa de Canella</h1>
        <p>¡Registra las mascotas de tus compañeros!</p>
      </header>

      <PetForm onAdd={addPet} />
      <PetList pets={pets} onRemove={removePet} />
    </main>
  )
}

export default App