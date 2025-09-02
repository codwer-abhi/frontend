import React from "react";

const GlowingPatch = () => {
  return (
    <div>
      {/* Subtle light decorative elements */}
      <div className="absolute top-[2rem] left-[10rem] w-[300px] h-[300px] bg-blue-200/30 rounded-full opacity-40 blur-3xl z-0" />
      <div className="absolute top-[15rem] right-[12rem] w-[300px] h-[300px] bg-purple-200/30 rounded-full opacity-30 blur-3xl z-0" />
      <div className="absolute top-[18rem] left-[50%] w-[300px] h-[300px] bg-indigo-200/30 rounded-full opacity-25 blur-3xl z-0" />

      <div className="absolute top-[52rem] left-[10rem] w-[300px] h-[300px] bg-blue-200/20 rounded-full opacity-30 blur-3xl z-0" />
      <div className="absolute top-[65rem] right-[12rem] w-[300px] h-[300px] bg-purple-200/20 rounded-full opacity-20 blur-3xl z-0" />
      <div className="absolute top-[64rem] left-[50%] w-[300px] h-[300px] bg-indigo-200/20 rounded-full opacity-15 blur-3xl z-0" />

      <div className="absolute top-[92rem] left-[10rem] w-[300px] h-[300px] bg-blue-200/25 rounded-full opacity-35 blur-3xl z-0" />
      <div className="absolute top-[128rem] right-[12rem] w-[300px] h-[300px] bg-purple-200/25 rounded-full opacity-25 blur-3xl z-0" />
      <div className="absolute top-[94rem] left-[50%] w-[300px] h-[300px] bg-indigo-200/25 rounded-full opacity-20 blur-3xl z-0" />
    </div>
  );
};

export default GlowingPatch;
