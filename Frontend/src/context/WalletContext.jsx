import { createContext, useContext, useState, useEffect } from 'react'
import { useUser } from './UserContext'

const WalletContext = createContext()

export function WalletProvider({ children }) {
  const { user } = useUser()
  const [balance, setBalance] = useState({ usdc: 1000, eur: 920 }) // Default balance for demo
  const [isConnected, setIsConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState(null)

  useEffect(() => {
    const storedBalance = localStorage.getItem('staysafe_wallet_balance')
    if (storedBalance) {
      setBalance(JSON.parse(storedBalance))
    }
    
    // Get wallet address from user
    if (user?.walletAddress) {
      setWalletAddress(user.walletAddress)
      setIsConnected(true)
    } else {
      const storedAddress = localStorage.getItem('user_wallet_address')
      if (storedAddress) {
        setWalletAddress(storedAddress)
        setIsConnected(true)
      }
    }
  }, [user])

  const connectWallet = async () => {
    try {
      // Check if MetaMask or other wallet is available
      if (window.ethereum) {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
        if (accounts.length > 0) {
          setWalletAddress(accounts[0])
          setIsConnected(true)
          localStorage.setItem('user_wallet_address', accounts[0])
          return true
        }
      }
      
      // Fallback: Use user's wallet address from registration
      if (user?.walletAddress) {
        setWalletAddress(user.walletAddress)
        setIsConnected(true)
        return true
      }
      
      // Generate a mock wallet address for demo
      const mockAddress = '0x' + Array.from({length: 40}, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join('')
      setWalletAddress(mockAddress)
      setIsConnected(true)
      localStorage.setItem('user_wallet_address', mockAddress)
      return true
    } catch (error) {
      console.error('Error connecting wallet:', error)
      return false
    }
  }

  const getBalance = async () => {
    // In production, this would query the blockchain or Paycek API
    // For now, return stored balance
    return balance
  }

  const convertUSDCtoEUR = (usdcAmount) => {
    // 1 USDC ≈ 0.92 EUR (approximate)
    return usdcAmount * 0.92
  }

  const convertEURtoUSDC = (eurAmount) => {
    return eurAmount / 0.92
  }

  const updateBalance = (newBalance) => {
    setBalance(newBalance)
    localStorage.setItem('staysafe_wallet_balance', JSON.stringify(newBalance))
  }

  const deductBalance = (amount) => {
    const newBalance = {
      usdc: Math.max(0, balance.usdc - amount),
      eur: Math.max(0, balance.eur - convertUSDCtoEUR(amount))
    }
    updateBalance(newBalance)
  }

  const addBalance = (amount) => {
    const newBalance = {
      usdc: balance.usdc + amount,
      eur: balance.eur + convertUSDCtoEUR(amount)
    }
    updateBalance(newBalance)
  }

  return (
    <WalletContext.Provider value={{ 
      balance, 
      isConnected,
      walletAddress,
      connectWallet, 
      getBalance, 
      convertUSDCtoEUR, 
      convertEURtoUSDC,
      updateBalance,
      deductBalance,
      addBalance
    }}>
      {children}
    </WalletContext.Provider>
  )
}

export const useWallet = () => useContext(WalletContext)

