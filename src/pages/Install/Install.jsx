import React, { useState, useEffect } from "react";

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Helper function to simulate a short numerical value (e.g., 9M, 258MB)
const formatValue = (value) => {
  
  if (typeof value === "number") {
    return value >= 1000 ? `${(value / 1000).toFixed(0)}K` : `${value}`;
  }
  return value;
};

// 1. Define a persistent function to load apps from Local Storage
const loadInstalledAppsFromStorage = () => {
  const installedAppsJson = localStorage.getItem("installedApps");
  return installedAppsJson ? JSON.parse(installedAppsJson) : [];
};

export default function Install() {
  // 1. State to hold the list of installed apps
  const [installedApps, setInstalledApps] = useState([]);

  // 2. useEffect to load data from Local Storage when the component mounts
  //    or when the page gains focus
  useEffect(() => {
    const loadInstalledApps = () => {
      const installedAppsJson = localStorage.getItem("installedApps");
      if (installedAppsJson) {
        setInstalledApps(JSON.parse(installedAppsJson));
      }
    };

    // Load immediately
    loadInstalledApps();

    // Listen for storage changes in other tabs/windows (optional but good practice)
    window.addEventListener("storage", loadInstalledApps);

    return () => {
      // Cleanup the event listener
      window.removeEventListener("storage", loadInstalledApps);
    };
  }, []);

  // Use the length of the array for the count
  const appCount = installedApps.length;

  const handleUninstall = (appId) => {
    // Get the current list
    let currentApps = loadInstalledAppsFromStorage();

    // Filter out the app with the matching ID
    const updatedApps = currentApps.filter((app) => app.id !== appId);

    // Save the new list back to Local Storage
    localStorage.setItem("installedApps", JSON.stringify(updatedApps));

    // Update the component state to re-render the list immediately
    setInstalledApps(updatedApps);
    toast("Uninstallation Completed!");
  };

  return (
    <>
      <ToastContainer />
      <div className="flex flex-col justify-between items-center mt-5">
        <h1 className="text-3xl font-bold">Your Installed Apps</h1>
        <p className="mt-2">Explore All Apps Developed by Us</p>
      </div>
      <div className="flex justify-between mt-3">
        <h1>{appCount} App{appCount !== 1 ? 's' : ''} Found</h1>
        <details className="dropdown">
          <summary className="btn m-1">Sort by Size</summary>
          <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li>
              <a>High-Low</a>
            </li>
            <li>
              <a>Low-High</a>
            </li>
          </ul>
        </details>
      </div>

     
      {installedApps.map((app) => (
        <div
          key={app.id}
          className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm mb-3" // Added mb-3 for spacing
        >
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0">
              <img
                className="w-full h-full object-cover rounded-lg"
                src={app.image}
                alt={`${app.title} Icon`}
              />
            </div>

            <div>
             
              <h3 className="text-lg font-semibold text-gray-800">
                {app.title}
              </h3>
              <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
               
                <div className="flex items-center space-x-1">
                  <svg
                    className="w-4 h-4 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    ></path>
                  </svg>
                  <span>{formatValue(app.downloads)}M</span>
                </div>
               
                <div className="flex items-center space-x-1">
                  <svg
                    className="w-4 h-4 text-yellow-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M9.049 2.927c.3-.921 1.691-.921 1.99 0l1.373 4.238 4.453.323c.969.07.781 1.341.042 1.838l-3.376 2.449 1.05 4.195c.23.918-.752 1.686-1.558 1.13l-3.8-2.716-3.8 2.716c-.806.556-1.788-.212-1.558-1.13l1.05-4.195-3.376-2.449c-.739-.497-.927-1.768.042-1.838l4.453-.323 1.373-4.238z"></path>
                  </svg>
                  <span>{app.ratingAvg}</span>
                </div>
               
                <span>{app.size} MB</span>
              </div>
            </div>
          </div>

          <button
          
            onClick={() => handleUninstall(app.id)}
            className="px-6 py-2 text-white font-semibold bg-green-500 rounded-full hover:bg-green-600 transition duration-150 ease-in-out flex-shrink-0"
          >
            Uninstall
          </button>
        </div>
      ))}
    </>
  );
}
