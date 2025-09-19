import React, { useState } from "react";

const Dashboard = ({ setCurrentView }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const menuItems = [
    { id: 1, name: "Dashboard", icon: "📊" },
    { id: 2, name: "Question Level", icon: "❓" },
    { id: 3, name: "Question Set", icon: "📝" },
    { id: 4, name: "Addition", icon: "➕" },
    { id: 5, name: "Subtraction", icon: "➖" },
    { id: 6, name: "Multiplication", icon: "✖️" },
    { id: 7, name: "Division", icon: "➗" },
    { id: 8, name: "Settings", icon: "⚙️" },
  ];

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleMenuClick = (menuName) => {
    setActiveMenu(menuName);
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  const handleStartNow = () => {
    if (typeof setCurrentView === "function") {
      setCurrentView("levels");
    } else {
      console.error("setCurrentView is not a function");
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-30 bg-blue-800 text-white transition-all duration-300 ease-in-out ${
          isSidebarOpen
            ? "w-64 translate-x-0"
            : "w-0 md:w-16 -translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-4 flex items-center justify-between border-b border-blue-700 overflow-hidden">
          <h1
            className={`text-xl font-bold whitespace-nowrap ${
              isSidebarOpen ? "block" : "hidden"
            }`}
          >
            MathMaster Admin
          </h1>
          <div className="flex items-center">
            {/* Desktop toggle button - always visible */}
            <button
              className="hidden md:block text-white p-1 rounded hover:bg-blue-700"
              onClick={toggleSidebar}
            >
              {isSidebarOpen ? "◀" : "▶"}
            </button>
            {/* Mobile close button */}
            <button className="md:hidden" onClick={toggleSidebar}>
              ✕
            </button>
          </div>
        </div>

        <nav className="p-4 overflow-hidden">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuClick(item.name)}
                  className={`w-full text-left flex items-center p-2 rounded-lg transition-colors duration-200 ${
                    activeMenu === item.name
                      ? "bg-blue-900 text-white"
                      : "hover:bg-blue-700"
                  }`}
                  title={item.name} // Show tooltip when sidebar is collapsed
                >
                  <span className="text-lg mr-3 min-w-[24px] text-center">
                    {item.icon}
                  </span>
                  <span
                    className={`whitespace-nowrap ${
                      isSidebarOpen ? "block" : "hidden"
                    }`}
                  >
                    {item.name}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={`absolute bottom-0 w-full p-4 border-t border-blue-700 overflow-hidden ${
            isSidebarOpen ? "block" : "hidden"
          }`}
        >
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold">A</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">Admin User</p>
              <p className="text-xs text-blue-200">admin@mathmaster.com</p>
            </div>
          </div>
        </div>

        {/* Collapsed user info */}
        <div
          className={`absolute bottom-0 w-full p-4 border-t border-blue-700 ${
            isSidebarOpen ? "hidden" : "block md:block"
          }`}
        >
          <div className="flex justify-center">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">A</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white shadow-sm z-10">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center">
              {/* Mobile menu button */}
              <button
                className="md:hidden text-gray-500 mr-4"
                onClick={toggleSidebar}
              >
                ☰
              </button>
              {/* Desktop menu button - only show when sidebar is closed */}
              {!isSidebarOpen && (
                <button
                  className="hidden md:block text-gray-500 mr-4 p-1 rounded hover:bg-gray-200"
                  onClick={toggleSidebar}
                  title="Open menu"
                >
                  ☰
                </button>
              )}
              <h2 className="text-xl font-semibold text-gray-800">
                {activeMenu}
              </h2>
            </div>
            <div className="flex items-center">
              <button className="p-2 rounded-full hover:bg-gray-200">
                <svg
                  className="w-6 h-6 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  ></path>
                </svg>
              </button>
              <div className="ml-4 flex items-center">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-blue-800 font-bold">A</span>
                </div>
                <span className="ml-2 text-gray-700">Admin</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-100">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-8 mb-6 text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Welcome to I-Genius Abacus Academy India PVT. LTD
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                The New Generation Learning Technology Let's Join No.1 Abacus
                Mental Arithmetic Online Examination Platform
              </p>
              <div className="flex justify-center">
                <button
                  onClick={() => navigate("/levels")}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition duration-200"
                >
                  Start Now
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Overlay for mobile when sidebar is open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
    </div>
  );
};

export default Dashboard;
