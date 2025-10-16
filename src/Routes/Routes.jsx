import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import AllApps from "../pages/AllApps/AllApps";
import Install from "../pages/Install/Install";
import AppDetails from "../pages/AppDetails/AppDetails";

const appsLoader = async () => {
  const res = await fetch("AppsData.json");
  // Check for response success
  if (!res.ok) {
    throw new Error('Could not fetch app data.');
  }
  return res.json(); // Return the parsed JSON data
};

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage>Error</ErrorPage>,
    children: [
      {
        index: true,
        loader:  appsLoader,
        path: "/",
        Component: Home,
      },
      {
       loader: appsLoader,
        path: "/AllApps",
        Component: AllApps,
      },
      {
        path: "/Install",
        Component: Install,
      },
      {
        path:"AppDetails/:id",
        loader:appsLoader,
        Component:AppDetails,
      },
      {
        path:"AllApps/AppDetails/:id",
        loader:appsLoader,
        Component:AppDetails,
      }
    ],
  },
]);
