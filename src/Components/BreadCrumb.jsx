import React from "react";
import { Link, useLocation } from "react-router-dom";
import AddImg from '../../public/Icons/plus.png'

function BreadCrumb({ data }) {
  const currLoaction = useLocation();
  return (
    <header className="max-w-7xl mx-auto  py-6 px-6 mb-3 md:mb-6 bg-[var(--bg-section)] border-b-2 border-[var(--border-color)] text-[var(--text-primary)]">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 ">
        <div>
          <h1 className="text-2xl md:text-3xl tracking-widest uppercase mb-1 font-semibold">
            Admin Dashboard
          </h1>
          <p className="tracking-wide md:text-lg">
            <Link to={'/'} className="hover:text-blue-500 cursor-pointer">Dashboard</Link> | <span className="font-semibold text-gray-500">{ data }</span>
          </p>
          <div className=""/>
        </div>
        <div className={`${currLoaction.pathname !== '/' ? "hidden" : "flex gap-4"}`}>
            <button className="flex items-center justify-center gap-2 h-10 md:h-12 w-44 md:w-48 cursor-pointer bg-[var(--btn-bg)] hover:bg-[var(--btn-hover)] text-[var(--btn-text)] text-sm md:text-md border-2 border-[var(--border-color)] rounded-md"> <img src={AddImg} alt="Add Image" className="h-4 w-4 object-contain invert" /> Add New Students</button>
            <button className="flex items-center justify-center h-10 md:h-12 w-28 md:w-32 cursor-pointer bg-[var(--btn-bg)] hover:bg-[var(--btn-hover)] text-[var(--btn-text)] text-sm md:text-md border-2 border-[var(--border-color)] rounded-md">Fee Details</button>
        </div>
      </div>
    </header>
  );
}

export default BreadCrumb;
