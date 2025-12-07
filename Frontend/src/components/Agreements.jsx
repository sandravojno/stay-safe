import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { useWallet } from '../context/WalletContext'
import { useBlockchain } from '../context/BlockchainContext'
import { ArrowLeft, Plus, Calendar, DollarSign, MapPin, FileText, CheckCircle, XCircle, Clock } from 'lucide-react'

function Agreements() {
  const navigate = useNavigate()
  const { user } = useUser()
  const { balance, isConnected, deductBalance, walletAddress, connectWallet } = useWallet()
  const { getAgreements, createAgreement, payDeposit, payRent, activateAgreement, cancelAgreement, completeAgreement } = useBlockchain()
  const [agreements, setAgreements] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [selectedAgreement, setSelectedAgreement] = useState(null)

  // Form state
  const [formData, setFormData] = useState({
    landlordAddress: '',
    monthlyRent: '',
    deposit: '',
    startDate: '',
    duration: '',
    propertyAddress: '',
    terms: ''
  })

  useEffect(() => {
    // Ensure wallet is connected
    if (!isConnected && user) {
      connectWallet()
    }
  }, [user, isConnected, connectWallet])

  useEffect(() => {
    const address = walletAddress || user?.walletAddress || localStorage.getItem('user_wallet_address')
    if (address) {
      loadAgreements(address)
    } else {
      setLoading(false)
    }
  }, [walletAddress, user])

  const loadAgreements = async (address) => {
    if (!address) return
    
    setLoading(true)
    try {
      const data = await getAgreements(address)
      setAgreements(data || [])
    } catch (error) {
      console.error('Error loading agreements:', error)
      setAgreements([])
    } finally {
      setLoading(false)
    }
  }

  const handleCreateAgreement = async (e) => {
    e.preventDefault()
    const address = walletAddress || user?.walletAddress || localStorage.getItem('user_wallet_address')
    
    if (!address) {
      alert('Molimo povežite wallet prvo')
      await connectWallet()
      return
    }

    if (!formData.landlordAddress || !formData.monthlyRent || !formData.startDate || !formData.duration || !formData.propertyAddress) {
      alert('Molimo popunite sva obavezna polja')
      return
    }

    try {
      await createAgreement({
        student: address,
        landlord: formData.landlordAddress,
        monthlyRent: parseFloat(formData.monthlyRent),
        deposit: parseFloat(formData.deposit || 0),
        startDate: formData.startDate,
        duration: parseInt(formData.duration),
        propertyAddress: formData.propertyAddress,
        terms: formData.terms
      })
      
      setShowCreateForm(false)
      setFormData({
        landlordAddress: '',
        monthlyRent: '',
        deposit: '',
        startDate: '',
        duration: '',
        propertyAddress: '',
        terms: ''
      })
      const currentAddress = walletAddress || user?.walletAddress || localStorage.getItem('user_wallet_address')
      loadAgreements(currentAddress)
      alert('Ugovor je uspješno kreiran!')
    } catch (error) {
      alert('Greška pri kreiranju ugovora: ' + (error.message || 'Nepoznata greška'))
    }
  }

  const handlePayDeposit = async (agreementId) => {
    if (!isConnected) {
      alert('Molimo povežite wallet prvo')
      return
    }

    const agreement = agreements.find(a => a.id === agreementId)
    if (balance.usdc < parseFloat(agreement.deposit)) {
      alert('Nemate dovoljno USDC za depozit')
      return
    }

    if (confirm(`Potvrdite plaćanje depozita od ${agreement.deposit} USDC?`)) {
      try {
        await payDeposit(agreementId)
        // Update balance in simulation mode
        if (deductBalance) {
          deductBalance(parseFloat(agreement.deposit))
        }
        const currentAddress = walletAddress || user?.walletAddress || localStorage.getItem('user_wallet_address')
        loadAgreements(currentAddress)
        alert('Depozit je uspješno plaćen!')
      } catch (error) {
        alert('Greška pri plaćanju depozita: ' + error.message)
      }
    }
  }

  const handlePayRent = async (agreementId) => {
    if (!isConnected) {
      alert('Molimo povežite wallet prvo')
      return
    }

    const agreement = agreements.find(a => a.id === agreementId)
    if (balance.usdc < parseFloat(agreement.monthlyRent)) {
      alert('Nemate dovoljno USDC za najamninu')
      return
    }

    if (confirm(`Potvrdite plaćanje najamninu od ${agreement.monthlyRent} USDC?`)) {
      try {
        await payRent(agreementId)
        // Update balance in simulation mode
        if (deductBalance) {
          deductBalance(parseFloat(agreement.monthlyRent))
        }
        const currentAddress = walletAddress || user?.walletAddress || localStorage.getItem('user_wallet_address')
        loadAgreements(currentAddress)
        alert('Najamnina je uspješno plaćena!')
      } catch (error) {
        alert('Greška pri plaćanju najamninu: ' + error.message)
      }
    }
  }

  const handleActivate = async (agreementId) => {
    try {
      await activateAgreement(agreementId)
      const currentAddress = walletAddress || user?.walletAddress || localStorage.getItem('user_wallet_address')
      loadAgreements(currentAddress)
      alert('Ugovor je aktiviran!')
    } catch (error) {
      alert('Greška pri aktivaciji: ' + (error.message || 'Nepoznata greška'))
    }
  }

  const handleCancel = async (agreementId) => {
    if (confirm('Jeste li sigurni da želite otkazati ovaj ugovor?')) {
      try {
        await cancelAgreement(agreementId)
        const currentAddress = walletAddress || user?.walletAddress || localStorage.getItem('user_wallet_address')
        loadAgreements(currentAddress)
        alert('Ugovor je otkazan!')
      } catch (error) {
        alert('Greška pri otkazivanju: ' + (error.message || 'Nepoznata greška'))
      }
    }
  }

  const handleComplete = async (agreementId) => {
    if (confirm('Označiti ugovor kao završen?')) {
      try {
        await completeAgreement(agreementId)
        const currentAddress = walletAddress || user?.walletAddress || localStorage.getItem('user_wallet_address')
        loadAgreements(currentAddress)
        alert('Ugovor je označen kao završen!')
      } catch (error) {
        alert('Greška: ' + (error.message || 'Nepoznata greška'))
      }
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Active':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'Completed':
        return <CheckCircle className="w-5 h-5 text-blue-500" />
      case 'Cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-600/20 text-green-400 border-green-600/30'
      case 'Completed':
        return 'bg-blue-600/20 text-blue-400 border-blue-600/30'
      case 'Cancelled':
        return 'bg-red-600/20 text-red-400 border-red-600/30'
      default:
        return 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30'
    }
  }

  const formatDate = (timestamp) => {
    if (!timestamp || timestamp === 0) return 'N/A'
    try {
      // Handle both Unix timestamp (seconds) and milliseconds
      const ts = typeof timestamp === 'number' ? timestamp : parseInt(timestamp)
      const date = ts < 10000000000 ? new Date(ts * 1000) : new Date(ts)
      if (isNaN(date.getTime())) return 'N/A'
      return date.toLocaleDateString('hr-HR')
    } catch (error) {
      return 'N/A'
    }
  }

  const isStudent = (agreement) => {
    const address = walletAddress || user?.walletAddress || localStorage.getItem('user_wallet_address')
    return agreement.student?.toLowerCase() === address?.toLowerCase()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-blue-500/10 rounded-lg transition-colors hover:text-blue-300"
            >
              <ArrowLeft className="w-6 h-6 text-blue-400" />
            </button>
            <h1 className="text-2xl font-bold">Pametni Ugovori</h1>
          </div>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/50"
          >
            <Plus className="w-5 h-5" />
            Novi Ugovor
          </button>
        </div>

        {/* Create Agreement Form */}
        {showCreateForm && (
          <div className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 mb-6 shadow-xl">
            <h2 className="text-xl font-bold mb-4">Kreiraj Novi Ugovor</h2>
            <form onSubmit={handleCreateAgreement} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Adresa Najmodavca (Wallet) *
                  </label>
                  <input
                    type="text"
                    value={formData.landlordAddress}
                    onChange={(e) => setFormData({ ...formData, landlordAddress: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    placeholder="0x..."
                    required
                  />
                  <p className="text-xs text-gray-400 mt-1">Unesite wallet adresu najmodavca (može biti mock adresa za testiranje)</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Mjesečna Najamnina (USDC)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.monthlyRent}
                    onChange={(e) => setFormData({ ...formData, monthlyRent: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Depozit (USDC)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.deposit}
                    onChange={(e) => setFormData({ ...formData, deposit: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Datum Početka
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Trajanje (mjeseci)
                  </label>
                  <input
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Adresa Stana
                  </label>
                  <input
                    type="text"
                    value={formData.propertyAddress}
                    onChange={(e) => setFormData({ ...formData, propertyAddress: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Uvjeti (opcionalno)
                </label>
                <textarea
                  value={formData.terms}
                  onChange={(e) => setFormData({ ...formData, terms: e.target.value })}
                  rows="3"
                  className="w-full px-4 py-2 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/50"
                >
                  Kreiraj Ugovor
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-6 py-2 bg-slate-800/50 hover:bg-slate-700/50 text-white font-semibold rounded-lg transition-colors border border-blue-500/20"
                >
                  Odustani
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Agreements List */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-400">Učitavanje...</p>
          </div>
        ) : agreements.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">Nemate ugovora. Kreirajte novi ugovor da počnete.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* U Tijeku */}
            {active.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  U Tijeku ({active.length})
                </h2>
                <div className="space-y-4">
                  {active.map((agreement) => (
                    <AgreementCard
                      key={agreement.id}
                      agreement={agreement}
                      isStudent={isStudent(agreement)}
                      selectedAgreement={selectedAgreement}
                      setSelectedAgreement={setSelectedAgreement}
                      handlePayDeposit={handlePayDeposit}
                      handlePayRent={handlePayRent}
                      handleActivate={handleActivate}
                      handleCancel={handleCancel}
                      handleComplete={handleComplete}
                      getStatusIcon={getStatusIcon}
                      getStatusColor={getStatusColor}
                      formatDate={formatDate}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Budući */}
            {future.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Clock className="w-6 h-6 text-yellow-500" />
                  Budući ({future.length})
                </h2>
                <div className="space-y-4">
                  {future.map((agreement) => (
                    <AgreementCard
                      key={agreement.id}
                      agreement={agreement}
                      isStudent={isStudent(agreement)}
                      selectedAgreement={selectedAgreement}
                      setSelectedAgreement={setSelectedAgreement}
                      handlePayDeposit={handlePayDeposit}
                      handlePayRent={handlePayRent}
                      handleActivate={handleActivate}
                      handleCancel={handleCancel}
                      handleComplete={handleComplete}
                      getStatusIcon={getStatusIcon}
                      getStatusColor={getStatusColor}
                      formatDate={formatDate}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Prijašnji */}
            {past.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <XCircle className="w-6 h-6 text-gray-400" />
                  Prijašnji / Istekli ({past.length})
                </h2>
                <div className="space-y-4">
                  {past.map((agreement) => (
                    <AgreementCard
                      key={agreement.id}
                      agreement={agreement}
                      isStudent={isStudent(agreement)}
                      selectedAgreement={selectedAgreement}
                      setSelectedAgreement={setSelectedAgreement}
                      handlePayDeposit={handlePayDeposit}
                      handlePayRent={handlePayRent}
                      handleActivate={handleActivate}
                      handleCancel={handleCancel}
                      handleComplete={handleComplete}
                      getStatusIcon={getStatusIcon}
                      getStatusColor={getStatusColor}
                      formatDate={formatDate}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// Agreement Card Component
function AgreementCard({
  agreement,
  isStudent,
  selectedAgreement,
  setSelectedAgreement,
  handlePayDeposit,
  handlePayRent,
  handleActivate,
  handleCancel,
  handleComplete,
  getStatusIcon,
  getStatusColor,
  formatDate
}) {
  return (
    <div className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            {getStatusIcon(agreement.status)}
            <h3 className="text-xl font-bold">Ugovor #{agreement.id}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(agreement.status)}`}>
              {agreement.status}
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-300 truncate">{agreement.propertyAddress}</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-300">{agreement.monthlyRent} USDC/mjesec</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-300">
                {formatDate(agreement.startDate)} - {formatDate(agreement.endDate)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-300">{agreement.duration} mjeseci</span>
            </div>
          </div>
          {agreement.deposit > 0 && (
            <div className="mt-2 text-sm text-gray-400">
              Depozit: {agreement.deposit} USDC {agreement.depositPaid ? '(Plaćen)' : '(Nije plaćen)'}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-blue-500/10">
        {isStudent && agreement.status === 'Pending' && !agreement.depositPaid && (
          <button
            onClick={() => handlePayDeposit(agreement.id)}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Plati Depozit
          </button>
        )}
        {!isStudent && agreement.status === 'Pending' && agreement.depositPaid && (
          <button
            onClick={() => handleActivate(agreement.id)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Aktiviraj Ugovor
          </button>
        )}
        {isStudent && agreement.status === 'Active' && (
          <button
            onClick={() => handlePayRent(agreement.id)}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Plati Najamninu
          </button>
        )}
        {(agreement.status === 'Pending' || agreement.status === 'Active') && (
          <button
            onClick={() => handleCancel(agreement.id)}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Otkaži
          </button>
        )}
        {agreement.status === 'Active' && (
          <button
            onClick={() => handleComplete(agreement.id)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Završi Ugovor
          </button>
        )}
        <button
          onClick={() => setSelectedAgreement(selectedAgreement === agreement.id ? null : agreement.id)}
          className="ml-auto px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-white text-sm font-medium rounded-lg transition-colors border border-blue-500/20"
        >
          {selectedAgreement === agreement.id ? 'Sakrij Detalje' : 'Prikaži Detalje'}
        </button>
      </div>

      {selectedAgreement === agreement.id && (
        <div className="mt-4 pt-4 border-t border-blue-500/10">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Student:</span>
              <p className="text-gray-300 font-mono text-xs">{agreement.student}</p>
            </div>
            <div>
              <span className="text-gray-400">Najmodavac:</span>
              <p className="text-gray-300 font-mono text-xs">{agreement.landlord}</p>
            </div>
            <div>
              <span className="text-gray-400">Kreiran:</span>
              <p className="text-gray-300">{formatDate(agreement.createdAt)}</p>
            </div>
            {agreement.lastPaymentDate > 0 && (
              <div>
                <span className="text-gray-400">Zadnje plaćanje:</span>
                <p className="text-gray-300">{formatDate(agreement.lastPaymentDate)}</p>
              </div>
            )}
          </div>
          {agreement.terms && (
            <div className="mt-4">
              <span className="text-gray-400">Uvjeti:</span>
              <p className="text-gray-300 mt-1">{agreement.terms}</p>
            </div>
          )}
          {agreement.blockchainHash && (
            <div className="mt-4">
              <span className="text-gray-400">Blockchain Hash:</span>
              <p className="text-gray-300 font-mono text-xs">{agreement.blockchainHash}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Agreements
              <div
                key={agreement.id}
                className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusIcon(agreement.status)}
                      <h3 className="text-xl font-bold">Ugovor #{agreement.id}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(agreement.status)}`}>
                        {agreement.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-300">{agreement.propertyAddress}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-300">{agreement.monthlyRent} USDC/mjesec</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-300">
                          {formatDate(agreement.startDate)} - {formatDate(agreement.endDate)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-300">{agreement.duration} mjeseci</span>
                      </div>
                    </div>
                    {agreement.deposit > 0 && (
                      <div className="mt-2 text-sm text-gray-400">
                        Depozit: {agreement.deposit} USDC {agreement.depositPaid ? '(Plaćen)' : '(Nije plaćen)'}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-blue-500/10">
                  {isStudent(agreement) && agreement.status === 'Pending' && !agreement.depositPaid && (
                    <button
                      onClick={() => handlePayDeposit(agreement.id)}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      Plati Depozit
                    </button>
                  )}
                  {!isStudent(agreement) && agreement.status === 'Pending' && agreement.depositPaid && (
                    <button
                      onClick={() => handleActivate(agreement.id)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      Aktiviraj Ugovor
                    </button>
                  )}
                  {isStudent(agreement) && agreement.status === 'Active' && (
                    <button
                      onClick={() => handlePayRent(agreement.id)}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      Plati Najamninu
                    </button>
                  )}
                  {(agreement.status === 'Pending' || agreement.status === 'Active') && (
                    <button
                      onClick={() => handleCancel(agreement.id)}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      Otkaži
                    </button>
                  )}
                  {agreement.status === 'Active' && (
                    <button
                      onClick={() => handleComplete(agreement.id)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      Završi Ugovor
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedAgreement(selectedAgreement === agreement.id ? null : agreement.id)}
                    className="ml-auto px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    {selectedAgreement === agreement.id ? 'Sakrij Detalje' : 'Prikaži Detalje'}
                  </button>
                </div>

                {selectedAgreement === agreement.id && (
                  <div className="mt-4 pt-4 border-t border-blue-500/10">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Student:</span>
                        <p className="text-gray-300 font-mono text-xs">{agreement.student}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Najmodavac:</span>
                        <p className="text-gray-300 font-mono text-xs">{agreement.landlord}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Kreiran:</span>
                        <p className="text-gray-300">{formatDate(agreement.createdAt)}</p>
                      </div>
                      {agreement.lastPaymentDate > 0 && (
                        <div>
                          <span className="text-gray-400">Zadnje plaćanje:</span>
                          <p className="text-gray-300">{formatDate(agreement.lastPaymentDate)}</p>
                        </div>
                      )}
                    </div>
                    {agreement.terms && (
                      <div className="mt-4">
                        <span className="text-gray-400">Uvjeti:</span>
                        <p className="text-gray-300 mt-1">{agreement.terms}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Agreements

