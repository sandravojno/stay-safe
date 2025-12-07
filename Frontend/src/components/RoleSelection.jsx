import { useNavigate } from 'react-router-dom'
import { User } from 'lucide-react'

function RoleSelection() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center px-4 pt-12 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-4xl relative z-10">
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center mb-4">
            <img 
              src="/logo.svg" 
              alt="StaySafe Student Logo" 
              className="w-80 h-80 drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Role Selection Cards */}
        <div className="grid grid-cols-2 gap-8">
          {/* Student Card */}
          <button
            onClick={() => navigate('/register/student')}
            className="bg-gray-900/80 backdrop-blur-xl border-2 border-blue-500/30 hover:border-blue-500 rounded-3xl p-10 transition-all hover:scale-105 group shadow-xl hover:shadow-2xl hover:shadow-blue-500/20"
          >
            <div className="flex flex-col items-center">
              <div className="w-28 h-28 bg-gradient-to-br from-blue-600/30 to-blue-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:from-blue-600/40 group-hover:to-blue-500/30 transition-all shadow-lg">
                <User className="w-14 h-14 text-blue-400" strokeWidth={2} />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">Student</h2>
              <p className="text-gray-300 text-center text-lg">
                Tražite cimera ili stan?
              </p>
              <div className="mt-4 text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Kliknite za registraciju →
              </div>
            </div>
          </button>

          {/* Landlord Card */}
          <button
            onClick={() => navigate('/register/landlord')}
            className="bg-gray-900/80 backdrop-blur-xl border-2 border-blue-500/30 hover:border-blue-500 rounded-3xl p-10 transition-all hover:scale-105 group shadow-xl hover:shadow-2xl hover:shadow-blue-500/20"
          >
            <div className="flex flex-col items-center">
              <div className="w-28 h-28 bg-gradient-to-br from-blue-600/30 to-blue-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:from-blue-600/40 group-hover:to-blue-500/30 transition-all shadow-lg">
                <User className="w-14 h-14 text-blue-400" strokeWidth={2} />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">Najmodavac</h2>
              <p className="text-gray-300 text-center text-lg">
                Iznajmljujete stan studentima?
              </p>
              <div className="mt-4 text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Kliknite za registraciju →
              </div>
            </div>
          </button>
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-gray-300 hover:text-blue-300 transition-colors text-lg font-medium"
          >
            ← Povratak na prijavu
          </button>
        </div>
      </div>
    </div>
  )
}

export default RoleSelection

