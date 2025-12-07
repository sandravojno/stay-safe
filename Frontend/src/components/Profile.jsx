import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { ArrowLeft, Star, MessageCircle, User as UserIcon } from 'lucide-react'

function Profile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user: currentUser, users } = useUser()
  const [profileUser, setProfileUser] = useState(null)
  const [showAllReviews, setShowAllReviews] = useState(false)

  useEffect(() => {
    if (id) {
      const found = users.find(u => u.id === parseInt(id))
      if (found) {
        setProfileUser(found)
      } else if (currentUser && currentUser.id === parseInt(id)) {
        setProfileUser(currentUser)
      }
    } else if (currentUser) {
      setProfileUser(currentUser)
    }
  }, [id, users, currentUser])

  if (!profileUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center">
        <p className="text-gray-400">Učitavanje...</p>
      </div>
    )
  }

  const isOwnProfile = currentUser?.id === profileUser.id
  const displayedReviews = showAllReviews ? profileUser.reviews : profileUser.reviews.slice(0, 5)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-blue-500/10 rounded-lg transition-colors hover:text-blue-300"
          >
            <ArrowLeft className="w-6 h-6 text-blue-400" />
          </button>
          <h1 className="text-2xl font-bold">Profil</h1>
        </div>

        {/* Profile Header */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 mb-6 shadow-xl">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center">
              {profileUser.profileImage ? (
                <img
                  src={profileUser.profileImage}
                  alt={profileUser.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <UserIcon className="w-12 h-12 text-white" />
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-bold">{profileUser.name}</h2>
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-lg font-semibold">
                    {profileUser.averageRating?.toFixed(1) || '0.0'}
                  </span>
                </div>
              </div>
              <p className="text-gray-400 mb-4">{profileUser.city} • {profileUser.age} godina</p>
              <p className="text-gray-300 mb-4">{profileUser.description}</p>
              
              {profileUser.role === 'landlord' && (
                <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-slate-800/50 rounded-lg border border-blue-500/10">
                  <div>
                    <p className="text-sm text-gray-400">Veličina</p>
                    <p className="text-lg font-semibold">{profileUser.apartmentSize}m²</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Cijena</p>
                    <p className="text-lg font-semibold">{profileUser.apartmentPrice}€/mjesec</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Lokacija</p>
                    <p className="text-sm font-semibold">{profileUser.apartmentLocation}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4">
                <div className="text-sm">
                  <span className="text-gray-400">Interakcije: </span>
                  <span className="font-semibold">{profileUser.totalInteractions || 0}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-400">Recenzije: </span>
                  <span className="font-semibold">{profileUser.reviews?.length || 0}</span>
                </div>
                {!isOwnProfile && (
                  <button
                    onClick={() => navigate(`/chat/${profileUser.id}`)}
                    className="ml-auto px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/50 flex items-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Poveži se
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Apartment Images (Landlord) */}
        {profileUser.role === 'landlord' && profileUser.apartmentImages && (
          <div className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 mb-6 shadow-xl">
            <h3 className="text-xl font-bold mb-4">Slike stana</h3>
            <div className="grid grid-cols-3 gap-4">
              {profileUser.apartmentImages.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Apartment ${idx + 1}`}
                  className="w-full h-48 object-cover rounded-lg"
                />
              ))}
            </div>
          </div>
        )}

        {/* Reviews */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Recenzije ({profileUser.reviews?.length || 0})</h3>
            {profileUser.reviews?.length > 5 && (
              <button
                onClick={() => setShowAllReviews(!showAllReviews)}
                className="text-blue-500 hover:text-blue-400 text-sm font-medium"
              >
                {showAllReviews ? 'Prikaži manje' : 'Prikaži sve'}
              </button>
            )}
          </div>

          <div className="space-y-4">
            {displayedReviews.map((review) => (
              <div key={review.id} className="border-b border-blue-500/10 pb-4 last:border-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold">{review.reviewerName}</p>
                    <p className="text-sm text-gray-400">
                      {new Date(review.date).toLocaleDateString('hr-HR')}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? 'text-yellow-500 fill-yellow-500'
                            : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-gray-300 mb-2">{review.comment}</p>
                <p className="text-xs text-gray-500">
                  Blockchain hash: {review.blockchainHash?.substring(0, 20)}...
                </p>
              </div>
            ))}
          </div>

          {(!profileUser.reviews || profileUser.reviews.length === 0) && (
            <p className="text-gray-400 text-center py-8">Nema recenzija</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile

