import React from 'react'
import NavbarComponent from '../UI/Navbar'
import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Loading from "../UI/Loading"
import Footer from '../UI/Footer'

const MainLayout = () => {
  return (
    <>
    

    <div className='d-flex flex-column min-vh-100'>


<NavbarComponent/>

<main >
    <Suspense fallback={<Loading/>}>
        <Outlet/>
    </Suspense>
</main>

<Footer/>

    </div>
    
    </>
  )
}

export default MainLayout