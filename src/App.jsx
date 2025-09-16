import { useState } from 'react'
import { ProfileProvider } from './contexts/ProfileContext'
import Profile from './components/Profile'
import InputComponent from './components/InputComponent'
import Footer from './components/Footer'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ProfileProvider>
      <InputComponent />
      <Profile />
      <Footer />
      </ProfileProvider>
     
    </>
  )
}

export default App
