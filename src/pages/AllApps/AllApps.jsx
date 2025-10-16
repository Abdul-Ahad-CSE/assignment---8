import React, { Suspense, useEffect, useState } from "react"; 
import { Link, useLoaderData } from "react-router-dom";
import downloadImg from "../../assets/download.png";
import starImg from "../../assets/star.png";
import apperrorImg from "../../assets/App-Error.png";
export default function AllApps() {
  const appsData = useLoaderData();
  
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // console.log(appsData);
  }, [appsData]);

  const filteredApps = appsData.filter((app) => {
    return app.title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <>
      {" "}
     
      <div className="flex flex-col justify-center items-center">
        <h1 className="font-bold text-4xl mt-4">Our All Applications</h1>
        <p className="mt-3">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div className="mb-8 p-4 bg-white shadow-md rounded-lg flex justify-between">
        <div>
          <h1>{filteredApps.length} Apps Found</h1>
        </div>
        <div>
          <input
            type="text"
            placeholder="Search by App Title"
            className="input input-bordered"
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
        </div>
      </div>
      <Suspense>
        

        <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        
          {filteredApps.map((singleAp) => (
            <Link key={singleAp.id} to={`AppDetails/${singleAp.id}`}>
              <div className="card  bg-base-100 md:w-76 shadow-sm">
                <figure>
                  <img src={singleAp.image} alt="App Image" />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{singleAp.title}</h2>
                  <div className="card-actions justify-between">
                    <div className="badge badge-outline">
                      <img className="h-[12px] w-[12px]" src={starImg} alt="" />
                      {singleAp.ratingAvg}
                    </div>
                    <div className="badge badge-outline">
                      <img
                        className="h-[12px] w-[12px]"
                        src={downloadImg}
                        alt=""
                      />
                      {singleAp.downloads}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        {filteredApps.length === 0 && (
          <div className="flex flex-col justify-center items-center space-y-4">
            <img className="h-[250px]" src={apperrorImg} alt="" />
            <h1 className="text-4xl font-bold">OPPS!! APP NOT FOUND</h1>
            <p>
              The App you are requesting is not found on our system. please try
              another apps
            </p>
            <button onClick={() => setSearchTerm("")} className="btn mb-3">
              Go Back
            </button>
          </div>
        )}
      </Suspense>
    </>
  );
}
