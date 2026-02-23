import React, { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import img from "./assests/1661667966977.jpg"

interface HelpPageProps {
  navigateTo: (page: string) => void;
}

const HelpPage: React.FC<HelpPageProps> = ({ navigateTo }) => {
  const [selectedDepartment, setSelectedDepartment] = useState("CSE");
  
  const allStaff = useQuery(api.help.getAllStaff);
  const departmentStaff = useQuery(api.help.getStaffByDepartment, { department: selectedDepartment });

  const departments = ["CSE", "CYBER", "ECE", "EEE", "AI&DS","MECH"];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Help & Support</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Contact information for faculty and administrative support
        </p>
      </div>

      {/* Principal Information */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 mb-8">
        <h2 className="text-2xl font-bold mb-4 text-center">Principal's Office</h2>
        <div className="text-center">
          <div className="mb-4">
            <img
              src="/src/assests/1661667966977.jpg"
              alt="Principal"
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-xl font-semibold">Dr. S Lakshmi</h3>
            <p className="text-gray-600 dark:text-gray-300">Principal</p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-medium">📞 Phone</p>
              <p className="text-gray-600 dark:text-gray-300">+91 9876543200</p>
            </div>
            <div>
              <p className="font-medium">📧 Email</p>
              <p className="text-gray-600 dark:text-gray-300">principal@techuniversity.edu</p>
            </div>
            <div>
              <p className="font-medium">🏢 Office</p>
              <p className="text-gray-600 dark:text-gray-300">Admin Block, Room 101</p>
            </div>
          </div>
        </div>
      </div>

      {/* Department Information */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-6">Department Information</h2>
        
        {/* Department Selector */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`px-4 py-2 rounded transition-colors ${
                  selectedDepartment === dept
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Department Staff */}
        {departmentStaff && departmentStaff.length > 0 ? (
          <div>
            <h3 className="text-xl font-semibold mb-4">{selectedDepartment} Department Faculty</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {departmentStaff.map((staff, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                  <div className="text-center">
                    <img
                      src={staff.image}
                      alt={staff.name}
                      className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"></img>


                    <h4 className="font-semibold">{staff.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{staff.position}</p>
                    <p className="text-sm">
                      <span className="font-medium">📞 </span>
                      {staff.contact}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">Loading department information...</p>
          </div>
        )}
      </div>

      {/* Additional Help Information */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold mb-4">📋 Leave Application Process</h3>
          <ol className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
            <li>1. Register/Login to the system</li>
            <li>2. Fill out the leave application form</li>
            <li>3. Submit application (HOD will be notified)</li>
            <li>4. HOD reviews and forwards to Admin</li>
            <li>5. Admin makes final approval/rejection</li>
            <li>6. Student receives notification of decision</li>
          </ol>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold mb-4">🆘 Technical Support</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-medium">IT Help Desk</p>
              <p className="text-gray-600 dark:text-gray-300">📞 +91 9876543299</p>
              <p className="text-gray-600 dark:text-gray-300">📧 support@svctuniversity.edu</p>
            </div>
            <div>
              <p className="font-medium">Office Hours</p>
              <p className="text-gray-600 dark:text-gray-300">Monday - Friday: 9:00 AM - 5:00 PM</p>
              <p className="text-gray-600 dark:text-gray-300">Saturday: 9:00 AM - 1:00 PM</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold mb-4">📞 Emergency Contacts</h3>
          <div className="space-y-2 text-sm">
            <p><strong>Security:</strong> +91 9876543298</p>
            <p><strong>Medical Emergency:</strong> +91 9876543297</p>
            <p><strong>Campus Transport:</strong> +91 9876543296</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold mb-4">📍 Campus Location</h3>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            <p>Svct University</p>
            <p>Post Taluk, B.H.B Nagar, Sriperumbudur to Oragadam Highway Road Vadakal,Village,Pondur, Sriperumbudur, Tamil Nadu 602118</p>
            <p>Education City, State 12345</p>
            <p className="mt-2">
              <strong>Main Office:</strong> +91 9876543201
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
