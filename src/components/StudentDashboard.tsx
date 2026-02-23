import React, { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface StudentDashboardProps {
  user: any;
  onLogout: () => void;
  navigateTo: (page: string) => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, onLogout, navigateTo }) => {
  const [leaveForm, setLeaveForm] = useState({
    reason: "",
    fromDate: "",
    toDate: "",
  });

  const applyLeave = useMutation(api.leaves.applyLeave);
  const studentLeaves = useQuery(api.leaves.getStudentLeaves, { studentId: user._id });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setLeaveForm({
      ...leaveForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (new Date(leaveForm.fromDate) > new Date(leaveForm.toDate)) {
      toast.error("From date cannot be later than to date");
      return;
    }

    try {
      await applyLeave({
        studentId: user._id,
        reason: leaveForm.reason,
        fromDate: leaveForm.fromDate,
        toDate: leaveForm.toDate,
      });

      toast.success("Leave application submitted successfully!");
      setLeaveForm({ reason: "", fromDate: "", toDate: "" });
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "hod_approved":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "approved":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "Pending HOD Approval";
      case "hod_approved":
        return "Forwarded to Admin";
      case "approved":
        return "Approved";
      case "rejected":
        return "Rejected";
      default:
        return status;
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
            <p className="text-gray-600 dark:text-gray-300">
              {user.registrationNumber} | {user.department} Department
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

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Leave Application Form */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold mb-6">Apply for Leave</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Reason for Leave *</label>
              <textarea
                name="reason"
                value={leaveForm.reason}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter reason for leave..."
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">From Date *</label>
                <input
                  type="date"
                  name="fromDate"
                  value={leaveForm.fromDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">To Date *</label>
                <input
                  type="date"
                  name="toDate"
                  value={leaveForm.toDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded transition-colors"
            >
              Submit Leave Application
            </button>
          </form>
        </div>

        {/* Leave History */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold mb-6">Leave Application History</h2>
          
          {studentLeaves && studentLeaves.length > 0 ? (
            <div className="space-y-4">
              {studentLeaves.map((leave) => (
                <div key={leave._id} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <p className="font-medium">{leave.reason}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {leave.fromDate} to {leave.toDate}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Applied on: {leave.appliedDate}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(leave.status)}`}>
                      {getStatusText(leave.status)}
                    </span>
                  </div>
                  
                  {leave.hodRemark && (
                    <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900 rounded">
                      <p className="text-sm font-medium text-blue-800 dark:text-blue-200">HOD Remark:</p>
                      <p className="text-sm text-blue-700 dark:text-blue-300">{leave.hodRemark}</p>
                    </div>
                  )}
                  
                  {leave.adminRemark && (
                    <div className="mt-2 p-2 bg-green-50 dark:bg-green-900 rounded">
                      <p className="text-sm font-medium text-green-800 dark:text-green-200">Admin Remark:</p>
                      <p className="text-sm text-green-700 dark:text-green-300">{leave.adminRemark}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">No leave applications found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
