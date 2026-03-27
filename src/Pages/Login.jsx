import React from 'react'
import BannerImg from '../../public/Images/Brand Image/banner.png'
import { Outlet } from 'react-router-dom'
function Login() {
  return (
    <section id="login-page" className='bg-[url(/Images/Pattern/login-pattern.webp)] bg-cover bg-no-repeat bg-center h-screen flex flex-col justify-center'>
        <div className='h-180 max-w-5xl mx-auto bg-white rounded-xl shadow-md grid grid-cols-1 md:grid-cols-[auto_1fr] overflow-hidden'>
            <img src={BannerImg} alt="Banner Image" className='h-full w-fit object-cover rounded-l-md' />
           <Outlet />
        </div>  
    </section>
  )
}

export default Login