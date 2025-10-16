import React, { useState } from "react";
import { useLoaderData, useParams } from "react-router";
import downloadImg from "../../assets/download.png";
import starImg from "../../assets/star.png";
import likeImg from "../../assets/like.png";
import { LineChart } from "recharts";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import {
  // 1.Rechart imports
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AppDetails() {
  const { id } = useParams();
  const Intid = parseInt(id);
  console.log(id);
  const aData = useLoaderData();
  //console.log(aData)
  const singleApp = aData.find((app) => app.id === Intid);
  //console.log(singleApp);
  const {
    title,
    image,
    companyName,
    description,
    downloads,
    ratingAvg,
    ratings,
    reviews,
    size,
  } = singleApp;
  //2.Sort for decending order Rechart review
  const sortedRatings = ratings.slice().sort((a, b) => {
    const starA = parseInt(a.name.split(" ")[0]);
    const starB = parseInt(b.name.split(" ")[0]);

    return starB - starA;
  });

  //Install Funtionality: 1. useState setUp
  const [install, setInstall] = useState(false);


  
  //Installed apps saves to install.jsx
  const handleInstall = () => {
    // 1. Mark as installed locally
    setInstall(true);

    // 2. Prepare the app data to save
    const appToInstall = {
      id: Intid, // Use ID to prevent duplicates
      title,
      image,
      downloads,
      ratingAvg,
      size,
    };

    // 3. Retrieve existing installed apps or initialize an empty array
    const installedAppsJson = localStorage.getItem('installedApps');
    let installedApps = installedAppsJson ? JSON.parse(installedAppsJson) : [];

    // 4. Check if the app is already installed (based on id)
    const isAlreadyInstalled = installedApps.some(app => app.id === Intid);

    // 5. Add the new app if it's not already in the list
    if (!isAlreadyInstalled) {
      installedApps.push(appToInstall);
      // 6. Save the updated array back to Local Storage
      localStorage.setItem('installedApps', JSON.stringify(installedApps));
    }
  };


  

  return (
    <>
      <div className="p-6 max-w-s mx-auto bg-white rounded-xl shadow-lg flex items-center space-x-4 border border-gray-200">
        <div className="flex-shrink-0">
          <div className="w-46 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-3xl">
            <img src={image} alt="" />
          </div>
        </div>

        <div>
          <div className="text-xl font-medium text-gray-900">{title}</div>
          <p className="text-gray-500 text-sm">
            Developed by <span className="text-blue-600">{companyName}</span>
          </p>

          <div className="mt-4 flex justify-between items-center space-x-4 md:space-x-20">
            <div className="flex flex-col items-center">
              <span className="text-green-600 text-2xl font-bold">
                <img src={downloadImg} alt="" />
              </span>
              <div className="text-sm font-semibold text-gray-700">
                {downloads}M
              </div>
              <div className="text-xs text-gray-500">Downloads</div>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-orange-400 text-2xl font-bold">
                <img src={starImg} alt="" />
              </span>
              <div className="text-sm font-semibold text-gray-700">
                {ratingAvg}
              </div>
              <div className="text-xs text-gray-500">Average Ratings</div>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-purple-600 text-2xl font-bold">
                <img src={likeImg} alt="" />
              </span>
              <div className="text-sm font-semibold text-gray-700">
                {reviews}K
              </div>
              <div className="text-xs text-gray-500">Total Reviews</div>
            </div>
          </div>

          <div className="mt-4">
            {/* //Install Funtionality; 2. button works */}
            <button
              onClick={() => {
                handleInstall();
                setInstall(true);
                toast("Installation Compleated!");
              }}
              disabled={install}
              className="btn btn-success btn-sm w-full"
            >
              {" "}
              {install === false ? `Install Now (${size} MB)` : "Installed"}
              
            </button>
            <ToastContainer />
          </div>
        </div>
      </div>

      {/* 3. Rechart Code */}
      <div className="mt-6 p-6 max-w-s mx-auto bg-white rounded-xl shadow-lg border border-gray-200">
        <h2 className="text-xl font-medium text-gray-900 mb-4">Ratings</h2>

        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={sortedRatings}
              margin={{ top: 5, right: 30, left: 5, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />

              <YAxis dataKey="name" type="category" tickLine={false} />

              <XAxis
                dataKey="count"
                type="number"
                tickLine={false}
                axisLine={false}
              />

              <Tooltip />

              <Bar
                dataKey="count"
                fill="#FF8042"
                name="Review Count"
                barSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <h1 className="font-bold text-2xl mt-3 mb-3">Description</h1>
        <p>{description}</p>
      </div>
    </>
  );
}
