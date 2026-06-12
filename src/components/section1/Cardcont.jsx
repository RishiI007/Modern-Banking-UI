import React from "react";
import { ArrowBigRight } from "lucide-react";

const Cardcont = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full flex flex-col justify-between p-8 z-10">
      <h2 className="bg-white rounded-full text-xl font-bold h-10 w-10 flex justify-center items-center">
        {props.id}
      </h2>
      <div>
        <p className="text-lg leading-relaxed text-white mb-10 h-40">
          {props.intro}
        </p>
        <div className="flex justify-between">
          <button
            className="bg-white text-black font-medium rounded-full py-2 px-7  transition-all
                        duration-300
                        hover:shadow-[0_0_25px_rgba(99,102,241,0.8)]
                        hover:scale-105">
            {props.tag}
          </button>
          <button className="bg-indigo-500 text-white font-medium rounded-full py-2 px-2 hover:bg-black">
            <ArrowBigRight size={26} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cardcont;
