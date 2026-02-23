import React, { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface LoginPageProps {
  navigateTo: (page: string) => void;
  onLogin: (user: any, type: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ navigateTo, onLogin }) => {
  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });
  const [step, setStep] = useState(1); // 1: login form, 2: OTP verification
  const [otp, setOtp] = useState("");
  const [studentId, setStudentId] = useState<any>("");
  const [generatedOtp, setGeneratedOtp] = useState("");

  const loginStudent = useMutation(api.students.loginStudent);
  const verifyLoginOTP = useMutation(api.students.verifyLoginOTP);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const result = await loginStudent({
        identifier: formData.identifier,
        password: formData.password,
      });

      setStudentId(result.studentId);
      setGeneratedOtp(result.otp);
      setStep(2);
      toast.success("Login successful! Please verify OTP sent to your email.");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleOTPVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const result = await verifyLoginOTP({
        studentId: studentId,
        otp: otp,
      });
      
      toast.success("Login verified successfully!");
      onLogin(result.student, "student");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  if (step === 2) {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold mb-6 text-center">Verify Login OTP</h2>
          <p className="text-center mb-6 text-gray-600 dark:text-gray-300">
            We've sent an OTP to your registered email. Please enter it below to complete login.
          </p>
          {/* <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900 rounded border">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Demo OTP:</strong> {generatedOtp}
            </p>
          </div> */}

          
          <form onSubmit={handleOTPVerification}>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Enter OTP</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded transition-colors"
            >
              Verify & Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-center">Student Login</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email or Registration Number</label>
            <input
              type="text"
              name="identifier"
              value={formData.identifier}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter email or registration number"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded transition-colors"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 dark:text-gray-300">
            Don't have an account?{" "}
            <button
              onClick={() => navigateTo("register")}
              className="text-blue-500 hover:text-blue-600 font-medium"
            >
              Register here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
