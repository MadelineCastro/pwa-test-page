import { useState } from 'react'

const initialForm = { name: '', age: '', owner: '' }

function PetForm({ onAdd }) {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const name = form.name.trim()
    const owner = form.owner.trim()
    const age = Number(form.age)

    if (!name || !owner || form.age === '') {
      setError('Completa todos los campos.')
      return
    }
    if (!Number.isInteger(age) || age < 0 || age > 40) {
      setError('La edad debe ser un número entero entre 0 y 40.')
      return
    }

    onAdd({ name, age, owner })
    setForm(initialForm) // limpia el formulario
  }

  return (
    <form className="pet-form" onSubmit={handleSubmit} noValidate>
      <h2>Agregar mascota</h2>

      <div className="field">
        <label htmlFor="name">Nombre de la mascota</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Ej. Firulais"
          maxLength={40}
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="age">Edad (años)</label>
        <input
          id="age"
          name="age"
          type="number"
          inputMode="numeric"
          min={0}
          max={40}
          step={1}
          placeholder="Ej. 3"
          value={form.age}
          onChange={handleChange}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="owner">Dueño o dueña</label>
        <input
          id="owner"
          name="owner"
          type="text"
          placeholder="Ej. Ana López"
          maxLength={60}
          value={form.owner}
          onChange={handleChange}
          required
        />
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-primary">
        Agregar
      </button>
    </form>
  )
}

export default PetForm