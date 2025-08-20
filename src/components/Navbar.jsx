import { useApp } from "../context/AppProvider.jsx";

export default function Navbar() {
  const { toggleSidebar } = useApp();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between p-3 md:p-4">

        {/* Left section - Sidebar Toggle + Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleSidebar}
            className="md:hidden inline-flex items-center rounded-xl px-3 py-2 border hover:bg-gray-50 transition"
            aria-label="Toggle sidebar"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <img src="/Logo.png" alt="App Logo" className="h-8 w-auto" />
        </div>

        {/* Right section - Profile */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            <img src="/images/profileImg.png" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm text-gray-500">Hello,</span>
            <span className="font-medium text-gray-700">manikkam</span>
          </div>
        </div>
      </div>
    </header>
  );
}
