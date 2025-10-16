import React, { Suspense } from "react";
import Ap from "../Ap/Ap";
import Install from "../Install/Install";
import { Link } from "react-router";

const Apps = ({ data }) => {
  const sortedApps = [...data].sort((a, b) => b.ratingAvg - a.ratingAvg);
  const top8Apps = sortedApps.slice(0, 8);
  return (
    <div>
      <Suspense>
        <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {top8Apps.map((singleAp) => (
            <Ap key={singleAp.id} singleAp={singleAp}></Ap>
          ))}
        </div>
      </Suspense>
      <div className="flex justify-center items-center mt-4 mb-4">
        <Link to="/AllApps"><button className="btn btn-primary">Show All</button></Link>
      </div>
      
    </div>
  );
};
export default Apps;
