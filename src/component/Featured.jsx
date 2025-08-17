import React from "react";
import Foodworld from "/images/foodworld.png";
import Tag from "/images/tag.png";
import Timer from "/images/timer.png";
import Foodfriendly from "/images/foodfriendly.png";
import Star from "/images/star.png";
import Pizza from "/images/pizza.png";
import Pizzapino from "/images/pizzapino.png";
import Donut from "/images/donut.png";
import Dunkin from "/images/dunkin.png";
import Donuthut from "/images/donuthut.png";
import Subway from "/images/subway.png";
import Ruby from "/images/ruby.png";
import Tuesday from "/images/tuesday.png";
import Kuaka from "/images/kuaka.png";
import Kfc from "/images/kfc.png";
import Redsquare from "/images/redsquare.png";
import Red from "/images/red.png";
import Tacobell from "/images/tacobell.png";
import Taco from "/images/taco.png";

export default function FeaturedCard() {
  const Cards = [
    {
      image: Foodworld,
      discount: "20% off",
      logo: Foodfriendly,
      title: "food world",
      rating: "46",
      open: "open tomorrow",
      background: "rgba(241,114,40,0.2)",
      color: "#F17228",
    },
    {
      image: Pizza,
      discount: "15% off",
      logo: Pizzapino,
      title: "Pizza hub",
      rating: "40",
      open: "open tomorrow",
      background: "rgba(241,114,40,0.2)",
      color: "#F17228",
    },
    {
      image: Donut,
      discount: "10% off",
      logo: Dunkin,
      title: "Donuts hut",
      rating: "20",
      open: "open now",
      background: "rgba(121,185,60,0.2)",
      color: "#79B93C",
    },
    {
      image: Donuthut,
      discount: "15% off",
      logo: Subway,
      title: "Donut hut",
      rating: "50",
      open: "open now",
      background: "rgba(121,185,60,0.2)",
      color: "#79B93C",
    },
    {
      image: Ruby,
      discount: "10% off",
      logo: Tuesday,
      title: "Ruby tuesday",
      rating: "26",
      open: "open now",
      background: "rgba(121,185,60,0.2)",
      color: "#79B93C",
    },
    {
      image: Kuaka,
      discount: "25% off",
      logo: Kfc,
      title: "Kuakata Fried Chicken",
      rating: "53",
      open: "open now",
      background: "rgba(121,185,60,0.2)",
      color: "#79B93C",
    },
    {
      image: Redsquare,
      discount: "10% off",
      logo: Red,
      title: "Red square",
      rating: "45",
      open: "open now",
      background: "rgba(121,185,60,0.2)",
      color: "#79B93C",
    },
    {
      image: Tacobell,
      discount: "10% off",
      logo: Taco,
      title: "Taco bell",
      rating: "35",
      open: "open now",
      background: "rgba(121,185,60,0.2)",
      color: "#79B93C",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-5 px-[70px] py-[20px] ">
      {Cards.map((item) => (
        <div
          key={item}
          className="px-[15px] py-[10px]">
          <div className="relative">
            <img
              src={item.image}
              alt=""
              className="rounded-md"
            />
            <div className="absolute top-0.5 flex items-center gap-2 p-3">
              <div className=" bg-amber-600 flex items-center gap-1 rounded-md p-1 text-blue-50">
                <img
                  src={Tag}
                  alt=""
                  className="h-4 w-4 pt-0.5"
                />
                <span className="font-bold">{item.discount}</span>{" "}
              </div>

              <span className="flex items-center bg-amber-400 rounded-md gap-2 text-blue-50 p-1">
                <img
                  src={Timer}
                  alt=""
                />
                fast
              </span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mt-3">
              <img
                src={item.logo}
                alt=""
              />
              <h4 className="font-bold ">
                {item.title}{" "}
                <span className="flex items-center gap-1 text-amber-400">
                  <img
                    src={Star}
                    alt=""
                  />
                  {item.rating}
                </span>
              </h4>
            </div>
            <p
              style={{
                backgroundColor: item.background,
                color: item.color,
              }}
              className="w-fit mt-4 p-1.5  rounded-lg font-extrabold">
              {item.open}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
