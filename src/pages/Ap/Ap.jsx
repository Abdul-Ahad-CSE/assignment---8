import React from "react";
import { Link } from "react-router";
import downloadImg from "../../assets/download.png";
import starImg from "../../assets/star.png";
const Ap = ({ singleAp }) => {
  //console.log(singleAp)

  const { id, title, image, ratingAvg, downloads } = singleAp;

  return (
    <Link to={`AppDetails/${id}`}>
      <div className="card  bg-base-100 md:w-66 shadow-sm">
        <figure>
          <img src={image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>

          <div className="card-actions justify-between ">
            <div className="badge badge-outline">
              <img className="h-[12px] w-[12px]" src={starImg} alt="" />
              {ratingAvg}
            </div>
            <div className="badge badge-outline">
              <img className="h-[12px] w-[12px]" src={downloadImg} alt="" />
              {downloads}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
export default Ap;
