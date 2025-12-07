import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { Menu, X, Search, Filter, User, MessageCircle, Wallet, Settings, Star, FileText } from 'lucide-react'

function Dashboard() {
  const navigate = useNavigate()
  const { user, users } = useUser()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('all') // all, student, landlord
  const [selectedCity, setSelectedCity] = useState('all')
  const [selectedGender, setSelectedGender] = useState('all')
  const [minAge, setMinAge] = useState('')
  const [maxAge, setMaxAge] = useState('')
  const [sortBy, setSortBy] = useState('rating') // rating, newest, oldest
  const [showFilters, setShowFilters] = useState(false)
  const [filteredUsers, setFilteredUsers] = useState([])

  useEffect(() => {
    if (!user) {
      navigate('/')
      return
    }
  }, [user, navigate])

  useEffect(() => {
    filterUsers()
  }, [users, searchTerm, selectedRole, selectedCity, selectedGender, minAge, maxAge, sortBy])

  const filterUsers = () => {
    let filtered = users.filter(u => u.id !== user?.id)

    // Role filter
    if (selectedRole !== 'all') {
      filtered = filtered.filter(u => u.role === selectedRole)
    }

    // City filter
    if (selectedCity !== 'all') {
      filtered = filtered.filter(u => u.city === selectedCity)
    }

    // Gender filter
    if (selectedGender !== 'all') {
      filtered = filtered.filter(u => u.gender === selectedGender)
    }

    // Age filter
    if (minAge) {
      filtered = filtered.filter(u => parseInt(u.age) >= parseInt(minAge))
    }
    if (maxAge) {
      filtered = filtered.filter(u => parseInt(u.age) <= parseInt(maxAge))
    }

    // Search term
    if (searchTerm) {
      filtered = filtered.filter(u => 
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Sort
    if (sortBy === 'rating') {
      filtered.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0))
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => b.id - a.id)
    } else if (sortBy === 'oldest') {
      filtered.sort((a, b) => a.id - b.id)
    }

    setFilteredUsers(filtered)
  }

  const cities = [...new Set(users.map(u => u.city))].sort()

  const handleConnect = (userId) => {
    navigate(`/chat/${userId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-blue-500/20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-blue-500/10 rounded-lg transition-colors hover:text-blue-300"
            >
              {sidebarOpen ? <X className="w-6 h-6 text-blue-500" /> : <Menu className="w-6 h-6 text-blue-500" />}
            </button>
            <div className="flex items-center gap-2">
              <img 
                src="/logo-icon.svg" 
                alt="StaySafe Student" 
                className="w-10 h-10"
              />
              <span className="text-xl font-bold text-blue-500 font-logo hidden sm:block">StaySafe Student</span>
            </div>
          </div>

          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
              <input
                type="text"
                placeholder="Pretraži..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900/50 backdrop-blur-sm border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          <button
            onClick={() => navigate(`/profile/${user?.id}`)}
            className="p-2 hover:bg-blue-500/10 rounded-lg transition-colors hover:text-blue-300"
          >
            <User className="w-6 h-6 text-blue-400" />
          </button>
        </div>
      </header>

      <div className="flex max-w-6xl mx-auto relative z-10">
        {/* Sidebar */}
        <aside
          className={`fixed left-0 top-0 h-full w-64 bg-slate-900/90 backdrop-blur-xl border-r border-blue-500/20 transform transition-transform duration-300 z-40 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 lg:static`}
        >
          <div className="p-4">
            <div className="mb-6 pt-4">
              <div className="flex items-center gap-2 mb-4">
                <img 
                  src="/logo-icon.svg" 
                  alt="StaySafe Student" 
                  className="w-10 h-10"
                />
                <span className="text-lg font-bold text-blue-500 font-logo">StaySafe</span>
              </div>
            </div>

            <nav className="space-y-2">
              <button
                onClick={() => {
                  navigate(`/profile/${user?.id}`)
                  setSidebarOpen(false)
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-blue-500/10 rounded-lg transition-colors hover:text-blue-300"
              >
                <User className="w-5 h-5 text-blue-400" />
                <span>Moj Profil</span>
              </button>
              <button
                onClick={() => {
                  navigate('/settings')
                  setSidebarOpen(false)
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-blue-500/10 rounded-lg transition-colors hover:text-blue-300"
              >
                <Settings className="w-5 h-5 text-blue-400" />
                <span>Postavke</span>
              </button>
              <button
                onClick={() => {
                  navigate('/chat')
                  setSidebarOpen(false)
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-blue-500/10 rounded-lg transition-colors hover:text-blue-300"
              >
                <MessageCircle className="w-5 h-5 text-blue-400" />
                <span>Chat</span>
              </button>
              <button
                onClick={() => {
                  navigate('/wallet')
                  setSidebarOpen(false)
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-blue-500/10 rounded-lg transition-colors hover:text-blue-300"
              >
                <Wallet className="w-5 h-5 text-blue-400" />
                <span>Wallet</span>
              </button>
              <button
                onClick={() => {
                  setSidebarOpen(false)
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-blue-500/10 rounded-lg transition-colors hover:text-blue-300 opacity-50 cursor-default"
                disabled
              >
                <FileText className="w-5 h-5 text-blue-400" />
                <span>Ugovori</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8">
          {/* Filters */}
          <div className="mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-900/80 backdrop-blur-sm border border-blue-500/30 rounded-lg hover:bg-blue-500/10 hover:border-blue-500/50 transition-all"
            >
              <Filter className="w-5 h-5" />
              <span>Filteri</span>
            </button>

            {showFilters && (
              <div className="mt-4 p-6 bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl space-y-4 shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Uloga</label>
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">Sve</option>
                      <option value="student">Student</option>
                      <option value="landlord">Najmodavac</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Grad</label>
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">Svi gradovi</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Spol</label>
                    <select
                      value={selectedGender}
                      onChange={(e) => setSelectedGender(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">Svi</option>
                      <option value="M">Muški</option>
                      <option value="F">Ženski</option>
                      <option value="Other">Ostalo</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Sortiraj po</label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="rating">Ocjena</option>
                      <option value="newest">Najnoviji</option>
                      <option value="oldest">Najstariji</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Min. dob</label>
                    <input
                      type="number"
                      value={minAge}
                      onChange={(e) => setMinAge(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Max. dob</label>
                    <input
                      type="number"
                      value={maxAge}
                      onChange={(e) => setMaxAge(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Users Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.map((profileUser) => (
              <div
                key={profileUser.id}
                className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl overflow-hidden hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20 transition-all cursor-pointer transform hover:scale-[1.02]"
                onClick={() => navigate(`/profile/${profileUser.id}`)}
              >
                {profileUser.role === 'landlord' && profileUser.apartmentImages?.[0] && (
                  <img
                    src={profileUser.apartmentImages[0]}
                    alt="Apartment"
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{profileUser.name}</h3>
                      <p className="text-sm text-gray-400">{profileUser.city}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium">
                        {profileUser.averageRating?.toFixed(1) || '0.0'}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-300 mb-3 line-clamp-2">
                    {profileUser.description}
                  </p>

                  {profileUser.role === 'landlord' && (
                    <div className="mb-3 text-sm text-gray-400">
                      <p>{profileUser.apartmentSize}m² • {profileUser.apartmentPrice}€/mjesec</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded">
                      {profileUser.role === 'student' ? 'Student' : 'Najmodavac'}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleConnect(profileUser.id)
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white text-sm font-medium rounded-lg transition-all shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/50"
                    >
                      Poveži se
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400">Nema rezultata za vaše pretrage.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default Dashboard

