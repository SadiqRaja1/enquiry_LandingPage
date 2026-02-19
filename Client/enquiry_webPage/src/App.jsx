import React, {useState} from 'react'
import {Route, Routes} from "react-router-dom";
import Form from "./components/form";
import View from "./components/View";
import Edit from "./components/Edit";
import Login from "./components/login";
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {

  return (
      <div className='bg-[#181818] min-h-screen'>
        <Routes>
          <Route path='/' element={<Form />} />
          
            <Route path="/view" element={
              <ProtectedRoute>
                <View /> 
               </ProtectedRoute>
            } />
            <Route path='/preview/:id' element={
              <ProtectedRoute>
                <Edit />
              </ProtectedRoute>
              } />
         
            <Route path='/login' element={ <Login />} />  
        </Routes>
      </div>

  )
}

export default App