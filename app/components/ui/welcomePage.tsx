import { useNavigate } from "react-router-dom";
import { Button } from "./button";
import { Shield, User } from "lucide-react";

export function WelcomePage() {
  const navigate = useNavigate();
  return <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Select User Role
        </h1>
        <p className="text-gray-500 mb-6">
          Choose how you want to log in
        </p>

        <div className="space-y-4">
          {/* Teacher */}
          <button
            onClick={() => navigate("/login?role=teacher")}
            className="w-full flex items-center gap-3 p-4 border rounded-xl
                       hover:bg-blue-50 hover:border-blue-500 transition"
          >
            <User className="h-6 w-6 text-blue-600" />
            <span className="font-medium text-gray-700">
              Teacher Login
            </span>
          </button>

          {/* Admin */}
          <button
            onClick={() => navigate("/login?role=admin")}
            className="w-full flex items-center gap-3 p-4 border rounded-xl
                       hover:bg-purple-50 hover:border-purple-500 transition"
          >
            <Shield className="h-6 w-6 text-purple-600" />
            <span className="font-medium text-gray-700">
              Admin Login
            </span>
          </button>
        </div>
      </div>
    </div>
}