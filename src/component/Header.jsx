import React from "react";
import Food from "/images/food.png";
import Icon from "/images/icon.png";
import Shoping from "/images/shoping.png";
import Location from "/images/location.png";
import Search from "/images/search.png";
import Search2 from "/images/search2.png";
import Location2 from "/images/location2.png";

export default function Header() {
  return (
    <div className=" bg-yellow-500 ml-17.5 mr-17.5 rounded-md">
      <div className=" flex items-center justify-between">
        <div className="pl-[70px]">
          <h1 className="font-bold  text-white text-[63px]">
            Are you starving?
          </h1>
          <p className="mb-2">
            Within a few clicks, find meals that are accessible near you
          </p>
          <div className="bg-white rounded-md h-[150px] py-8 px-5 w-2xl mb-5">
            <div className="flex items-center gap-[20px]  ">
              <p className="flex items-center gap-[5px]">
                <img
                  src={Icon}
                  alt=""
                />{" "}
                Delivery
              </p>
              <p className="flex items-center gap-[5px]">
                <img
                  src={Shoping}
                  alt=""
                />{" "}
                Pick up
              </p>
            </div>
            <div className="flex items-center gap-5 pt-5">
              <div className="relative">
                <div>
                  <img
                    src={Location2}
                    className="absolute inset-y-0 top-2 left-2"
                    alt=""
                  />
                  <input
                    className="py-2 w-md rounded-md bg-gray-200 border-none pl-10"
                    type="text"
                    placeholder="Enter your addrress"
                  />
                </div>
              </div>
              <div>
                <button className="bg-red-400 flex items-center gap-2 rounded-md py-3 px-4 w-40 text-white">
                  <img
                    src={Search2}
                    className=""
                    alt=""
                  />{" "}
                  Find Food
                </button>
              </div>
            </div>
          </div>
        </div>

        <div>
          <img
            src={Food}
            alt=""
         />
        </div>
      </div>
    </div>
  );
}
