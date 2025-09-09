import { useState, useEffect } from 'react'
import axios from 'axios'
import DogBreedCard from './components/DogBreedCard'

function App() {
  const [breeds, setBreeds] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchBreeds = async () => {
      try {
        setLoading(true)
        const response = await axios.get('https://dogapi.dog/api/v2/breeds')
        const mappedBreeds = response.data.data.map(breed => ({
          id: breed.id,
          name: breed.attributes.name,
          description: breed.attributes.description,
          life_span: breed.attributes.life_span,
          weight: { metric: breed.attributes.weight?.metric },
          hypoallergenic: breed.attributes.hypoallergenic,
        }))
        setBreeds(mappedBreeds)
        setError(null)
      } catch (err) {
        setError('Failed to fetch dog breeds. Please try again later.')
        console.error('Error fetching breeds:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchBreeds()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dog breeds...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Pet Dog Breed Management System</h1>
          <p className="text-gray-600">Discover different dog breeds and their characteristics</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {breeds.map((breed) => (
            <DogBreedCard key={breed.id} breed={breed} />
          ))}
        </div>

        <footer className="text-center mt-12 text-gray-500">
          <p>Total breeds displayed: {breeds.length}</p>
        </footer>
      </div>
    </div>
  )
}

export default App