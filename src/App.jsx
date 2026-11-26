import { usePets } from './hooks/usePets'

function App() {
  const { pets, addPet, removePet } = usePets()

  return (
    <main className="app">
      <header>
        <h1>🐾 Mascotas de la Empresa</h1>
        <p>Registra las mascotas de tus compañeros.</p>
      </header>

      <button onClick={() => addPet({ name: 'Firulais', age: 3, owner: 'Ana' })}>
        Agregar mascota de prueba
      </button>
      <ul>
        {pets.map((pet) => (
          <li key={pet.id}>
            {pet.name} ({pet.age} años) — de {pet.owner}{' '}
            <button onClick={() => removePet(pet.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App