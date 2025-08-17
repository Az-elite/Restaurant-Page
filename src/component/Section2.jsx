import React from "react";
import Map from "/images/map.png";
import Order from "/images/order.png";
import Pay from "/images/pay.png";
import Meal from "/images/meal.png";

function Section2Card({ src, title, body }) {
  return (
    <div>
      <div className="justify-items-center text-center  ">
        <img
          src={src}
          alt=""
        />
        <div>
          <h3 className="text-[18px] font-bold">{title}</h3>
          <p>{body}</p>
        </div>
      </div>
    </div>
  );
}

export default function Section2() {
  return (
    <div className="grid grid-cols-4 px-[70px] py-[20px] gap-2 items-center bg-[#FEFAF1] mt-8">
      <Section2Card
        src={Map}
        title="Select location"
        body="Choose the location where your  food will be delivered."
      />

      <Section2Card
        src={Order}
        title="Choose order"
        body="Check over hundreds of menus to pick your favorite food"
      />

      <Section2Card
        src={Pay}
        title="Pay advanced"
        body="It's quick, safe, and simple. Select several methods of payment"
      />

      <Section2Card
        src={Meal}
        title="Enjoy meals"
        body="Food is made and delivered directly to your home."
      />
    </div>
  );
}
