import React from "react";
import { Link } from "react-router-dom";
import { productOfTheYear } from "../../../assets/images";
import ShopNow from "../../designLayouts/buttons/ShopNow";
import Image from "../../designLayouts/Image";

const YearProduct = () => {
  return (
    <Link to="/shop">
      <div className="w-full h-80 mb-20 bg-[#f3f3f3] md:bg-transparent relative font-titleFont">
        {/* Product image */}
        <Image
          className="w-full h-full object-cover hidden md:inline-block filter brightness-50"
          imgSrc={productOfTheYear}
        />
        {/* Right-aligned content with 50px gap */}
        <div className="absolute top-0 right-12 w-full md:w-2/3 xl:w-1/2 h-80 flex flex-col items-end justify-center gap-4 text-white px-4 md:px-0">
          <h1 className="text-3xl font-semibold text-white text-right">
            Product of The Year
          </h1>
          <p className="text-base font-normal max-w-[600px] text-right">
            BUY NOW GUYS BEFORE IT'S TOO LATE
          </p>
          {/* Button below text */}
          <div className="mt-2 self-end">
            <ShopNow />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default YearProduct;

