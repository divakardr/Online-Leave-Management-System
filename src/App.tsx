import React, { useState, useEffect } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { Toaster, toast } from "sonner";
import Footer from "./components/Footer";
import IndexPage from "./components/IndexPage";
import RegisterPage from "./components/RegisterPage";
import LoginPage from "./components/LoginPage";
import StudentDashboard from "./components/StudentDashboard";
import HODPage from "./components/HODPage";
import AdminPage from "./components/AdminPage";
import HelpPage from "./components/HelpPage";
import img from "./assests/college-logo.png"

export default function App() {
  const [currentPage, setCurrentPage] = useState("index");
  const [theme, setTheme] = useState("dark");
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userType, setUserType] = useState<string | null>(null); // "student", "hod", "admin"

  const initializeSystem = useMutation(api.auth_system.initializeSystem);

  useEffect(() => {
    // Initialize system on first load
    initializeSystem().catch(() => {
      // System already initialized
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const navigateTo = (page: string) => {
    setCurrentPage(page);
  };

  const handleLogin = (user: any, type: string) => {
    setCurrentUser(user);
    setUserType(type);
    if (type === "student") {
      setCurrentPage("student-dashboard");
    } else if (type === "hod") {
      setCurrentPage("hod-dashboard");
    } else if (type === "admin") {
      setCurrentPage("admin-dashboard");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUserType(null);
    setCurrentPage("index");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "register":
        return <RegisterPage navigateTo={navigateTo} />;
      case "login":
        return <LoginPage navigateTo={navigateTo} onLogin={handleLogin} />;
      case "student-dashboard":
        return <StudentDashboard user={currentUser} onLogout={handleLogout} navigateTo={navigateTo} />;
      case "hod":
        return <HODPage navigateTo={navigateTo} onLogin={handleLogin} />;
      case "hod-dashboard":
        return <HODPage user={currentUser} onLogout={handleLogout} navigateTo={navigateTo} isDashboard={true} />;
      case "admin":
        return <AdminPage navigateTo={navigateTo} onLogin={handleLogin} />;
      case "admin-dashboard":
        return <AdminPage user={currentUser} onLogout={handleLogout} navigateTo={navigateTo} isDashboard={true} />;
      case "help":
        return <HelpPage navigateTo={navigateTo} />;
      default:
        return <IndexPage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className={`min-h-screen ${theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}>
      {/* Header */}
      <header className={`sticky top-0 z-10 ${theme === "dark" ? "bg-gray-800" : "bg-white"} shadow-md`}>
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <img 
              src="/src/assests/college-logo.png" 
              alt="College Logo" 
              className="w-12 h-12 rounded-full"
            />
            <div>
              <h1 className="text-xl font-bold">SRI VENKATESWARAA COLLEGE OF TECHNOLOGY</h1>
              <p className="text-sm opacity-75">Excellence in Education</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {currentPage !== "index" && (
              <button
                onClick={() => navigateTo("index")}
                className={`px-4 py-2 rounded ${theme === "dark" ? "bg-blue-600 hover:bg-blue-700" : "bg-blue-500 hover:bg-blue-600"} text-white transition-colors`}
              >
                Home
              </button>
            )}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded ${theme === "dark" ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"} transition-colors`}
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {renderPage()}
      </main>

      {/* Footer */}
     <footer className="bg-gray-800 dark:bg-gray-900 text-white py-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-lg font-semibold mb-4" >SVCT College</h3>
                        <p className="text-gray-300">
                            Excellence in Education, Innovation in Technology
                        </p>
                        <p className="text-gray-300 mt-2">
                            📍 Post Taluk, B.H.B Nagar, Sriperumbudur to Oragadam Highway Road Vadakal,Village,Pondur, Sriperumbudur, Tamil Nadu 602118
                        </p>
                        <p className="text-gray-300">
                            📞 +91 1234567890
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-gray-300">
                            <li>📚 Academic Programs</li>
                            <li>👥 Faculty</li>
                            <li>🎓 Admissions</li>
                            <li>📞 Contact Us</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
                        <div className="flex space-x-4 text-gray-300">
                            <span>📘 Facebook</span>
                            <span>🐦 Twitter</span>
                            <span>💼 LinkedIn</span>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-300">
                    <p>&copy; 2026 svct College. All rights reserved.</p>
                </div>
            </div>
        </footer>
      <Toaster />
    </div>
  );
}
