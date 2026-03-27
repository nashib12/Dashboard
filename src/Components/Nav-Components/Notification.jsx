import React from 'react'
import NotificationImg from '../../../public/Icons/notification.png'
import Img1 from '../../../public/Images/Profile/client2.jpg'
import Img2 from '../../../public/Images/Profile/client4.jpg'
import Img3 from '../../../public/Images/Profile/client5.jpg'
import Img4 from '../../../public/Images/Profile/client7.jpg'

function Notification( { dropdown , setDropdown, id, darkMode } ) {
  return (
    <div className='relative'>
      <button onClick={() => setDropdown(prev => prev === id ? null : id)} className="h-11 w-11 flex items-center justify-center cursor-pointer border-2 bg-[var(--bg-main)] border-[var(--border-color)] rounded-sm">
            <img src={NotificationImg} alt="Notification" className={`h-7 w-7 object-contain ${darkMode ? "invert" : "invert-0"}`} />
      </button>
      {dropdown === id && (
        <div className="absolute top-full mt-1 right-0  h-80 w-100 py-2 flex flex-col bg-[var(--bg-menu)] text-[var(--text-primary)]">
            <div className='px-4 py-2 border-b-2 border-[var(--border-color)] flex justify-between items-center'>
                <p className='text-xl tracking-wider font-semibold'>Notifications (2)</p>
                <button className='cursor-pointer tracking-wide border-2 h-9 px-4 bg-[var(--btn-bg)] text-[var(--btn-text)] border-[var(--border-color)] hover:bg-[var(--btn-hover)] '>Mark All as Read</button>
            </div>
            <ul data-lenis-prevent className='overflow-y-scroll mb-3'>
                <li className='border-b-2 border-[var(--border-color)] hover:bg-[var(--hover-bg)] py-4 px-4 flex items-center gap-3'>
                    <img src={Img1} alt="Profile Picture" className='h-13 w-13 object-cover rounded-full' />
                    <div className='flex flex-col'>
                        <p className='mb-1'>Notification Message 1</p>
                        <span>Just Now</span>
                    </div>
                </li>
                <li className='border-b-2 border-[var(--border-color)] hover:bg-[var(--hover-bg)] py-4 px-4 flex items-center gap-3'>
                    <img src={Img2} alt="Profile Picture" className='h-13 w-13 object-cover rounded-full' />
                    <div className='flex flex-col'>
                        <p className='mb-1'>Notification Message 1</p>
                        <span>Just Now</span>
                    </div>
                </li>
                <li className='border-b-2 border-[var(--border-color)] hover:bg-[var(--hover-bg)] py-4 px-4 flex items-center gap-3'>
                    <img src={Img3} alt="Profile Picture" className='h-13 w-13 object-cover rounded-full' />
                    <div className='flex flex-col'>
                        <p className='mb-1'>Notification Message 1</p>
                        <span>Just Now</span>
                    </div>
                </li>
                <li className='border-b-2 border-[var(--border-color)] hover:bg-[var(--hover-bg)] py-4 px-4 flex items-center gap-3'>
                    <img src={Img4} alt="Profile Picture" className='h-13 w-13 object-cover rounded-full' />
                    <div className='flex flex-col'>
                        <p className='mb-1'>Notification Message 1</p>
                        <span>Just Now</span>
                    </div>
                </li>
            </ul>
            <div className='grid grid-cols-2 px-4 py-2 gap-4'>
                <button className='w-full h-11 cursor-pointer border-2 border-[var(--border-color)] bg-[var(--btn-bg)] text-[var(--btn-text)] hover:bg-[var(--btn-hover)] tracking-wide text-lg'>
                    Cancel
                </button>
                <button className='w-full h-11 cursor-pointer shadow-sm border-2 border-[var(--border-color)] bg-[var(--btn-bg)] text-[var(--btn-text)] hover:bg-[var(--btn-hover)] tracking-wide text-lg'>
                    View All
                </button>
            </div>
        </div>
      )}
    </div>
  )
}

export default Notification
