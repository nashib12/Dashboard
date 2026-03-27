import React, { useContext } from 'react'
import DataContext from '../DataContext'
import StudentImg from '../../../public/Images/student.svg';
import StaffImg from '../../../public/Images/staff.svg';
import TeacherImg from '../../../public/Images/teacher.svg';
import SubjectImg from '../../../public/Images/subject.svg';

function CardSection() {
    const { yearlyData } = useContext(DataContext);
    const content = yearlyData.overview;

  return (
    <section id="card-section" className='max-w-7xl mx-auto grid gird-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-3 md:mb-6'>
        <div className='shadow-md border-2 border-[var(--border-color)] bg-[var(--bg-section)] rounded-lg text-[var(--text-secondary)] cursor-pointer flex flex-col px-4 w-full h-36 md:h-46'>
            <div className='border-b-2 border-[var(--border-color)] py-2 md:py-4 relative flex items-center gap-4'>
                <img src={StudentImg} alt="Student Imgae" className='h-16 w-16 md:h-24 md:w-24' />
                <div>
                    <h3 className='text-2xl md:text-3xl mb-1'>{content?.students.total}</h3>
                    <p className='text-lg tracking-wide'>Total Students</p>
                </div>
                <div className='absolute text-sm top-4 right-0 bg-red-400 h-7 w-fit px-2  flex items-center justify-center rounded-sm text-black'>{(content?.students.inactive/content?.students.total * 100).toFixed(2)}%</div>
            </div>
            <div className='py-4 flex items-center justify-between'>
                <p>Active: <strong>{content?.students.active}</strong></p>
                <p>Inactive: <strong>{content?.students.inactive}</strong></p>
            </div>
        </div>
        <div className='shadow-md border-2 border-[var(--border-color)] bg-[var(--bg-section)] rounded-lg text-[var(--text-secondary)] cursor-pointer flex flex-col px-4 w-full h-36 md:h-46'>
            <div className='border-b-2 border-[var(--border-color)] py-2 md:py-4 relative flex items-center gap-4'>
                <img src={TeacherImg} alt="Teacher Image" className='h-16 w-16 md:h-24 md:w-24' />
                <div>
                    <h3 className='text-2xl md:text-3xl mb-1'>{content?.teachers.total}</h3>
                    <p className='text-lg tracking-wide'>Total Teachers</p>
                </div>
                <div className='absolute text-sm top-4 right-0 bg-blue-400 h-8 w-fit px-2 flex items-center justify-center rounded-sm text-black'>{(content?.teachers.inactive/content?.teachers.total * 100).toFixed(2)}%</div>
            </div>
            <div className='py-4 flex items-center justify-between'>
                <p>Active: <strong>{content?.teachers.active}</strong></p>
                <p>Inactive: <strong>{content?.teachers.inactive}</strong></p>
            </div>
        </div>
        <div className='shadow-md border-2 border-[var(--border-color)] bg-[var(--bg-section)] rounded-lg text-[var(--text-secondary)] cursor-pointer flex flex-col px-4 w-full h-36 md:h-46'>
            <div className='border-b-2 border-[var(--border-color)] py-2 md:py-4 relative flex items-center gap-4'>
                <img src={StaffImg} alt="Staff Image" className='h-16 w-16 md:h-24 md:w-24' />
                <div>
                    <h3 className='text-2xl md:text-3xl mb-1'>{content?.staff.total}</h3>
                    <p className='text-lg tracking-wide'>Total Staff</p>
                </div>
                <div className='absolute text-sm top-4 right-0 bg-yellow-400 h-7 w-fit px-2 flex items-center justify-center rounded-sm text-black'>{(content?.staff.inactive/content?.staff.total * 100).toFixed(2)}%</div>
            </div>
            <div className='py-2 md:py-4 flex items-center justify-between'>
                <p>Active: <strong>{content?.staff.active}</strong></p>
                <p>Inactive: <strong>{content?.staff.inactive}</strong></p>
            </div>
        </div>
        <div className='shadow-md border-2 border-[var(--border-color)] bg-[var(--bg-section)] rounded-lg text-[var(--text-secondary)] cursor-pointer flex flex-col px-4 w-full h-36 md:h-46'>
            <div className='border-b-2 border-[var(--border-color)] py-2 md:py-4 relative flex items-center gap-4'>
                <img src={SubjectImg} alt="Subject Image" className='h-16 w-16 md:h-24 md:w-24' />
                <div>
                    <h3 className='text-2xl md:text-3xl mb-1'>{content?.subjects.total}</h3>
                    <p className='text-lg tracking-wide'>Total Subjects</p>
                </div>
                <div className='absolute text-sm top-4 right-0 bg-green-400 h-7 w-fit px-2 flex items-center justify-center rounded-sm text-black'>{(content?.subjects.inactive/content?.subjects.total * 100).toFixed(2)}%</div>
            </div>
            <div className='py-4 flex items-center justify-between'>
                <p>Active: <strong>{content?.subjects.active}</strong></p>
                <p>Inactive: <strong>{content?.subjects.inactive}</strong></p>
            </div>
        </div>

    </section>
  )
}

export default CardSection
