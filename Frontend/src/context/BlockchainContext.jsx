import { createContext, useContext, useState } from 'react'
import axios from 'axios'

const BlockchainContext = createContext()

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

export function BlockchainProvider({ children }) {
  const [reviews, setReviews] = useState([])

  // Simulate blockchain storage
  const addReviewToBlockchain = async (review) => {
    // In production, this would interact with a smart contract
    const hash = `0x${Math.random().toString(16).substr(2, 64)}`
    const blockchainReview = {
      ...review,
      blockchainHash: hash,
      timestamp: new Date().toISOString(),
      blockNumber: Math.floor(Math.random() * 1000000)
    }
    
    setReviews(prev => [...prev, blockchainReview])
    return blockchainReview
  }

  const getReviewsFromBlockchain = async (userId) => {
    // In production, this would query the blockchain
    return reviews.filter(r => r.userId === userId)
  }

  // Agreement functions - Mock implementation using localStorage
  const getAgreements = async (userAddress) => {
    try {
      if (!userAddress) {
        return []
      }
      
      // Try backend first, fallback to localStorage
      try {
        const response = await axios.get(`${API_BASE_URL}/agreements/user/${userAddress}`)
        return response.data || []
      } catch (error) {
        // Fallback to localStorage simulation
        const stored = localStorage.getItem('staysafe_agreements')
        if (stored) {
          const allAgreements = JSON.parse(stored)
          // Filter agreements where user is student or landlord
          return allAgreements.filter(ag => 
            ag.student?.toLowerCase() === userAddress.toLowerCase() ||
            ag.landlord?.toLowerCase() === userAddress.toLowerCase()
          )
        }
        return []
      }
    } catch (error) {
      console.error('Error fetching agreements:', error)
      return []
    }
  }

  const createAgreement = async (agreementData) => {
    try {
      if (!agreementData.student || !agreementData.landlord) {
        throw new Error('Student and landlord addresses are required')
      }
      
      // Try backend first, fallback to localStorage
      try {
        const response = await axios.post(`${API_BASE_URL}/agreements`, {
          ...agreementData,
          userAddress: agreementData.student
        })
        return response.data
      } catch (error) {
        // Fallback to localStorage simulation
        const stored = localStorage.getItem('staysafe_agreements')
        const allAgreements = stored ? JSON.parse(stored) : []
        
        const newAgreement = {
          id: Date.now(),
          student: agreementData.student,
          landlord: agreementData.landlord,
          monthlyRent: parseFloat(agreementData.monthlyRent),
          deposit: parseFloat(agreementData.deposit || 0),
          depositPaid: false,
          startDate: Math.floor(new Date(agreementData.startDate).getTime() / 1000),
          endDate: Math.floor(new Date(agreementData.startDate).getTime() / 1000) + (parseInt(agreementData.duration) * 30 * 24 * 60 * 60),
          duration: parseInt(agreementData.duration),
          propertyAddress: agreementData.propertyAddress,
          terms: agreementData.terms || '',
          status: 'Pending',
          createdAt: Math.floor(Date.now() / 1000),
          lastPaymentDate: 0,
          blockchainHash: `0x${Math.random().toString(16).substr(2, 64)}`
        }
        
        allAgreements.push(newAgreement)
        localStorage.setItem('staysafe_agreements', JSON.stringify(allAgreements))
        
        return newAgreement
      }
    } catch (error) {
      console.error('Error creating agreement:', error)
      throw error
    }
  }

  const payDeposit = async (agreementId) => {
    try {
      const stored = localStorage.getItem('staysafe_agreements')
      if (!stored) throw new Error('No agreements found')
      
      const allAgreements = JSON.parse(stored)
      const agreement = allAgreements.find(a => a.id === parseInt(agreementId))
      
      if (!agreement) throw new Error('Agreement not found')
      
      agreement.depositPaid = true
      agreement.status = 'Pending' // Still pending until landlord activates
      
      localStorage.setItem('staysafe_agreements', JSON.stringify(allAgreements))
      return agreement
    } catch (error) {
      console.error('Error paying deposit:', error)
      throw error
    }
  }

  const payRent = async (agreementId) => {
    try {
      const stored = localStorage.getItem('staysafe_agreements')
      if (!stored) throw new Error('No agreements found')
      
      const allAgreements = JSON.parse(stored)
      const agreement = allAgreements.find(a => a.id === parseInt(agreementId))
      
      if (!agreement) throw new Error('Agreement not found')
      
      agreement.lastPaymentDate = Math.floor(Date.now() / 1000)
      
      localStorage.setItem('staysafe_agreements', JSON.stringify(allAgreements))
      return agreement
    } catch (error) {
      console.error('Error paying rent:', error)
      throw error
    }
  }

  const activateAgreement = async (agreementId) => {
    try {
      const stored = localStorage.getItem('staysafe_agreements')
      if (!stored) throw new Error('No agreements found')
      
      const allAgreements = JSON.parse(stored)
      const agreement = allAgreements.find(a => a.id === parseInt(agreementId))
      
      if (!agreement) throw new Error('Agreement not found')
      
      agreement.status = 'Active'
      
      localStorage.setItem('staysafe_agreements', JSON.stringify(allAgreements))
      return agreement
    } catch (error) {
      console.error('Error activating agreement:', error)
      throw error
    }
  }

  const cancelAgreement = async (agreementId) => {
    try {
      const stored = localStorage.getItem('staysafe_agreements')
      if (!stored) throw new Error('No agreements found')
      
      const allAgreements = JSON.parse(stored)
      const agreement = allAgreements.find(a => a.id === parseInt(agreementId))
      
      if (!agreement) throw new Error('Agreement not found')
      
      agreement.status = 'Cancelled'
      
      localStorage.setItem('staysafe_agreements', JSON.stringify(allAgreements))
      return agreement
    } catch (error) {
      console.error('Error cancelling agreement:', error)
      throw error
    }
  }

  const completeAgreement = async (agreementId) => {
    try {
      const stored = localStorage.getItem('staysafe_agreements')
      if (!stored) throw new Error('No agreements found')
      
      const allAgreements = JSON.parse(stored)
      const agreement = allAgreements.find(a => a.id === parseInt(agreementId))
      
      if (!agreement) throw new Error('Agreement not found')
      
      agreement.status = 'Completed'
      
      localStorage.setItem('staysafe_agreements', JSON.stringify(allAgreements))
      return agreement
    } catch (error) {
      console.error('Error completing agreement:', error)
      throw error
    }
  }

  const getAgreement = async (agreementId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/agreements/${agreementId}`)
      return response.data
    } catch (error) {
      console.error('Error fetching agreement:', error)
      throw error
    }
  }

  const getPayments = async (agreementId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/agreements/${agreementId}/payments`)
      return response.data
    } catch (error) {
      console.error('Error fetching payments:', error)
      throw error
    }
  }

  return (
    <BlockchainContext.Provider value={{ 
      addReviewToBlockchain, 
      getReviewsFromBlockchain,
      getAgreements,
      createAgreement,
      payDeposit,
      payRent,
      activateAgreement,
      cancelAgreement,
      completeAgreement,
      getAgreement,
      getPayments
    }}>
      {children}
    </BlockchainContext.Provider>
  )
}

export const useBlockchain = () => useContext(BlockchainContext)

