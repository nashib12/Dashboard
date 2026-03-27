import React from "react";
import LogoImg from "../../../public/Images/Brand Image/logo.png";
import { useForm } from "react-hook-form";
import EyeImg from "../../../public/Icons/view.png";
import { Link } from "react-router-dom";

function RegistrationForm() {
  const {
    register,
    watch,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const password = watch("password", "");
  const onSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <section
      id="registartion-form"
      className="flex flex-col px-6 py-6 md:py-12 w-170 overflow-scroll"
      data-lenis-prevent
    >
      <div className="flex items-center justify-center mb-8">
        <img
          src={LogoImg}
          alt="Logo Image"
          className="h-32 w-fit object-contain"
        />
      </div>
      <h2 className="text-blue-700 text-2xl tracking-wide mb-3">Register</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="text-lg">
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex flex-col gap-1">
            <label htmlFor="fName">Full Name</label>
            <input
              type="text"
              id="fName"
              {...register("fName", {
                required: "Full Name is required.",
              })}
              className="outline-none border rounded-sm px-4 py-2"
              placeholder="Enter your Full Name"
            />
            {errors.fName && (
              <p className="text-red-600 tracking-wide">
                {errors.fName.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="userName">User Name</label>
            <input
              type="text"
              id="userName"
              {...register("userName", {
                required: "User Name is required.",
                minLength: {
                  value: 6,
                  message: "Username must be 6 characters long.",
                },
                pattern: {
                  value: /^[a-zA-Z\s]+$/,
                  message: "Username should contain only letters.",
                },
              })}
              className="outline-none border rounded-sm px-4 py-2 "
              placeholder="Enter your User Name"
            />
            {errors.userName && (
              <p className="text-red-600 tracking-wide">
                {errors.userName.message}
              </p>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex flex-col gap-1">
            <label htmlFor="mobileNo">Mobile No.</label>
            <input
              type="text"
              id="mobileNo"
              placeholder="+977"
              maxLength={10}
              {...register("mobileNo", {
                required: "Mobile Number is required.",
                pattern: {
                  value: /^\d+$/,
                  message: "Enter Numbers only",
                },
                minLength: {
                  value: 10,
                  message: "Mobile No. must be 10 digit.",
                },
                maxLength: {
                  value: 10,
                  message: "Mobile No. must be 10 digit.",
                },
              })}
              onInput={(e) => {
                e.target.value = e.target.value.replace(/\D/g, "");
              }}
              className="outline-none px-4 py-2 rounded-sm border"
            />
            {errors.mobileNo && (
              <p className="text-red-600 tracking-wide">
                {errors.mobileNo.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Enter a valid email"
              {...register("email", {
                required: "Email is required.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address.",
                },
              })}
              className="outline-none px-4 py-2 rounded-sm border"
            />
            {errors.email && (
              <p className="text-red-600 tracking-wide">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex flex-col gap-1">
            <label htmlFor="password">Password</label>
            <div className="grid grid-cols-[1fr_auto] overflow-hidden w-full rounded-sm relative items-center border">
              <input
                type="password"
                id="password"
                placeholder="Enter Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 9,
                    message: "Password must contain at least 9 character long.",
                  },
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{9,}$/,
                    message:
                      "Password must contain at least a uppercase, lowercase, digit and special characters.",
                  },
                })}
                className="px-4 py-2 outline-none"
              />
              <button className="h-full w-6 absolute top-0 right-4 cursor-pointer flex items-center justify-center">
                <img
                  src={EyeImg}
                  alt="Eye Icon"
                  className="h-6 w-6 object-contain"
                />
              </button>
            </div>
            {errors.password && (
              <p className="text-red-600 tracking-wide">
                {errors.password.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="cPassword">Confrim Password</label>
            <div className="grid grid-cols-[1fr_auto] overflow-hidden w-full rounded-sm relative items-center border">
              <input
                type="Password"
                id="cPassword"
                placeholder="Enter Confirm Password"
                {...register("cPassword", {
                  required: "Confirm Password is required",
                  minLength: {
                    value: 9,
                    message: "Password must contain at least 9 character long.",
                  },
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{9,}$/,
                    message:
                      "Password must contain at least a uppercase, lowercase, digit and special characters.",
                  },
                  validate: (value) => value === password || "Password do not match."
                })}
                className="px-4 py-2 outline-none"
              />
              <button className="h-full w-6 absolute top-0 right-4 cursor-pointer flex items-center justify-center">
                <img
                  src={EyeImg}
                  alt="Eye Icon"
                  className="h-6 w-6 object-contain"
                />
              </button>
            </div>
            {errors.cPassword && (
              <p className="text-red-600 tracking-wide">
                {errors.cPassword.message}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-1 justify-center mb-6">
            <div className="flex gap-2 items-center">
              <input type="checkbox" id="checkbox" className="w-4 h-4 outline-none border" {...register("checkbox", {
              required : "Please Accept Terms and Conditions."
            })} />
            <label htmlFor="checkbox">I have read and agreed with the <a href="#" className="cursor-pointer text-blue-600">Terms and Conditions.</a></label>
            </div>
            {errors.checkbox && <p className="text-red-600 tracking-wide">{errors.checkbox.message}</p>}
        </div>
        <button className="mb-3 w-full h-12 rounded-sm cursor-pointer text-white bg-blue-600 hover:bg-blue-500 uppercase text-lg tracking-wide">Register</button>
      </form>
      <p className="text-center">Already a User ? <Link to={'/user-authentication/log-in'} className="tracking-wide text-blue-600 cursor-pointer">Login</Link></p>
    </section>
  );
}

export default RegistrationForm;
