import React from 'react'
import ProfileImg from '../../../public/Images/Profile/client2.jpg'
import UserImg from '../../../public/Icons/user.png'
import SettingImg from '../../../public/Icons/setting-lines.png'
import LogOutImg from '../../../public/Icons/log-out.png'
import { Link } from 'react-router-dom'

function ProfileDropdown( { dropdown , setDropdown, id, darkMode } ) {
  return (
    <div className='relative'>
      <img onClick={() => setDropdown(prev => prev === id ? null : id)} src={ProfileImg} alt="Profile Picture" className='h-12 w-12 object-cover rounded-md' />
      { dropdown === id && (
        <div className='absolute top-full mt-1 right-0 h-fit w-56 pt-4 shadow-md bg-[var(--bg-menu)] flex flex-col' >
            <div className='flex items-center gap-4 mb-3 px-4'>
                <div className='relative'>
                    <img src={ProfileImg} alt="Profile Picture" className='h-12 w-12 object-cover rounded-full' />
                    <div className='bg-green-700 rounded-full h-4 w-4 absolute bottom-0 -right-1 border-2 border-[var(--border-color)] shadow-md brightness-150' />
                </div>
                <div className='flex flex-col text-[var(--text-primary)]'>
                    <h2 className='text-lg tracking-wide'>Jhon Doe</h2>
                    <span className='text-lg tracking-wide'>Adminsitratior</span>
                </div>
            </div>
            <div className='flex items-center gap-4 cursor-pointer hover:bg-[var(--hover-bg)] text-[var(--text-primary)] w-full h-11 px-4 py-2'>
                <img src={UserImg} alt="User Icon" className={`h-5 w-5 object-contain ${darkMode ? "invert" : "invert-0"}`} />
                <span className='text-md tracking-wide'>My Profile</span>
            </div>
            <div className='flex items-center gap-4 cursor-pointer hover:bg-[var(--hover-bg)] text-[var(--text-primary)] w-full h-11 px-4 py-2'>
                <img src={SettingImg} alt="Setting Icon" className={`h-5 w-5 object-contain ${darkMode ? "invert" : "invert-0"}`} />
                <span className='text-md tracking-wide'>Settings</span>
            </div>
            <Link to={'/user-authentication/log-in'}>
            <div className='flex items-center gap-4 cursor-pointer hover:bg-[var(--hover-bg)] text-[var(--text-primary)] w-full h-11 px-4 py-2'>
                <img src={LogOutImg} alt="Log-out Icon" className={`h-5 w-5 object-contain ${darkMode ? "invert" : "invert-0"}`} />
                <span className='text-md tracking-wide'>Log Out</span>
            </div>
            </Link>
        </div>
      )}
    </div>
  )
}

export default ProfileDropdown
