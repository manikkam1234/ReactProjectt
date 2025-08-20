import PromoCard from "../components/ui/PromoCard";
import { ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <section className="space-y-6">
      {/* Banner Card */}
      <PromoCard
        imageSrc="/images/banner-illustration.png"
        imagePosition="right"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { value: "1.5k", label: "Account Holders" },
          { value: "2.1k", label: "Transactions" },
          { value: "2.3k", label: "Settlement" },
          { value: "45k", label: "QR Orders" },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg border border-gray-300 p-4 flex flex-col items-center justify-center text-center"
          >
            <div className="text-xl md:text-4xl font-bold text-[#42794A]">
              {stat.value}
            </div>
            <div className="text-xl text-[#999999] mt-2">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Progress Card */}
        <div
          className="bg-white rounded-lg shadow-md border border-gray-200 w-full relative"
          style={{ padding: "15px" }}
        >
          <span className="block text-xs font-normal tracking-wider text-gray-400 uppercase mb-4">
            PROFILE
          </span>
          <div className="flex gap-4 mt-4">
            <div className="w-1/2 flex justify-center items-center">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    className="text-gray-200"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                    r="60"
                    cx="64"
                    cy="64"
                  />
                  <circle
                    className="text-green-700"
                    strokeWidth="8"
                    stroke="currentColor"
                    strokeDasharray={2 * Math.PI * 60}
                    strokeDashoffset={(1 - 30 / 100) * 2 * Math.PI * 60}
                    strokeLinecap="round"
                    fill="transparent"
                    r="60"
                    cx="64"
                    cy="64"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-[#42794A]">
                  30%
                </div>
              </div>
            </div>

            {/* Right Box - Text Content (50%) */}
            <div className="w-1/2 flex flex-col justify-center">
              <h3 className="font-medium text-gray-900 text-lg mb-2">
                Complete your profile
              </h3>
              <ul
                className="text-sm text-gray-500 space-y-1"
                style={{ listStylePosition: "inside", paddingLeft: "3px" }}
              >
                <li>• Personal KYC</li>
                <li>• Company KYC</li>
                <li>• Onboarding details</li>
              </ul>
            </div>
          </div>

          <button className="cursor-pointer mt-6 w-full px-4 py-2 bg-[#42794A] text-white rounded hover:bg-green-700 text-sm">
            Next
          </button>
        </div>

        <div
          className="bg-white rounded-lg shadow-md border border-gray-200 w-full relative"
          style={{ padding: "15px" }}
        >
          <span className="block text-xs font-normal tracking-wider text-gray-400 uppercase mb-4">
            SCAN
          </span>

          <div className="flex gap-4">
            <div className="w-1/2 flex justify-center items-center">
              <div className="w-32 h-32 bg-gray-100 rounded flex items-center justify-center">
                <img
                  src="/images/QrCode.png"
                  alt="QR Code"
                  className="w-32 h-32"
                />
              </div>
            </div>

            <div className="w-1/2 flex flex-col justify-center">
              <h3 className="font-medium text-gray-900 text-lg mb-2">
                Order QR
              </h3>
              <ul
                className="text-sm text-gray-500 space-y-1"
                style={{ listStylePosition: "inside", paddingLeft: "3px" }}
              >
                <li>• Receive Payment</li>
                <li>• Order new QRs</li>
                <li>• Download QR</li>
              </ul>
            </div>
          </div>

          <button className="cursor-pointer mt-6 w-full px-4 py-2 bg-[#42794A] text-white rounded hover:bg-green-700 text-sm">
            View more
          </button>
        </div>

        {/* Settlement */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 w-full relative p-6">
          <div className="flex justify-between items-center mb-3">
            <div className="flex flex-col">
              <span className="block text-xs font-normal tracking-wider text-gray-400 uppercase">
                Settlement
              </span>
              <span className="text-sm font-semibold text-gray-800">
                ₹1,23,816.19
              </span>
            </div>
            <ChevronRight className="text-gray-400 w-5 h-5 cursor-not-allowed" />
          </div>

          <hr className="border-t border-gray-200 mb-3" />

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="font-medium text-gray-900">Ibrahim</span>
                <span className="text-sm text-gray-500">23 Oct, 09:15 AM</span>
              </div>
              <span className="font-semibold">+₹90</span>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="font-medium text-gray-900">Ibrahim</span>
                <span className="text-sm text-gray-500">23 Oct, 09:15 AM</span>
              </div>
              <span className="font-semibold">+₹90</span>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="font-medium text-gray-900">Ibrahim</span>
                <span className="text-sm text-gray-500">23 Oct, 09:15 AM</span>
              </div>
              <span className="font-semibold">+₹90</span>
            </div>
          </div>

          <button className="cursor-pointer mt-4 w-full px-4 py-2 bg-[#42794A] text-white rounded-lg hover:bg-green-700 text-sm">
            Settle Now
          </button>
        </div>

        {/* Total Transactions */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 w-full relative p-6">

          <div className="flex justify-between items-center mb-3">
            <div className="flex flex-col">
              <span className="block text-xs font-normal tracking-wider text-gray-400 uppercase">
                Total Transactions
              </span>
              <span className="text-sm font-semibold text-gray-800">
                ₹1,23,816.19
              </span>
            </div>
            <ChevronRight className="text-gray-400 w-5 h-5 cursor-not-allowed" />
          </div>

          <hr className="border-t border-gray-200 mb-3" />

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="font-medium text-gray-900">Ibrahim</span>
                <span className="text-sm text-gray-500">23 Oct, 09:15 AM</span>
              </div>
              <span className="font-semibold">+₹90</span>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="font-medium text-gray-900">Ibrahim</span>
                <span className="text-sm text-gray-500">23 Oct, 09:15 AM</span>
              </div>
              <span className="font-semibold">+₹90</span>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="font-medium text-gray-900">Ibrahim</span>
                <span className="text-sm text-gray-500">23 Oct, 09:15 AM</span>
              </div>
              <span className="font-semibold">+₹90</span>
            </div>
          </div>

          <button className="cursor-pointer mt-4 w-full px-4 py-2 bg-[#42794A] text-white rounded-lg hover:bg-green-700 text-sm">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
