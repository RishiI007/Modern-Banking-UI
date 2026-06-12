import React from "react";
import Cardcont from "./Cardcont";

const Card = (props) => {
  return (
    <div className="h-full w-73 shrink-0 relative rounded-4xl overflow-hidden">
      <img
        className="h-full w-full object-cover"
        src={props.img}
      ></img>
      <div className="absolute inset-0 bg-black/50 z-5"></div>
      <div>
        <Cardcont {...props} />
      </div>
    </div>
  );
};

export default Card;
