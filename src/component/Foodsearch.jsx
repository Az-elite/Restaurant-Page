import React from "react";
import Foodphoto1 from "/images/foodphoto1.png";
import Foodphoto2 from "/images/foodphoto2.png";
import Foodphoto3 from "/images/foodphoto3.png";
import Foodphoto4 from "/images/foodphoto4.png";
import Foodphoto5 from "/images/foodphoto5.png";
import Foodphoto6 from "/images/foodphoto6.png";
import Forward from "/images/forward.png";
import ArrowLeft from "/images/arrowLeft.png";
import ArrowRight from "/images/arrowRight.png";

export default function Foodsearch() {
  return (
    <div className="px-[70px] py-[20px] bg-[#FEFAF1]">
      <div className="flex items-center justify-between mb-5 ">
        <h1 className="font-bold text-3xl">Search by Food</h1>
        <div className="flex items-center">
          <h6 className="flex items-center gap-2 text-[#FFB30E] font-bold">
            view All{" "}
            <img
              src={Forward}
              alt=""
            />
          </h6>
          <div className="flex  items-center mt-2">
            {" "}
            <img
              src={ArrowLeft}
              alt=""
              className="w-10 h-10"
            />
            <img
              src={ArrowRight}
              alt=""
              className="w-10 h-10 top-1"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center content-center gap-5 w-fit">
        <div>
          <img
            src={Foodphoto1}
            alt=""
            className="h-42 w-42"
          />
          <p className="text-center mt-2">Pizza</p>
        </div>

        <div>
          <img
            src={Foodphoto2}
            alt=""
            className="rounded-full h-42 w-42"
          />
          <p className="text-center mt-2">Burger</p>
        </div>
        <div>
          <img
            src={Foodphoto3}
            alt=""
            className="h-42 w-42"
          />
          <p className="text-center mt-2">Noodles</p>
        </div>

        <div>
          <img
            src={Foodphoto4}
            alt=""
            className="rounded-full h-42 w-42"
          />{" "}
          <p className="text-center mt-2">Sub-Sandiwch</p>
        </div>
        <div>
          <img
            src={Foodphoto5}
            alt=""
            className="h-42 w-42"
          />
          <p className="text-center mt-2">Sub-sandiwch</p>
        </div>

        <div>
          {" "}
          <img
            src={Foodphoto6}
            alt=""
            className="h-42 w-42"
          />
          <p className="text-center mt-2">Steak</p>
        </div>
      </div>
    </div>
  );
}
