import React from "react";
import Cheese from "/images/cheese.png";
import Location from "/images/location.png";
import Toffe from "/images/toffe.png";
import Danecake from "/images/danecake.png";
import Crispy from "/images/crispy.png";
import Soup from "/images/soup.png";

function PopularCard({ src, title, location, name,price,order }) {
  return (
    <div>
      <div className="px-[20px] py-[50px]">
        <img
          src={src}
          alt=""
        />
        <div>
          <p className="font-bold">{title}</p>
          <h4 className="flex items-center gap-1.5 text-amber-400">
            <img
              src={location}
              alt=""
            />{" "}
            {name}
          </h4>
          <h4 className="font-bold p-1">{price}</h4>
          <button className="bg-amber-600 py-2 px-13 rounded-md  text-blue-50 cursor-pointer">
            {order}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Popular() {
  return (
    <div className="grid grid-cols-5 px-[70px] py-[20px]">
      <PopularCard
        src={Cheese}
        title="Cheese Burger"
        location={Location}
        name="Burger Arena"
        price="$3.88"
        order="Order Now"
      />

       <PopularCard
        src={Toffe}
        title="Toffe’s Cake"
        location={Location}
        name="Top Sticks"
        price="$4.00"
        order="Order Now"
      />



       <PopularCard
        src={Danecake}
        title="Danecake"
        location={Location}
        name="Cake World"
        price="$1.99"
        order="Order Now"
      />


       <PopularCard
        src={Crispy}
        title="Crispy Sandwitch"
        location={Location}
        name="Fastfood Dine"
        price="$3.00"
        order="Order Now"
      />

       <PopularCard
        src={Soup}
        title="Thai Soup"
        location={Location}
        name="Food Man"
        price="$2.79"
        order="Order Now"
      />
    </div>
  );
}
