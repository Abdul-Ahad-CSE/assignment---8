import React from "react";
import { Link } from "react-router-dom";
import pageErrorImg from "../../assets/error-404.png"
export default function ErrorPage() {
  return  <div className="flex flex-col justify-center items-center space-y-4">
              <img className="h-[250px]" src={pageErrorImg} alt="" />
              <h1 className="text-4xl font-bold">OPPS!! PAGE NOT FOUND</h1>
              <p>
                The Page you are requesting is not found on our system.
              </p>
              <Link to="/" className="btn mb-3 btn-primary">
                Go Home
              </Link>
            </div>
}
