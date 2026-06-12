import React from "react";
import { ArrowUpRight } from "lucide-react";

const Leftcont = () => {
  return (
    <div className="h-146 w-1/4 flex flex-col justify-between">
      <div className="p-8">
        <h3 className="text-4xl font-extrabold mb-7">
            Prospective<br></br><span>customer</span><br></br>segmentation
        </h3>
        <p className="text-2xl">Depending on customer satisfaction and access to banking products, potential target audience can be divided into three groups.</p>
      </div>
      <div className="p-8">
        <ArrowUpRight size={48} strokeWidth={3}/>
      </div>
    </div>
  );
};

export default Leftcont;