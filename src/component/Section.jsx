import React from "react";
import Food1 from "/images/food1.png";
import Food2 from "/images/food2.png";
import Food3 from "/images/food3.png";
import Food4 from "/images/food4.png";

function SectionCard({ src, percentage, title, duration }) {
  return (
    <div>
      <div className="">
        <div className="relative">
          <img
            src={src}
            alt=""
            className="h-75 w-75 rounded-md object-cover"
          />
          <div className=" absolute top-63 bg-yellow-400 px-2 font-bold text-white rounded-md">
            <div className="flex ">
              {" "}
              <span className="text-5xl">{percentage}</span>
              <div className="flex flex-col">
                <span className="text-s">%</span>
                <span className="font-bold">off</span>
              </div>
            </div>
            {""}
          </div>
        </div>
        <div className="bg-white mt-2">
          <h3 className="m-1 font-bold">{title}</h3>
          <p className="bg-orange-200 m-1 px-2 text-orange-400 font-bold w-fit">
            {duration}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Section() {
  return (
    <div className="grid grid-cols-4 gap-5 mt-8 mx-[70px]">
      <SectionCard
        src={Food1}
        percentage="15"
        title="Greys Vage"
        duration="6 days remaining"
      />
      <SectionCard
        src={Food2}
        percentage="10"
        title="Greys Vage"
        duration="6 days remaining"
      />
      <SectionCard
        src={Food3}
        percentage="25"
        title="Greys Vage"
        duration="7 days remaining"
      />
      <SectionCard
        src={Food4}
        percentage="20"
        title="Greys Vage"
        duration="8 days remaining"
      />
    </div>
  );
}
