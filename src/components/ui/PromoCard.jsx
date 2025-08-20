import React from "react";

const PromoCard = ({ imageSrc, imagePosition = "right" }) => {
  return (
    <div
      className={`flex flex-col md:flex-row items-center justify-between p-6 rounded-xl border border-green-200 overflow-hidden ${
        imagePosition === "right" ? "md:flex-row" : "md:flex-row-reverse"
      } relative`}
      style={{
        background: "radial-gradient(circle at top left, #42794A,#61CE70)",
      }}
    >
      {/* Decorative Dots */}
      <div className="absolute top-10 right-10 w-2 h-2 bg-yellow-400 rounded-full"></div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-2 h-2 bg-yellow-400 rounded-full"></div>

      {/* Text Content */}
      <div className="space-y-4 max-w-lg p-5">
        <h2 className="text-xl md:text-2xl text-white">
          Pay <span className="font-bold">₹1/month*</span> for the <span className="font-bold">QPay <br />POS Device</span> 
        </h2>
        <p className="text-gray-300 font-light">One device for accepting all modes of payments</p>
        <button className="px-4 py-2 border border-white font-light bg-white text-[#42794A] rounded-lg hover:bg-[#42794A] hover:border-white hover:text-white transition">
          Download App Now!
        </button>
      </div>

      {/* Image */}
      <div className="mt-4 md:mt-0 md:ml-6 md:mr-6 flex-shrink-0">
        <img src={imageSrc} alt="Promo" className="w-48 md:w-56" />
      </div>
    </div>
  );
};

export default PromoCard;
