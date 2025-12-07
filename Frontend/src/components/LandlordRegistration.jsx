import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

function LandlordRegistration() {
  const navigate = useNavigate()
  const { login } = useUser()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    city: '',
    age: '',
    gender: '',
    description: '',
    apartmentSize: '',
    apartmentPrice: '',
    apartmentLocation: '',
    apartmentImages: [],
    idCard: null,
    utilityBill: null
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleFileChange = (e) => {
    if (e.target.name === 'apartmentImages') {
      setFormData({
        ...formData,
        apartmentImages: Array.from(e.target.files)
      })
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.files[0]
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const userData = {
      id: Date.now(),
      ...formData,
      role: 'landlord',
      reviews: [],
      averageRating: 0,
      totalInteractions: 0,
      verified: false
    }

    login(userData)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-black py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-500 font-logo mb-2">Registracija - Najmodavac</h1>
          <p className="text-gray-400">Unesite svoje podatke</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-2xl p-8 border border-gray-800 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Ime i prezime *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Lozinka *</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Grad *</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Dob *</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Spol *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Odaberi</option>
                <option value="M">Muški</option>
                <option value="F">Ženski</option>
                <option value="Other">Ostalo</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Veličina stana (m²) *</label>
              <input
                type="number"
                name="apartmentSize"
                value={formData.apartmentSize}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Cijena stana (€/mjesec) *</label>
              <input
                type="number"
                name="apartmentPrice"
                value={formData.apartmentPrice}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Lokacija stana *</label>
            <input
              type="text"
              name="apartmentLocation"
              value={formData.apartmentLocation}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="npr. Zagreb, Centar, Ilica 15"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Opis stana *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Detaljan opis stana, opremljenost, uvjeti..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Slike stana * (min. 1)</label>
            <input
              type="file"
              name="apartmentImages"
              onChange={handleFileChange}
              multiple
              required
              accept="image/*"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Osobna iskaznica *</label>
            <input
              type="file"
              name="idCard"
              onChange={handleFileChange}
              required
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Račun od struje *</label>
            <input
              type="file"
              name="utilityBill"
              onChange={handleFileChange}
              required
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">Račun mora sadržavati vaše ime, prezime i adresu</p>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate('/role-selection')}
              className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Odustani
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Registriraj se
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LandlordRegistration

