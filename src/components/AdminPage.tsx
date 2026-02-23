import React, { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface AdminPageProps {
  navigateTo: (page: string) => void;
  onLogin?: (user: any, type: string) => void;
  user?: any;
  onLogout?: () => void;
  isDashboard?: boolean;
}

const AdminPage: React.FC<AdminPageProps> = ({ navigateTo, onLogin, user, onLogout, isDashboard }) => {
  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
  });
  const [selectedLeave, setSelectedLeave] = useState<any>(null);
  const [adminRemark, setAdminRemark] = useState("");

  const loginAdmin = useMutation(api.auth_system.loginAdmin);
  const adminProcessLeave = useMutation(api.leaves.adminProcessLeave);
  const hodApprovedLeaves = useQuery(
    api.leaves.getHODApprovedLeaves,
    isDashboard ? {} : "skip"
  );

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const result = await loginAdmin({
        username: loginForm.username,
        password: loginForm.password,
      });

      toast.success("Login successful!");
      onLogin?.(result.admin, "admin");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleProcessLeave = async (action: "approved" | "rejected") => {
    if (!selectedLeave) return;

    try {
      await adminProcessLeave({
        leaveId: selectedLeave._id,
        action: action,
        adminRemark: adminRemark,
      });

      toast.success(`Leave ${action} successfully!`);
      setSelectedLeave(null);
      setAdminRemark("");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  if (!isDashboard) {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
          
          {/* <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900 rounded border">
            <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Demo Credentials:</h3>
            <div className="text-sm text-blue-700 dark:text-blue-300">
              <p><strong>Username:</strong> admin</p>
              <p><strong>Password:</strong> admin123</p>
            </div>
          </div> */}
          
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Username</label>
              <input
                type="text"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter admin username"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded transition-colors"
            >
              Login as Admin
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-300">
              {user?.name} | System Administrator
            </p>
          </div>
          <button
            onClick={onLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* HOD Approved Leave Applications */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold mb-6">Leave Applications for Final Approval</h2>
        
        {hodApprovedLeaves && hodApprovedLeaves.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-600">
                  <th className="text-left p-3">Student Name</th>
                  <th className="text-left p-3">Reason</th>
                  <th className="text-left p-3">HOD Remark</th>
                  <th className="text-left p-3">Dates</th>
                  <th className="text-left p-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {hodApprovedLeaves.map((leave) => (
                  <tr key={leave._id} className="border-b border-gray-100 dark:border-gray-700">
                    <td className="p-3">
                      <div>
                        <p className="font-medium">{leave.studentName}</p>
                        <p className="text-sm text-gray-500">{leave.registrationNumber}</p>
                        <p className="text-sm text-gray-500">{leave.department}</p>
                      </div>
                    </td>
                    <td className="p-3">{leave.reason}</td>
                    <td className="p-3">
                      <div className="text-sm bg-blue-50 dark:bg-blue-900 p-2 rounded">
                        {leave.hodRemark}
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="text-sm">
                        <p>From: {leave.fromDate}</p>
                        <p>To: {leave.toDate}</p>
                      </div>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => setSelectedLeave(leave)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">No leave applications pending final approval</p>
          </div>
        )}
      </div>

      {/* Review Modal */}
      {selectedLeave && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
            <h3 className="text-lg font-bold mb-4">Final Leave Approval</h3>
            
            <div className="space-y-3 mb-4">
              <p><strong>Student:</strong> {selectedLeave.studentName}</p>
              <p><strong>Registration:</strong> {selectedLeave.registrationNumber}</p>
              <p><strong>Department:</strong> {selectedLeave.department}</p>
              <p><strong>Reason:</strong> {selectedLeave.reason}</p>
              <p><strong>Duration:</strong> {selectedLeave.fromDate} to {selectedLeave.toDate}</p>
              <div className="bg-blue-50 dark:bg-blue-900 p-2 rounded">
                <p className="text-sm font-medium">HOD Remark:</p>
                <p className="text-sm">{selectedLeave.hodRemark}</p>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Admin Remark (Optional)</label>
              <textarea
                value={adminRemark}
                onChange={(e) => setAdminRemark(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your remarks..."
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => handleProcessLeave("approved")}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded transition-colors"
              >
                Approve
              </button>
              <button
                onClick={() => handleProcessLeave("rejected")}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition-colors"
              >
                Reject
              </button>
              <button
                onClick={() => {
                  setSelectedLeave(null);
                  setAdminRemark("");
                }}
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
