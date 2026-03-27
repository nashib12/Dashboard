import React, { useState } from "react";
import LogoImage from "../../../public/Images/Brand Image/logo.png";
import ViewIcon from '../../../public/Icons/view.png';
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

function LoginForm() {
    const [ showPassword, setShowPassword ] = useState("password");
    const [ activeLang, setActiveLang ] = useState("en");
    const { register, handleSubmit, formState: {errors} } = useForm();

    const handlePasswordToggle = (event) => {
        event.preventDefault();
        setShowPassword(prev => prev === "password" ? "text" : "password");
    }

    const handleLanguageToggle = (text) => {
        if ( text === "en") return setActiveLang(prev => prev === "en" ? "np" : "en");
        if ( text === "np") return setActiveLang(prev => prev === "np" ? "en" : "np");
    }

    const onSubmit = (data) => window.alert(`Username: ${data.username} and Password: ${data.password}`);

  return (
    <div className="relative rounded-r-md">
      <div className="absolute top-4 right-4 border rounded-full overflow-hidden h-8 w-26 flex">
        <button onClick={() => handleLanguageToggle("en")} className={`h-full w-1/2 cursor-pointer rounded-l-full p-2 flex items-center justify-center ${activeLang === "en" ? "bg-blue-600 text-white" : "text-black bg-white"}`}>
          EN
        </button>
        <button onClick={() => handleLanguageToggle("np")} className={`h-full w-1/2 cursor-pointer rounded-r-full p-2 flex items-center justify-center ${activeLang === "np" ? "bg-blue-600 text-white" : "text-black bg-white"}`}>
          NP
        </button>
      </div>
      <div className="flex flex-col w-120 py-6 px-6 md:py-12 ">
        <div className="flex justify-center mb-8">
          <img
            src={LogoImage}
            alt="Brand Logo"
            className="h-32 w-fit object-contain"
          />
        </div>
        <h2 className="text-sky-600 text-2xl tracking-wide mb-1">Login</h2>
        <p className="tracking-wide mb-6">Sign in to your account.</p>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label htmlFor="username" className=" text-lg tracking-wide">
            Username
          </label>
          <input
            type="text"
            id="username"
            {...register("username", {
              required : "Username shouldn't be empty.",
              minLength : {
                value : 6,
                message : "Username must be 6 characters at minimum."
              }
            })}
            className="mt-1 px-4 py-2 border bg-white mb-6 rounded-sm w-full outline-none text-lg tracking-wide"
            placeholder="Enter Username"
          />
          {errors.username && <p className="text-red-700">{errors.username.message}</p>}
          <label htmlFor="password" className=" text-lg tracking-wide">
            Password
          </label>
          <div className="rounded-sm border overflow-hidden mt-1 mb-3 grid grid-cols-[1fr_auto] gap-2 w-full px-4">
            <input
              type={showPassword}
              id="password"
              {...register("password", {
                required : "Password shouldn't be empty.",
                minLength : {
                  value : 8,
                  message : "Password must be at least 8 character long"
                }
              })}
              className=" py-2 bg-white outline-none text-lg tracking-wide"
              placeholder="Enter Password"
            />
            <button onClick={handlePasswordToggle} className="cursor-pointer flex items-center justify-center">
              <img
                src={ViewIcon}
                alt="View Icon"
                className="h-6 w-6 object-contain"
                />
            </button>{" "}
          </div>
                {errors.password && <p className="text-red-700">{errors.password.message}</p>}
          <div className="flex justify-end mb-6">
            <span>Forgot <Link to={'/user-authentication/reset-username'}  className="text-blue-800 cursor-pointer">username</Link> or <Link to={'/user-authentication/reset-password'}  className="text-blue-800 cursor-pointer">password</Link> ?</span>
          </div>
          <button type="submit" className="w-full h-11 rounded-sm bg-blue-700 hover:bg-blue-600 text-white text-lg tracking-wide uppercase mb-3">
                Login
          </button>
          <p className="text-center tracking-wide text-lg mb-8">Don't have an account ? <Link to={'/user-authentication/registration'} className="underline text-blue-800 cursor-pointer">Create One</Link></p>
          <p className="text-center">Copyright @ Admin Dashboard: 2025 - {new Date().getFullYear()}</p>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
