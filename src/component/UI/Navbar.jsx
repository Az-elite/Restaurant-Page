import React from "react";
import logo from "/images/logo.png";
import location from "/images/location.png";
import search from "/images/search.png";
import user from "/images/user.png";

export default function Navbar() {
  return (
    <div>
      <nav className="px-[70px] py-[20px] flex justify-between ">
        <img
          src={logo}
          alt=""
        />
        <p className="flex whitespace-nowrap items-center">
          <span className="font-semibold">Deliver To: </span>
          <img
            src={location}
            alt=""
            className="h-[15px] mx-[10px] "
          />
          Current Location{" "}
          <span className="font-semibold pl-[5px]"> Mohammadpur Bus Stand,Dhaka</span>
        </p>
        <div className="flex items-center gap-[20px]">
          <span className="flex items-center gap-[8px]">
            <img
              src={search}
              alt=""
            />
            Search Food
          </span>
          <span className="flex items-center gap-[8px] bg-white px-[8px] py-[5px] rounded-md shadow-md text-yellow-700">
            <img
              src={user}
              alt=""
              className="h-[20px]"
            />{" "}
            Login
          </span>
        </div>
      </nav>
      
    </div>
  );
}
