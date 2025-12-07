import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './components/Login'
import RoleSelection from './components/RoleSelection'
import StudentRegistration from './components/StudentRegistration'
import LandlordRegistration from './components/LandlordRegistration'
import Dashboard from './components/Dashboard'
import Profile from './components/Profile'
import Chat from './components/Chat'
import Wallet from './components/Wallet'
import Settings from './components/Settings'
import { UserProvider } from './context/UserContext'
import { BlockchainProvider } from './context/BlockchainContext'
import { WalletProvider } from './context/WalletContext'

function App() {
  return (
    <UserProvider>
      <BlockchainProvider>
        <WalletProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/role-selection" element={<RoleSelection />} />
              <Route path="/register/student" element={<StudentRegistration />} />
              <Route path="/register/landlord" element={<LandlordRegistration />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile/:id" element={<Profile />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/chat/:userId" element={<Chat />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Router>
        </WalletProvider>
      </BlockchainProvider>
    </UserProvider>
  )
}

export default App

