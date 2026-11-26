function formatAge(age) {
  if (age === 0) return 'Menos de 1 año'
  return age === 1 ? '1 año' : `${age} años`
}

function PetList({ pets, onRemove }) {
  // Estado vacío
  if (pets.length === 0) {
    return (
      <section className="pet-list">
        <h2>Mascotas registradas de Canella</h2>
        <p className="empty">Todavía no hay mascotas. ¡Agrega la primera!</p>
      </section>
    )
  }

  const handleRemove = (pet) => {
    if (window.confirm(`¿Eliminar a ${pet.name}?`)) {
      onRemove(pet.id)
    }
  }

  return (
    <section className="pet-list">
      <h2>
        Mascotas registradas de Canella: <span className="count">{pets.length}</span>
      </h2>

      <ul>
        {pets.map((pet) => (
          <li key={pet.id} className="pet-card">
            <div className="pet-info">
              <h3>{pet.name}</h3>
              <p>
                Tiene {formatAge(pet.age)} y es de <strong>{pet.owner}</strong>
              </p>
            </div>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => handleRemove(pet)}
              aria-label={`Eliminar a ${pet.name}`}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default PetList