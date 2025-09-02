import React from "react";

const Map = () => {
  return (
    <div className="max-w-7xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/10 mt-10">
      <div className="rounded-lg overflow-hidden border border-white/10 shadow-inner">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10228.420132436791!2d80.97402654834995!3d26.88116205428245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa2b741ad7d11c14b%3A0xb52c01a04a8cd7e5!2sShikshart!5e0!3m2!1sen!2sin!4v1751519731414!5m2!1sen!2sin"
          className="w-full h-[30rem] border-none"
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default Map;
