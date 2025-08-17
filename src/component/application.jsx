import React from "react";
import Discount from "/images/discount.png";
import Track from "/images/track.png";
import Quick from "/images/quick.png";
import Line from "/images/line.png";
import Homepage from "/images/homepage.png";
import Applelogo from "/images/applelogo.png";
import Subtract from "/images/subtract.png";

export default function application() {
  return (
    <div className="px-[150px] py-[20px] bg-[#FEEFD0] h-105">
      <div className="flex items-center gap-2 justify-between bg-white rounded-2xl pl-10 pr-10 h-30">
        <div className="flex items-center gap-2 ">
          <img
            src={Discount}
            alt=""
            className="w-25 h-25"
          />
          <p className="font-bold pt-1.3 bg-gradient-to-r from-[#FB3C00] to-[#FFB800] bg-clip-text text-transparent">
            Daily <br /> Discounts
          </p>
        </div>
        <img
          src={Line}
          alt=""
          className="h-17"
        />
        <div className="flex items-center gap-2">
          <img
            src={Track}
            alt=""
            className="w-25 h-25"
          />
          <p className="font-bold pt-4 bg-gradient-to-r from-[#FB3C00] to-[#FFB800] bg-clip-text text-transparent">
            Live <br /> Tracing
          </p>
        </div>
        <img
          src={Line}
          alt=""
          className="h-17"
        />
        <div className="flex items-center gap-2">
          <img
            src={Quick}
            alt=""
            className="w-25 h-25"
          />
          <p className="font-bold pt-4 bg-gradient-to-r from-[#FB3C00] to-[#FFB800] bg-clip-text text-transparent">
            Quick <br /> Delivery
          </p>
        </div>
      </div>
      <div className="flex items-center">
        <img
          src={Homepage}
          alt=""
          className="h-70 w-90"
        />
        <div className=" pl-20 w-fit">
          <h1 className="bg-gradient-to-r from-[#FFB800] to-[#FF8A00] bg-clip-text text-transparent text-5xl font-extrabold">
            Install the app
          </h1>
          <h3 className="text-[#827E7E]">
            It's never been easier to order food. Look for the <br /> finest
            discounts and you'll be lost in a world of <br />
            delectable food.
          </h3>
          <div className="flex items-center gap-2 rounded- mt-3">
            <button className="py-2 px-3 bg-white text-[#616161] rounded-md flex items-center gap-2">
              <img
                src={Subtract}
                alt=""
              />{" "}
              <h1 className="align-super">
                GET IN ON{" "}
                <span className="block text-2xl font-bold text-[#212121]">
                  Google Play
                </span>
              </h1>
            </button>
            <button className="py-2 px-3 bg-white  text-[#616161] rounded-md flex items-center gap-2 ">
              <img
                src={Applelogo}
                alt=""
              />{" "}
              <h1>
                Download on the{" "}
                <span className="block text-2xl font-bold text-[#212121]">
                  {" "}
                  Apple Store
                </span>
              </h1>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
