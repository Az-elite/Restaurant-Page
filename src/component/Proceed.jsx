import React from "react";
import Forward1 from "/images/forward1.png";

export default function Proceed() {
  return (
    <div className="bg-[url(images/img.png)] w-full bg-cover h-[250px]">
      <div className=" justify-items-center py-[5px] px[5px] pt-15">
        {" "}
        <h1 className="text-4xl text-white font-bold text-center">
          Are you ready to order with <br/> the best deals?
        </h1>
        <button className="justify-center flex  gap-2 text-white font-bold bg-gradient-to-r from-[#F17228] to-[#F15E28] py-2 px-2 ml-2 rounded-md mt-4 ">
          Proceed to order
          <img
            src={Forward1}
            alt=""
            className="pt-1"
          />
        </button>
      </div>
    </div>
  );
}
