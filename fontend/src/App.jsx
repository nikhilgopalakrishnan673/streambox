import React from 'react'
import { Route, Routes } from 'react-router';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import OnboardingPage from './pages/OnboardingPage.jsx';
import CallPage from './pages/CallPage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import NotificationPage from './pages/NotificationPage.jsx';
import toast ,{Toaster} from 'react-hot-toast'
import {useEffect,useState} from 'react'
import {useQuery} from '@tanstack/react-query'
import{ axiosInstance} from './lib/axios.js' 
 const App = () => {

  const { data, isLoading, error } = useQuery({
    queryKey: ["todos"],
    queryFn: async ()=>{

      const res = await axiosInstance.get("https://jsonplaceholder.typicode.com/posts")
      return res.data
    }});
    console.log({ data })
    console.log({ isLoading })
    console.log({ error })

  return (
    <div className=" h-screen" data-theme="dark">

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/call" element={<CallPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/notification" element={<NotificationPage />} />
      </Routes>
      <Toaster />
      
    </div>
  )
}
export default App;