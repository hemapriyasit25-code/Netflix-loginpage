import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Login from '../Components/Login.jsx'
import Adminpage from '../Pages/Adminpage.jsx'
import Userpage from '../Pages/Userpage.jsx'
function Routing() {
  return (
    <div>
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/admin" element = {<Adminpage />} />
            <Route path="/user" element = {<Userpage />} />
        </Routes>
    </div>
  )
}

export default Routing