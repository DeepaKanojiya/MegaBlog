import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import './App.css'
import authService from "./appwrite/auth"
import { login, logout } from "./store/authSlice"
import { Footer, Header } from './component'
import { Outlet } from 'react-router-dom'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData))  // ✅ FIX: Removed unnecessary object wrapper
        } else {
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false))
  }, [dispatch])  // ✅ Best practice: include `dispatch` in dependency array

  if (loading) return null

  return (
    <div className='min-h-screen w-full  flex flex-col bg-gray-100'>
      <Header />
      <main className="flex-grow w-full ">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App
