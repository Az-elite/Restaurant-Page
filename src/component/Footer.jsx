import React from "react";
import Hr from "/images/Hr.png";
import Instagram from "/images/instagram.png";
import Facebook from "/images/facebook.png";
import Twitter from "/images/twitter.png";
import Envelope from "/images/envelope.png";
import Heart from "/images/heart.png";

export default function Footer() {
  return (
    <div className="bg-[#212121] px-[70px] py-[20px]">
      <h1 className="text-white font-bold mb-2">Our top cities</h1>
      <div className="flex items-center justify-between text-gray-400">
        <div>
          <p className="mb-1">San Francisco</p>
          <p className="mb-1">Miami</p>
          <p className="mb-1">San Diego</p>
          <p className="mb-1">East Bay</p>
          <p className="mb-1">Long Beach</p>
        </div>
        <div>
          <p className="mb-1">Los Angeles</p>
          <p className="mb-1">Washington DC</p>
          <p className="mb-1">Seattle</p>
          <p className="mb-1">Portland</p>
          <p className="mb-1">Nashville</p>
        </div>
        <div>
          <p className="mb-1">New York City</p>
          <p className="mb-1">Orange County</p>
          <p className="mb-1">Atlanta</p>
          <p className="mb-1">Charlotte</p>
          <p className="mb-1">Denver</p>
        </div>
        <div>
          <p className="mb-1">Chicago Oklahoma City</p>
          <p className="mb-1">Phoenix</p>
          <p className="mb-1">Las Vegas</p>
          <p className="mb-1">Sacramento</p>
          <p className="mb-1">Oklahoma City</p>
        </div>
        <div>
          <p className="mb-1">Columbus</p>
          <p className="mb-1">New Mexico</p>
          <p className="mb-1">Albuquerque</p>
          <p className="mb-1">Sacramento</p>
          <p className="mb-1">New Orleans</p>
        </div>
      </div>
      <img
        src={Hr}
        alt=""
      />
      <div className="bg-[#212121] flex justify-between mt-5">
        <div className="flex gap-15 text-gray-400 ">
          <div>
            <h1 className="text-white font-bold">Company</h1>
            <p className="mb-1">About us</p>
            <p className="mb-1">Team</p>
            <p className="mb-1">Blog</p>
          </div>
          <div>
            <h1 className="text-white font-bold">Contact</h1>
            <p className="mb-1">help & Support</p>
            <p className="mb-1">Partner with us</p>
            <p className="mb-1">Ride with us</p>
          </div>
          <div>
            <h1 className="text-white font-bold">Legal</h1>
            <p className="mb-1">Term & Condition</p>
            <p className="mb-1">Refund & Cancelation</p>
            <p className="mb-1">Privacy Policy</p>
            <p className="mb-1">Cookies Policy</p>
          </div>
        </div>
        <div className=" text-gray-400  pr-30 gap-3">
          <p className="mb-5">Follow Us</p>
          <div>
            {" "}
            <div className=" flex gap-1 mb-3 ">
              <img
                src={Instagram}
                alt=""
                className="w-5 h-5"
              />
              <img
                src={Facebook}
                alt=""
                className="w-5 h-5"
              />
              <img
                src={Twitter}
                alt=""
                className="w-5 h-5"
              />
            </div>
            <p className="mb-3">Receive exclusive offers in your mailbox</p>
            <div className="flex items-center gap-2 mb-4">
              <button className="flex items-center gap-1 py-1 px-4 text-white bg-gray-500 rounded-md ">
                <img
                  src={Envelope}
                  alt=""
                  className="w-4 h-4 "
                />{" "}
                Enter your email
              </button>
              <button className="py-1 px-4 text-white bg-gradient-to-r from-[#FFB800] to-[#FF8A00] rounded-md shadow-amber-50">
                Subcribe
              </button>
            </div>
          </div>
        </div>
      </div>
      <img
        src={Hr}
        alt=""
      />
      <div className="flex justify-between text-white">
        <div className="flex items-center">
          <h4 className="text-gray-300">All rights Reserved</h4>  
          <h1 className="pl-2 font-bold"> &copy; Your Company, 2021</h1>
        </div>
        <div className="flex items-center text-white gap-2">
          <h4  className="flex items-center  text-gray-300 ">
            made with{" "}
            <img
              src={Heart}
              alt=""
           className="w-4 h-4" /> by
          </h4>
           <h1 className="font-bold">Themewagon</h1>
        </div>
      </div>
    </div>
  );
}
