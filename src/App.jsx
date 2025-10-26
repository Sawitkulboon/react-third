import React from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PageE from './page/PageE.jsx'
import PageG from './page/PageG.jsx'

export default function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/pagee' element={<PageE />} />
          <Route path='/pageg' element={<PageG />} />
        </Routes>
      </BrowserRouter >

    </>
  )
}
