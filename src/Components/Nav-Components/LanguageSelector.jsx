import React, { useState } from 'react'

function LanguageSelector( { dropdown , setDropdown, id} ) {
    const [ flagImg, setFlagImg ] = useState("np");

    const languageList = [
        {id : 1, country_code : "np", language : "Nepali"},
        {id : 2, country_code : "us", language : "English"},
    ];

    const handleToggle = ( item ) => {
        setFlagImg(item);
        setDropdown(null);
    }
  return (
    <div className="relative">
      <button onClick={() => setDropdown(prev => prev === id ? null : id)} className="h-11 w-11 flex items-center justify-center cursor-pointer border-2 rounded-sm bg-[var(--bg-main)] border-[var(--border-color)]">
        <img src={`https://flagcdn.com/${flagImg}.svg`} alt="Flag" className='h-8 w-6 object-contain' />
      </button>
      {dropdown === id && (
        <div className="absolute top-full mt-1 right-0 h-fit w-30">
            <ul>
                { languageList.map(item => (
                    <li key={item.id} className="flex gap-3 items-center justify-start border-b-2 px-4 py-4 transition-colors duration-150 ease-out cursor-pointer bg-[var(--bg-menu)] text-[var(--text-primary)] hover:bg-[var(--hover-bg)] border-[var(--border-color)]" onClick={() => handleToggle(item.country_code)}>
                        <img src={`https://flagcdn.com/${item.country_code}.svg`} alt="Flag" className='h-8 w-8 object-contain' />
                        <span>{item.language}</span>
                    </li>
                ))}
            </ul>
        </div>
      )}
    </div>
  )
}

export default LanguageSelector
