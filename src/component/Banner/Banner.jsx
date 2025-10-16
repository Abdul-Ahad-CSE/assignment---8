import React from "react";
import heroImg from "../../assets/Hero.png";
import appImg from "../../assets/app.png";
import playstoreImg from "../../assets/playstore.png";
const Banner = () => {
  return (
    <div className="bg-white py-8 md:py-8">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4">
          We Build <br />
          <span className="text-purple-600">Productive</span> Apps
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>

        <div className="flex justify-center space-x-4 mb-16">
          <button className="btn btn-outline btn-lg normal-case border-gray-300 hover:border-purple-500 hover:bg-purple-50 hover:text-purple-600">
            <img
              src={playstoreImg}
              alt="Google Play Icon"
              className="w-5 h-5 mr-2"
            />
            <a href="https://play.google.com/store/games?hl=en" target="_blank">
              Google Play
            </a>
          </button>
          <button className="btn btn-outline btn-lg normal-case border-gray-300 hover:border-purple-500 hover:bg-purple-50 hover:text-purple-600">
            <img src={appImg} alt="App Store Icon" className="w-5 h-5 mr-2" />
            <a href="https://www.apple.com/app-store/" target="_blank">
              App Store
            </a>
          </button>
        </div>
        <div className="flex items-center justify-center">
          <img className="h-[300px] w=[300px]" src={heroImg} alt="" />
        </div>
        <div className="bg-purple-700 text-white py-12 md:py-16 rounded-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Trusted By Millions, Built For You
          </h2>
          <div className="flex flex-col md:flex-row justify-around items-center space-y-8 md:space-y-0">
            <div className="text-center">
              <p className="text-sm uppercase opacity-75">Total Downloads</p>
              <p className="text-5xl md:text-6xl font-extrabold my-2">29.6M</p>
              <p className="text-sm opacity-75">21% More Than Last Month</p>
            </div>
            <div className="text-center">
              <p className="text-sm uppercase opacity-75">Total Reviews</p>
              <p className="text-5xl md:text-6xl font-extrabold my-2">906K</p>
              <p className="text-sm opacity-75">46% More Than Last Month</p>
            </div>
            <div className="text-center">
              <p className="text-sm uppercase opacity-75">Active Apps</p>
              <p className="text-5xl md:text-6xl font-extrabold my-2">132+</p>
              <p className="text-sm opacity-75">31 More Will Launch</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center mt-5">
          <h1 className="font-bold text-4xl mb-2">Trending Apps</h1>
          <p>Explore All TrenDing Apps on the Market developed by us</p>
        </div>
      </div>
    </div>
  );
};
export default Banner;




