import React from "react";
import { Link } from "react-router-dom";
import { saleImgTwo, saleImgThree } from "../../../assets/images/index";
import Image from "../../designLayouts/Image";

const Sale = () => {
  return (
    <div className="py-20 flex flex-col md:flex-row items-center justify-center gap-4 lg:gap-10">
      {/* Image 2 */}
      <div className="w-[700px] h-[700px] overflow-hidden">
        <Link to="/shop">
          <Image
            className="w-full h-full object-cover"
            imgSrc={saleImgTwo}
          />
        </Link>
      </div>

      {/* Image 3 */}
      <div className="w-[700px] h-[700px] overflow-hidden">
        <Link to="/shop">
          <Image
            className="w-full h-full object-cover"
            imgSrc={saleImgThree}
          />
        </Link>
      </div>
    </div>
  );
};

export default Sale;

