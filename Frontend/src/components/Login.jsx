import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { QrCode } from 'lucide-react'
import QRCode from './QRCode'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showQR, setShowQR] = useState(false)
  const navigate = useNavigate()
  const { login } = useUser()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Simple validation
    if (!email || !password) {
      setError('Molimo unesite email i lozinku')
      return
    }

    // For MVP, allow any login
    const userData = {
      id: 1,
      email,
      name: email.split('@')[0],
      role: 'student' // Will be set during registration
    }

    login(userData)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Animated floating circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large circle - slow horizontal movement */}
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-3xl animate-float-slow"></div>
        
        {/* Medium circle - vertical movement */}
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-3xl animate-float-medium"></div>
        
        {/* Small circle - diagonal movement */}
        <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-blue-400/8 rounded-full blur-3xl animate-float-fast"></div>
        
        {/* Extra large circle - very slow */}
        <div className="absolute top-0 right-1/3 w-[600px] h-[600px] bg-blue-700/6 rounded-full blur-3xl animate-float-very-slow"></div>
        
        {/* Medium circle - bottom left */}
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-blue-600/7 rounded-full blur-3xl animate-float-slow-reverse"></div>
        
        {/* Small circle - top center */}
        <div className="absolute top-1/3 left-1/2 w-[250px] h-[250px] bg-blue-500/9 rounded-full blur-3xl animate-float-medium-reverse"></div>
      </div>

      <div className="w-full max-w-md px-6 relative z-10">
        {/* QR Code Button */}
        <div className="absolute top-4 right-4 z-20">
          <button
            onClick={() => setShowQR(true)}
            className="p-3 bg-blue-600/90 hover:bg-blue-700 backdrop-blur-sm text-white rounded-lg transition-all shadow-lg hover:shadow-blue-500/50"
            title="Prikaži QR kod"
          >
            <QrCode className="w-6 h-6" />
          </button>
        </div>

        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center mb-4">
            <img 
              src="/logo.svg" 
              alt="StaySafe Student Logo" 
              className="w-96 h-96 drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border border-blue-500/20 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-blue-300 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800/50 border border-blue-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="vas@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-blue-300 mb-2">
                Lozinka
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800/50 border border-blue-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/50 transform hover:scale-[1.02]"
            >
              Prijava
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-300 text-sm">
              Nemate račun?{' '}
              <button
                onClick={() => navigate('/role-selection')}
                className="text-blue-400 hover:text-blue-300 font-semibold transition-colors underline decoration-blue-500/50 hover:decoration-blue-400"
              >
                Registrirajte se
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQR && <QRCode onClose={() => setShowQR(false)} />}
    </div>
  )
}

export default Login

