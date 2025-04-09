import React from "react";
const Banner = () => {
  return (
    <div>
      <div
        className="hero min-h-screen scale-y-100"
        style={{
          backgroundImage:
            "url(../image/Banner-min.jpg)",
        }}
      >
        <div className="hero-overlay">
          
        </div>
        <div className=" text-white">
          <div className="text-left">
            <h1 className="mb-5 text-5xl font-bold">Bid on Unique Items from <br/>Around the World</h1>
            <p className="mb-5">
            Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
            </p>
            <button className="btn text-lg rounded-4xl">Explore Auctions</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
