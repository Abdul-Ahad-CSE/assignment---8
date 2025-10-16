import React from "react";
import Banner from "../../component/Banner/Banner";
import Apps from "../Apps/Apps";
import { useLoaderData } from "react-router";

const Home = () => {
  const data = useLoaderData();
  //console.log(data);
  return (
    <>
      <Banner></Banner>
      <Apps data={data}></Apps>
    </>
  );
};
export default Home;
