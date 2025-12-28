import React from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import ProtectedComponent from './components/ProtectedComponent'

function App() {
  return (
    <>
      <Routes>
        <Route index element={<Home />} />
        {/* <Route path='about' element={<ProtectedComponent><About /></ProtectedComponent>} /> */}

        {/* //this is protected route */}
        <Route path='about' element ={<ProtectedComponent/>}>
          <Route index element={<About/>} />
        </Route>



      </Routes>

    </>
  )
}

export default App