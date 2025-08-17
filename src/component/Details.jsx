import React from "react";
import Cripsysandwiches from "/images/cripsysandwiches.png";
import Friedchicken from "/images/friedchicken.png";
import Spicypizza from "/images/spicypizza.png";
import Forward1 from "/images/forward1.png";

export default function Details() {
  return (
    <div className=" items-center bg-red-300 px-[80px] py-[50px]">
      <div className="flex flex-col md:flex-row w-full  rounded-lg overflow-hidden ">
        <div className="p-8 bg-white">
          <h1 className="text-4xl font-bold p-1">
            Best deals{" "}
            <span className=" text-amber-500">Crispy Sandwiches</span>
          </h1>
          <p className="p-1 text-[#616161B0]">
            Enjoy the large size of sandwiches. Complete <br />
            perfect slice of sandwiches.
          </p>
          <button className="flex items-center shadow-md  gap-2 text-white font-bold bg-amber-500 py-3 px-4 ml-2 rounded-md mt-8 ">
            Proceed to order
            <img
              src={Forward1}
              alt=""
              className="pt-1"
            />
          </button>
        </div>
        <img
          src={Cripsysandwiches}
          alt=""
          className="h-80 w-full object-cover"
        />
      </div>
      <div className="flex flex-col md:flex-row w-full  rounded-lg overflow-hidden mt-10 ">
        <img
          src={Friedchicken}
          alt=""
          className="h-80 w-full object-cover"
        />
        <div className="p-8 bg-white">
          <h1 className="text-2xl font-bold p-1">
            Celebrate parties with{" "}
            <span className=" text-amber-500"> Fried Chicken</span>
          </h1>
          <p className="p-1 text-[#616161B0]">
            Get the best fried chicken smeared with a lip smacking lemon
            chili flavor. Check out <br />
            best deals for fried chicken.
          </p>
          <button className="flex items-center shadow-md  gap-2 text-white font-bold bg-amber-500 py-3 px-4 ml-2 rounded-md mt-8 ">
            Proceed to order
            <img
              src={Forward1}
              alt=""
              className="pt-1"
            />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row w-full  rounded-lg overflow-hidden mt-10">
        <div className="p-7 bg-white">
          <h1 className="text-5xl font-bold p-2">
            Wanna eat hot 
& spicy{" "}
            <span className=" text-amber-500">Pizza?</span>
          </h1>
          <p className="p-1 text-[#616161B0]">
          Pair up with a friend and enjoy the <br />
hot and crispy pizza pops. Try it <br />
with the best deals.
          </p>
          <button className="flex items-center shadow-md  gap-2 text-white font-bold bg-amber-500 py-3 px-4 ml-2 rounded-md mt-8 ">
            Proceed to order
            <img
              src={Forward1}
              alt=""
              className="pt-1"
            />
          </button>
        </div>
        <img
          src={Spicypizza}
          alt=""
          className="h-82 w-full object-cover"
         />
      </div>
    </div>
  );
}
