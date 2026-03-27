import React from 'react'
import ArrowRightImg from '../../../public/Icons/next.png';
import EventImg from '../../../public/Icons/megaphone.png';
import MembershipImg from '../../../public/Icons/badge.png';
import FinanceImg from '../../../public/Icons/dollar.png';
import AttendanceImg from '../../../public/Icons/checked.png';

function QuickLinksSection() {
  return (
    <section id="auick-links" className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 md:h-28 mb-3 md:mb-6'>
        {/* Button 1 */}
        <div className="border border-[var(--border-color)] bg-[var(--bg-main)] rounded-lg shadow-sm h-22 md:h-full w-full p-3">
            <button className=" bg-red-200 rounded-md cursor-pointer h-full w-full px-4 flex items-center justify-between">
                <div className="flex gap-3 items-center">
                  <div className="bg-red-500 w-12 h-12 rounded-md flex items-center justify-center" >
                    <img src={AttendanceImg} alt="Icon" className="h-8 w-8 object-contain invert" />
                  </div>
                  <p className="tracking-wide text-gray-600">View Attendance</p>
                </div>
                <img src={ArrowRightImg} alt="Icon" className="rounded-full h-7 w-7 object-contain " />
            </button>
        </div>
        {/* Button 2 */}
        <div className="border border-[var(--border-color)] bg-[var(--bg-main)] rounded-lg shadow-sm h-22 md:h-full w-full p-3">
            <button className=" bg-green-200 rounded-md cursor-pointer h-full w-full px-4 flex items-center justify-between">
                <div className="flex gap-3 items-center">
                  <div className="bg-green-500 w-12 h-12 rounded-md flex items-center justify-center" >
                    <img src={EventImg} alt="Icon" className="h-8 w-8 object-contain invert" />
                  </div>
                  <p className="tracking-wide text-gray-600">New Events</p>
                </div>
                <img src={ArrowRightImg} alt="Icon" className="rounded-full h-7 w-7 object-contain" />
            </button>
        </div>
        {/* Button 3 */}
        <div className="border border-[var(--border-color)] bg-[var(--bg-main)] rounded-lg shadow-sm h-22 md:h-full w-full p-3">
            <button className=" bg-blue-200 rounded-md cursor-pointer h-full w-full px-4 flex items-center justify-between">
                <div className="flex gap-3 items-center">
                  <div className="bg-blue-500 w-12 h-12 rounded-md flex items-center justify-center" >
                    <img src={MembershipImg} alt="Icon" className="h-8 w-8 object-contain invert" />
                  </div>
                  <p className="tracking-wide text-gray-600">Membership Plans</p>
                </div>
                <img src={ArrowRightImg} alt="Icon" className="rounded-full h-7 w-7 object-contain" />
            </button>
        </div>
        {/* Button 4 */}
        <div className="border border-[var(--border-color)] bg-[var(--bg-main)] rounded-lg shadow-sm h-22 md:h-full w-full p-3">
            <button className=" bg-yellow-200 rounded-md cursor-pointer h-full w-full px-4 flex items-center justify-between">
                <div className="flex gap-3 items-center">
                  <div className="bg-yellow-500 w-12 h-12 rounded-md flex items-center justify-center" >
                    <img src={FinanceImg} alt="Icon" className="h-8 w-8 object-contain invert" />
                  </div>
                  <p className="tracking-wide text-gray-600">Finance and Account</p>
                </div>
                <img src={ArrowRightImg} alt="Icon" className="rounded-full h-7 w-7 object-contain" />
            </button>
        </div>
    </section>
  )
}

export default QuickLinksSection