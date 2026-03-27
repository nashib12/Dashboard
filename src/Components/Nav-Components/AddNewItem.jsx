import React from 'react'
import PlusImg from '../../../public/Icons/add.png'
import InvoiceImg from '../../../public/Icons/bill.png'
import StudentImg from '../../../public/Icons/graduation.png'
import StaffImg from '../../../public/Icons/staffs.png'
import TeacherImg from '../../../public/Icons/plus.png'
import { Link } from 'react-router-dom'

function AddNewItem( { dropdown , setDropdown, id, darkMode }) {
 
  return (
    <div className='relative'>
      <button onClick={() => setDropdown(prev => prev === id ? null : id)} className="h-11 w-11 flex items-center justify-center border-2 rounded-sm cursor-pointer bg-[var(--btn-bg)] hover:bg-[var(--btn-hover)] border-[var(--border-color)]" >
        <img src={PlusImg} alt="Plus Image" className="h-5 w-5 object-contain invert" />
      </button>
      { dropdown === id && (
        <div className="absolute top-full right-0 mt-1 h-fit w-80 flex flex-col gap-2 py-2 bg-[var(--bg-menu)] text-[var(--text-primary)]">
            <div className='py-2 border-b-2 px-4 border-[var(--border-color)]'>
                <h2 className='text-lg tracking-wide'>Add New Items</h2>
            </div>
            <div className='py-2 px-4 grid grid-cols-2 gap-4'>
                <button className="h-20 rounded-md w-full cursor-pointer flex flex-col items-center justify-center gap-2 bg-[var(--status-success)] hover:bg-[var(--hover-bg)]">
                    <img src={StudentImg} alt="Student Image" className={`h-7 w-7 object-contain ${darkMode ? "invert" : "invert-0"}`} />
                    <span>Add Student</span>
                </button>
               <Link to={'/add-todo-item'}>
                <button onClick={() => setDropdown(false)} className="bg-[var(--status-warning)] hover:bg-[var(--hover-bg)] h-20 rounded-md w-full cursor-pointer flex flex-col items-center justify-center gap-2 ">
                    <img src={TeacherImg} alt="Teacher Image" className={`h-7 w-7 object-contain ${darkMode ? "invert" : "invert-0"}`} />
                    <span>Add To-Do Item</span>
                </button>
               </Link>
                <button className="bg-[var(--status-warning)] hover:bg-[var(--hover-bg)] h-20 rounded-md w-full cursor-pointer flex flex-col items-center justify-center gap-2 ">
                    <img src={StaffImg} alt="Staff Image" className={`h-7 w-7 object-contain ${darkMode ? "invert" : "invert-0"}`} />
                    <span>Add Teacher</span>
                </button>
                <button className="bg-[var(--status-success)] hover:bg-[var(--hover-bg)] h-20 rounded-md w-full cursor-pointer flex flex-col items-center justify-center gap-2 ">
                    <img src={InvoiceImg} alt="Invoice Image" className={`h-7 w-7 object-contain ${darkMode ? "invert" : "invert-0"}`} />
                    <span>Add Invoice</span>
                </button>
            </div>
        </div>
      )}
    </div>
  )
}

export default AddNewItem
