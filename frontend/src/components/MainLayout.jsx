 import React from 'react'
import LeftSidebar from './LeftSidebar.jsx'
import { Outlet } from 'react-router-dom'
 
 function MainLayout() {
   return (
     <div> 
      <LeftSidebar/>
      <div>
            <Outlet/>
        </div>
     </div>
   )
 }
 
 export default MainLayout