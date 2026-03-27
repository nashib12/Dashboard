import React, { useState } from "react";
import SearchImg from "../../public/Icons/search-database.png";
import DropdownMenu from "./Nav-Components/DropdownMenu";
import LanguageSelector from "./Nav-Components/LanguageSelector";
import AddNewItem from "./Nav-Components/AddNewItem";
import MoonImg from "../../public/Icons/moon.png";
import SunImg from "../../public/Icons/sun.png";
import Notification from "./Nav-Components/Notification";
import ProfileDropdown from "./Nav-Components/ProfileDropdown";
import MenuImg from "../../public/Icons/more.png";
import SideMenuImg from "../../public/Icons/dots.png";
import LogoImg from "../../public/Images/logo.svg";
import LogoWhiteImg from "../../public/Images/logo-white.png";
import UserImg from "../../public/Icons/user.png";
import SettingImg from "../../public/Icons/setting-lines.png";
import LogOutImg from "../../public/Icons/log-out.png";
import { Link } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {
  const [dropdown, setDropdown] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);

  const handleToggle = () => {
    setDarkMode((prev) => !prev);
    setDropdown(null);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 z-99 w-full h-20 bg-[var(--bg-main)] border-b-2 border-[var(--border-color)]"
      > 
    <div className="max-w-7xl mx-auto flex items-center justify-between h-full px-6 md:px-0">
        <img src={darkMode ? LogoWhiteImg : LogoImg} alt="Brand Logo" className="hidden md:block h-12 w-fit object-contain"  />
        <div
          className="hidden md:flex border-2 border-[var(--border-color)] bg-[var(--input-bg)]  shadow-sm w-50 md:w-72 h-11 rounded-sm"
        >
          <input
            type="text"
            className="outline-none px-3 py-2 text-lg tracking-wide w-4/5 h-full text-[var(--input-text)] "
            placeholder="Search..."
          />
          <button className="w-1/5 px-2 h-full flex items-center justify-center cursor-pointer transition-transform duration-300 ease-out active:translate-y-0.5">
            <img
              src={SearchImg}
              alt="Search Button"
              className={`h-7 w-7 object-contain ${darkMode ? "invert" : "inver0"}`}
            />
          </button>
        </div>
        <div className="hidden md:flex gap-6">
          <DropdownMenu
            dropdown={dropdown}
            setDropdown={setDropdown}
            id="academic"
            darkMode={darkMode}
          />
          <LanguageSelector
            dropdown={dropdown}
            setDropdown={setDropdown}
            id="language"
            darkMode={darkMode}
          />
          <AddNewItem
            dropdown={dropdown}
            setDropdown={setDropdown}
            id="addItem"
            darkMode={darkMode}
          />
          <button
            className="h-11 w-11 border-2 cursor-pointer rounded-sm bg-[var(--bg-main)] border-[var(--border-color)] flex items-center justify-center"
            onClick={handleToggle}
          >
            <img
              src={darkMode ? SunImg : MoonImg}
              alt="Color Mode"
              className={`h-7 w-7 object-contain ${darkMode ? "invert" : "invert-0"}`}
            />
          </button>
          <Notification
            dropdown={dropdown}
            setDropdown={setDropdown}
            id="notification"
            darkMode={darkMode}
          />
          <ProfileDropdown
            dropdown={dropdown}
            setDropdown={setDropdown}
            id="profile"
            darkMode={darkMode}
          />
        </div>
        <button
          onClick={() => setIsMobileOpen(true)}
          className="flex md:hidden items-center justify-center"
        >
          <img src={MenuImg} alt="Menu Icon" className="h-8 w-6 object-cover" />
        </button>
        <img
          src={darkMode ? LogoWhiteImg : LogoImg}
          alt="Brand Logo"
          className="md:hidden h-11 w-fit object-contain"
        />
        <div className="relative md:hidden">
          <button
            onClick={() => setProfileDropdown((prev) => !prev)}
            className="flex items-center justfiy-center"
          >
            <img
              src={SideMenuImg}
              alt="Three dots"
              className="h-8 w-5 object-cover"
            />
          </button>
          {profileDropdown && (
            <ul className="absolute top-full mt-1 right-0 bg-gray-200 shadow-sm w-38">
              <li className="flex items-center gap-4 cursor-pointer hover:bg-gray-200 w-full px-4 py-4">
                <img
                  src={UserImg}
                  alt="User Icon"
                  className="h-5 w-5 object-contain"
                />
                <span className="text-md tracking-wide">My Profile</span>
              </li>
              <li className="flex items-center gap-4 cursor-pointer hover:bg-gray-200 w-full px-4 py-4">
                <img
                  src={SettingImg}
                  alt="Setting Icon"
                  className="h-5 w-5 object-contain"
                />
                <span className="text-md tracking-wide">Settings</span>
              </li>
              <Link to={"/user-authentication/log-in"}>
                <li className="flex items-center gap-4 cursor-pointer hover:bg-gray-200 w-full px-4 py-4">
                  <img
                    src={LogOutImg}
                    alt="Log-out Icon"
                    className="h-5 w-5 object-contain"
                  />
                  <span className="text-md tracking-wide">Log Out</span>
                </li>
              </Link>
            </ul>
          )}
        </div>
    </div>
      </nav>

      {isMobileOpen && (
        <aside
          className=" fixed top-0 left-0 h-full w-full bg-black/60 z-99"
          onClick={() => setIsMobileOpen(false)}
        >
          <div className="fixed top-0 right-0 bg-white z-199 h-full w-60"></div>
        </aside>
      )}
    </>
  );
}

export default Navbar;
