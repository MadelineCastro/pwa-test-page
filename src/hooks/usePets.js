
// Ejemplo de guardado de cada mascota 

// {
//   "id": "3f1c…",
//   "name": "Nicolas",
//   "age": 3,
//   "owner": "Madeline",
//   "createdAt": 1764195600000
// }

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'mascotas-pwa:pets' // clave para datos en local storage

function loadPets() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

// ID único para cada mascota.
function createId() {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function usePets() {
  const [pets, setPets] = useState(loadPets)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pets))
    } catch (error) {
      console.error('No se pudieron guardar las mascotas:', error)
    }
  }, [pets])

  const addPet = ({ name, age, owner }) => {
    const newPet = {
      id: createId(),
      name: name.trim(),
      age: Number(age),
      owner: owner.trim(),
      createdAt: Date.now(),
    }
    setPets((prev) => [newPet, ...prev])
  }

  const removePet = (id) => {
    setPets((prev) => prev.filter((pet) => pet.id !== id))
  }

  return { pets, addPet, removePet }
}