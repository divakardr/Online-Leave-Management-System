import React from "react";

interface IndexPageProps {
  navigateTo: (page: string) => void;
}

const IndexPage: React.FC<IndexPageProps> = ({ navigateTo }) => {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Student Leave Management System</h1>
        <p className="text-xl opacity-75 mb-8">
          Streamlined leave application and approval process for students and faculty
        </p>
      </div>

      {/* Navigation Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div 
          // onClick={() => navigateTo("register")}
          className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg cursor-pointer transition-shadow border border-gray-200 dark:border-gray-700"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-semibold mb-2">Student Registration</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Register as a new student to access the leave management system
            </p>
            <button
            onClick={() => navigateTo("register")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
          >
            Register Now
          </button>
          </div>
        </div>

        <div 
          // onClick={() => navigateTo("login")}
          className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg cursor-pointer transition-shadow border border-gray-200 dark:border-gray-700"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">🔐</div>
            <h3 className="text-xl font-semibold mb-2">Student Login</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Login to apply for leave and check your application status
            </p>
            <button
            onClick={() => navigateTo("login")}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors"
          >
            Login
          </button>
          </div>
        </div>

        <div 
          // onClick={() => navigateTo("hod")}
          className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg cursor-pointer transition-shadow border border-gray-200 dark:border-gray-700"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">👨‍💼</div>
            <h3 className="text-xl font-semibold mb-2">HOD Portal</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Head of Department portal for reviewing leave applications
            </p>
            <button
            onClick={() => navigateTo("hod")}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors"
          >
            HOD Login
          </button>
          </div>
        </div>

        <div 
          // onClick={() => navigateTo("admin")}
          className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg cursor-pointer transition-shadow border border-gray-200 dark:border-gray-700"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">⚙️</div>
            <h3 className="text-xl font-semibold mb-2">Admin Portal</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Administrative portal for final leave approval and management
            </p>
            <button
            onClick={() => navigateTo("admin")}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors"
          >
            Admin Login
          </button>
          </div>
        </div>

        <div 
          // onClick={() => navigateTo("help")}
          className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg cursor-pointer transition-shadow border border-gray-200 dark:border-gray-700"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">❓</div>
            <h3 className="text-xl font-semibold mb-2">Help & Support</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Get help and contact information for faculty and staff
            </p>
            <button
            onClick={() => navigateTo("help")}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg transition-colors"
          >
            Get Help
          </button>
          </div>
        </div>
          {/* systeminfo */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="text-4xl mb-4">📊</div>
          <h3 className="text-xl font-semibold mb-2">System Info</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Learn about the leave management process and policies
          </p>
          <button
            className="w-full bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
            disabled
          >
            Coming Soon
          </button>
        </div>
      
      </div>
      

      {/* Features Section */}
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-center">System Features</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">For Students</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>• Easy online leave application</li>
              <li>• Real-time status tracking</li>
              <li>• SMS and email notifications</li>
              <li>• Leave history management</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">For Faculty & Admin</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>• Streamlined approval process</li>
              <li>• Department-wise leave management</li>
              <li>• Automated notifications</li>
              <li>• Comprehensive reporting</li>
            </ul>
          </div>
        </div>
      </div>


    <div className="mt-12 text-center">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl mb-2">1️⃣</div>
              <p className="font-semibold">Register/Login</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Create account or login</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">2️⃣</div>
              <p className="font-semibold">Apply Leave</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Submit leave application</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">3️⃣</div>
              <p className="font-semibold">HOD Review</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Department approval</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">4️⃣</div>
              <p className="font-semibold">Final Approval</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Admin decision</p>
            </div>
          </div>
        </div>
      </div>
    </div>


    













  );
};

export default IndexPage;
