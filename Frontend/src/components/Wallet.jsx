import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWallet } from '../context/WalletContext'
import { ArrowLeft, Wallet as WalletIcon, ArrowRightLeft } from 'lucide-react'

function Wallet() {
  const navigate = useNavigate()
  const { balance, isConnected, connectWallet, convertUSDCtoEUR, convertEURtoUSDC, updateBalance } = useWallet()
  const [conversionAmount, setConversionAmount] = useState('')
  const [conversionType, setConversionType] = useState('usdc-to-eur')
  const [convertedAmount, setConvertedAmount] = useState(0)

  useEffect(() => {
    if (!isConnected) {
      connectWallet()
    }
  }, [isConnected, connectWallet])

  useEffect(() => {
    if (conversionAmount) {
      if (conversionType === 'usdc-to-eur') {
        setConvertedAmount(convertUSDCtoEUR(parseFloat(conversionAmount)))
      } else {
        setConvertedAmount(convertEURtoUSDC(parseFloat(conversionAmount)))
      }
    } else {
      setConvertedAmount(0)
    }
  }, [conversionAmount, conversionType, convertUSDCtoEUR, convertEURtoUSDC])

  const handleConvert = () => {
    if (!conversionAmount || parseFloat(conversionAmount) <= 0) return

    const amount = parseFloat(conversionAmount)
    if (conversionType === 'usdc-to-eur') {
      if (amount > balance.usdc) {
        alert('Nemate dovoljno USDC')
        return
      }
      const eurAmount = convertUSDCtoEUR(amount)
      updateBalance({
        usdc: balance.usdc - amount,
        eur: balance.eur + eurAmount
      })
    } else {
      if (amount > balance.eur) {
        alert('Nemate dovoljno EUR')
        return
      }
      const usdcAmount = convertEURtoUSDC(amount)
      updateBalance({
        usdc: balance.usdc + usdcAmount,
        eur: balance.eur - amount
      })
    }
    setConversionAmount('')
    setConvertedAmount(0)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-blue-500/10 rounded-lg transition-colors hover:text-blue-300"
          >
            <ArrowLeft className="w-6 h-6 text-blue-400" />
          </button>
          <h1 className="text-2xl font-bold">Wallet</h1>
        </div>

        {/* Wallet Connection Status */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 mb-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <WalletIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Status</p>
                <p className="font-semibold">
                  {isConnected ? (
                    <span className="text-green-500">Povezan (Paycek)</span>
                  ) : (
                    <span className="text-red-500">Nije povezan</span>
                  )}
                </p>
              </div>
            </div>
            {!isConnected && (
              <button
                onClick={connectWallet}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
              >
                Poveži wallet
              </button>
            )}
          </div>
        </div>

        {/* Balances */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">USDC</h3>
              <span className="text-xs text-gray-400">Stablecoin</span>
            </div>
            <p className="text-3xl font-bold text-blue-500">{balance.usdc.toFixed(2)}</p>
            <p className="text-sm text-gray-400 mt-2">
              ≈ {convertUSDCtoEUR(balance.usdc).toFixed(2)} EUR
            </p>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">EUR</h3>
              <span className="text-xs text-gray-400">Euro</span>
            </div>
            <p className="text-3xl font-bold text-blue-500">{balance.eur.toFixed(2)}</p>
            <p className="text-sm text-gray-400 mt-2">
              ≈ {convertEURtoUSDC(balance.eur).toFixed(2)} USDC
            </p>
          </div>
        </div>

        {/* Conversion */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 shadow-xl">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <ArrowRightLeft className="w-5 h-5" />
            Konverzija
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Od
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={conversionAmount}
                  onChange={(e) => setConversionAmount(e.target.value)}
                  placeholder="0.00"
                  className="flex-1 px-4 py-3 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
                <select
                  value={conversionType}
                  onChange={(e) => setConversionType(e.target.value)}
                  className="px-4 py-3 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                >
                  <option value="usdc-to-eur">USDC</option>
                  <option value="eur-to-usdc">EUR</option>
                </select>
              </div>
            </div>

            {conversionAmount && (
              <div className="text-center py-4">
                <p className="text-gray-400 mb-2">Rezultat</p>
                <p className="text-2xl font-bold text-blue-500">
                  {convertedAmount.toFixed(2)}{' '}
                  {conversionType === 'usdc-to-eur' ? 'EUR' : 'USDC'}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Tečaj: 1 USDC ≈ 0.92 EUR
                </p>
              </div>
            )}

            <button
              onClick={handleConvert}
              disabled={!conversionAmount || parseFloat(conversionAmount) <= 0}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/50"
            >
              Konvertiraj
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="mt-6 p-4 bg-blue-600/10 border border-blue-600/20 rounded-lg">
          <p className="text-sm text-blue-400">
            💡 Wallet je povezan s Paycek platformom. Sva plaćanja se izvršavaju u USDC stablecoinu.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Wallet

