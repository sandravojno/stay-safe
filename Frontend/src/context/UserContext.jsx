import { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [users, setUsers] = useState([])

  useEffect(() => {
    const storedUser = localStorage.getItem('staysafe_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    
    // Load mock users
    const mockUsers = generateMockUsers()
    setUsers(mockUsers)
    localStorage.setItem('staysafe_users', JSON.stringify(mockUsers))
  }, [])

  const login = (userData) => {
    // Generate wallet address if not present
    if (!userData.walletAddress) {
      // Generate a mock wallet address (in production, this would come from wallet provider)
      const mockAddress = '0x' + Array.from({length: 40}, () => Math.floor(Math.random() * 16).toString(16)).join('')
      userData.walletAddress = mockAddress
    }
    setUser(userData)
    localStorage.setItem('staysafe_user', JSON.stringify(userData))
    localStorage.setItem('user_wallet_address', userData.walletAddress)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('staysafe_user')
  }

  const updateUser = (updatedUser) => {
    setUser(updatedUser)
    localStorage.setItem('staysafe_user', JSON.stringify(updatedUser))
    
    // Update in users list
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u))
    const allUsers = JSON.parse(localStorage.getItem('staysafe_users') || '[]')
    const updatedUsers = allUsers.map(u => u.id === updatedUser.id ? updatedUser : u)
    localStorage.setItem('staysafe_users', JSON.stringify(updatedUsers))
  }

  return (
    <UserContext.Provider value={{ user, users, login, logout, updateUser }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => useContext(UserContext)

// Generate 30 mock users with 15 reviews each
function generateMockUsers() {
  const cities = ['Zagreb', 'Split', 'Rijeka', 'Osijek', 'Zadar', 'Pula', 'Dubrovnik']
  const roles = ['student', 'landlord']
  const genders = ['M', 'F', 'Other']
  const users = []

  for (let i = 1; i <= 30; i++) {
    const role = roles[Math.floor(Math.random() * roles.length)]
    const city = cities[Math.floor(Math.random() * cities.length)]
    const gender = genders[Math.floor(Math.random() * genders.length)]
    const age = role === 'student' ? 18 + Math.floor(Math.random() * 8) : 30 + Math.floor(Math.random() * 30)
    
    // Generate 15 realistic reviews (mix of positive and negative)
    const reviews = []
    const positiveComments = role === 'student' ? [
      'Odličan cimer! Uvijek čist i uredan, poštuje privatnost.',
      'Vrlo odgovoran student, nikad problema s plaćanjem.',
      'Prijateljski i komunikativan, preporučujem!',
      'Čist, tiho, poštuje pravila kuće. Savršen cimer.',
      'Profesionalan pristup, uvijek na vrijeme s plaćanjem.',
      'Odličan komunikator, sve je bilo dogovoreno unaprijed.',
      'Pouzdan i pouzdan, nikad problema.',
      'Vrlo pristojan i kulturan, ugodno suživot.',
      'Odličan cimer, preporučujem svima!',
      'Čist, organiziran, sve je bilo savršeno.',
    ] : [
      'Odličan stan, točno kao na slikama!',
      'Najmodavac je vrlo komunikativan i pristupačan.',
      'Stan je čist i dobro opremljen, preporučujem!',
      'Brzi odgovori, sve je bilo dogovoreno brzo.',
      'Profesionalan pristup, sve je prošlo glatko.',
      'Stan je u centru, odlična lokacija!',
      'Najmodavac je bio vrlo susretljiv i pomoćan.',
      'Sve je bilo kako je dogovoreno, bez problema.',
      'Odličan omjer cijene i kvalitete.',
      'Preporučujem, stan je savršen za studente.',
    ]
    
    const negativeComments = role === 'student' ? [
      'Nije baš čist, često zaboravlja pospremiti.',
      'Ponekad kasni s plaćanjem, ali inače ok.',
      'Glasan ponekad, ali nije loš cimer.',
      'Nije baš komunikativan, ali nema većih problema.',
      'Ponekad ne poštuje pravila, ali se može dogovoriti.',
    ] : [
      'Stan je malo stariji nego što se čini na slikama.',
      'Najmodavac ponekad sporo odgovara na poruke.',
      'Stan je ok, ali moglo bi biti čišće.',
      'Nije baš u centru kao što je rečeno, ali ok.',
      'Cijena je malo visoka za ono što nudi.',
    ]
    
    for (let j = 0; j < 15; j++) {
      const isPositive = Math.random() > 0.25 // 75% positive, 25% negative
      const commentPool = isPositive ? positiveComments : negativeComments
      const rating = isPositive 
        ? 4 + Math.floor(Math.random() * 2) // 4-5 for positive
        : 2 + Math.floor(Math.random() * 2) // 2-3 for negative
      
      reviews.push({
        id: `${i}-${j}`,
        reviewerId: Math.floor(Math.random() * 30) + 1,
        reviewerName: role === 'student' 
          ? `Student ${Math.floor(Math.random() * 30) + 1}`
          : `Najmodavac ${Math.floor(Math.random() * 30) + 1}`,
        rating: rating,
        comment: commentPool[Math.floor(Math.random() * commentPool.length)],
        date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
        blockchainHash: `0x${Math.random().toString(16).substr(2, 64)}`
      })
    }

    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

    // Generate wallet address
    const walletAddress = '0x' + Array.from({length: 40}, () => Math.floor(Math.random() * 16).toString(16)).join('')
    
    if (role === 'student') {
      users.push({
        id: i,
        role: 'student',
        name: `Student ${i}`,
        email: `student${i}@example.com`,
        city,
        age,
        gender,
        description: `Student looking for accommodation in ${city}. Clean, responsible, and friendly.`,
        studentId: `STU${String(i).padStart(6, '0')}`,
        university: ['Sveučilište u Zagrebu', 'Sveučilište u Splitu', 'Sveučilište u Rijeci'][Math.floor(Math.random() * 3)],
        reviews,
        averageRating: avgRating,
        totalInteractions: Math.floor(Math.random() * 50) + 10,
        profileImage: null,
        verified: false,
        walletAddress
      })
    } else {
      users.push({
        id: i,
        role: 'landlord',
        name: `Landlord ${i}`,
        email: `landlord${i}@example.com`,
        city,
        age,
        gender,
        description: `Apartment in ${city}. Size: ${30 + Math.floor(Math.random() * 50)}m², Price: ${200 + Math.floor(Math.random() * 400)}€/month`,
        apartmentSize: 30 + Math.floor(Math.random() * 50),
        apartmentPrice: 200 + Math.floor(Math.random() * 400),
        apartmentLocation: `${city}, ${['Centar', 'Novi Zagreb', 'Maksimir', 'Trešnjevka'][Math.floor(Math.random() * 4)]}`,
        apartmentImages: [
          `https://picsum.photos/400/300?random=${i}1`,
          `https://picsum.photos/400/300?random=${i}2`,
          `https://picsum.photos/400/300?random=${i}3`
        ],
        reviews,
        averageRating: avgRating,
        totalInteractions: Math.floor(Math.random() * 50) + 10,
        profileImage: null,
        verified: false,
        walletAddress
      })
    }
  }

  return users
}

