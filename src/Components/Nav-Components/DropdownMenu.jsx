import React, { useContext, useState } from "react";
import CalendarImg from "../../../public/Icons/calendar.png";
import DataContext from "../DataContext";

function DropdownMenu( { dropdown , setDropdown, id, darkMode } ) {
  const [item, setItem] = useState("2021-2022");
  const { content, dispatch } = useContext(DataContext);

  const handleDropdown = (text) => {
    setItem(text);
    dispatch({ type:"SET_YEARLY_DATA", payload:text});
    dispatch({ type: "SET_ATTENDANCE"});
    setDropdown(false);
  };

  return (
    <div className="relative w-fit">
      <button
        onClick={() => setDropdown((prev) => prev === id ? null : id)}
        className="h-11 w-full flex items-center justify-center  cursor-pointer border-2 gap-2 rounded-md px-4 bg-[var(--btn-bg)] overflow-hidden text-[var(--btn-text)] hover:bg-[var(--btn-hover)] border-[var(--border-color)]"
      >
        <img
          src={CalendarImg}
          alt="Calendar Image"
          className={`h-5 w-5 object-contain ${darkMode ? "invert" : "invert-0"}`}
        />{" "}
        <span>{item}</span>
      </button>
      {dropdown === id && (
        <div className="absolute top-full right-0 mt-1 flex items-center justify-center w-fit h-fit shadow-sm bg-[var(--bg-menu)]">
          <ul>
            {content?.map((item, index) => (
              <li
                key={index}
                onClick={() => handleDropdown(item.academicYear)}
                className="cursor-pointer px-4 py-3 hover:bg-[var(--hover-bg)] text-[var(--text-primary)]"
              >
                {item.academicYear}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default DropdownMenu;
