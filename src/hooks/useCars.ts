import { useState, useEffect } from 'react'
import { Car } from '../types/car'
import { mockCars } from '../data/mockCars'

export const useCars = () => {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Имитация загрузки данных
    const loadCars = async () => {
      try {
        setLoading(true)
        // В реальном приложении здесь был бы API call
        await new Promise(resolve => setTimeout(resolve, 500))
        setCars(mockCars)
      } catch (err) {
        setError('Ошибка при загрузке автомобилей')
      } finally {
        setLoading(false)
      }
    }

    loadCars()
  }, [])

  const getCarById = (id: number): Car | undefined => {
    return cars.find(car => car.id === id)
  }

  return {
    cars,
    loading,
    error,
    getCarById
  }
}