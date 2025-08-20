import { useState } from "react";
import { Copy, Download, Share2, ChevronRight, ChevronDown } from "lucide-react";

const qrDataActive = [
  { qr: "/images/QrCode.png", code: "Q201946579", desc: "All marketing sales", ms: "MS1903041155331648980231", terminal: 1 },
  { qr: "/images/QrCode.png", code: "Q201946580", desc: "All marketing sales", ms: "MS1903041155331648980232", terminal: 2 },
  { qr: "/images/QrCode.png", code: "Q201946581", desc: "All marketing sales", ms: "MS1903041155331648980233", terminal: 3 },
  { qr: "/images/QrCode.png", code: "Q201946582", desc: "All marketing sales", ms: "MS1903041155331648980234", terminal: 4 },
];

const qrDataRequest = [
  { qr: "/images/QrCode.png", name: "All Marketing Sales", address: "45, Bharathi Nagar, VOC Port Authority, Tuticorin, 628004.", requested: "26.04.2025", status: "QR Request Accepted" },
  { qr: "/images/QrCode.png", name: "All Marketing Sales", address: "45, Bharathi Nagar, VOC Port Authority, Tuticorin, 628004.", requested: "26.04.2025", status: "QR Request Accepted" },
  { qr: "/images/QrCode.png", name: "All Marketing Sales", address: "45, Bharathi Nagar, VOC Port Authority, Tuticorin, 628004.", requested: "26.04.2025", status: "QR Request Accepted" },
];

export default function ManageQR() {
  const [activeTab, setActiveTab] = useState("active");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("9876543210#qpay");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 p-4 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-semibold tracking-wider">Manage QR/POS</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Box */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 flex flex-col items-center text-center">
          <div className="w-[80%] h-[70%] flex items-center justify-center mb-4 text-6xl">
            <img className="w-[80%] h-[70%]" src="/images/QrCode.png" alt="" />
          </div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-gray-700 font-medium">UPI ID: 9876543210@qpay</span>
            <button
              onClick={handleCopy}
              className="p-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
          <p>Ibrahim Mohammedali</p>
          {copied && <span className="text-green-600 text-sm mb-2">Copied!</span>}
          <div className="grid grid-cols-2 gap-4 mt-4 w-full">
            <button className="flex items-center justify-center gap-2 border border-gray-200 text-black px-4 py-2 rounded cursor-pointer">
              <Download className="w-4 h-4" /> Download
            </button>
            <button className="flex items-center justify-center gap-2 border border-gray-200 text-black px-4 py-2 rounded cursor-pointer">
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </div>

        {/* Right Box */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 flex flex-col">
          {/* Toggle */}
          <div className="flex border-b mb-4">
            <button
              onClick={() => setActiveTab("active")}
              className={`flex-1 py-2 ${activeTab === "active" ? "border-b-2 border-green-600 font-semibold text-green-600" : "text-gray-500"}`}
            >
              Active QR Codes
            </button>
            <button
              onClick={() => setActiveTab("request")}
              className={`flex-1 py-2 ${activeTab === "request" ? "border-b-2 border-green-600 font-semibold text-green-600" : "text-gray-500"}`}
            >
              QR Code Request
            </button>
          </div>

          {/* List Items */}
          <div className="space-y-4 flex-1 overflow-y-auto">
            {activeTab === "active" &&
              qrDataActive.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 border border-gray-200 rounded">
                  <img src={item.qr} alt="" className="h-12 w-12"/>
                  <div className="flex-1 ml-2 text-left">
                    <div>{item.code}</div>
                    <div className="text-sm text-gray-600">{item.desc}</div>
                    <div className="text-xs text-gray-500 font-light">{item.ms}</div>
                    <div className="text-xs text-gray-500">Terminal {item.terminal}</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              ))}

            {activeTab === "request" &&
              qrDataRequest.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 border border-gray-200 rounded">
                  <img src={item.qr} alt="" className="h-12 w-12"/>
                  <div className="flex-1 ml-2 text-left">
                    <div>{item.name}</div>
                    <div className="text-sm text-gray-600">{item.address}</div>
                    <div className="text-xs text-gray-500 font-light">Requested on {item.requested}</div>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      {item.status} <ChevronDown className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </div>
              ))}
          </div>

          {/* Request More Button */}
          <button className="mt-4 w-full px-4 py-2 bg-[#42794A] text-white rounded hover:bg-green-700 text-sm">
            Request More QR Code
          </button>
        </div>
      </div>
    </div>
  );
}
