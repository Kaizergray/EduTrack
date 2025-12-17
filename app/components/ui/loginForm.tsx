import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, ArrowLeft } from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "~/components/ui/card";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = new URLSearchParams(location.search).get("role");

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
      <Card className="w-full max-w-sm shadow-xl rounded-2xl">

        {/* Back to Welcome */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="height-10 m-4 flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 
                    text-white shadow-lg hover:bg-blue-600 transition
                    focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Welcome Page
        </button>


        <CardHeader className="text-center pt-2">
          <CardTitle className="text-2xl font-bold">
            {role === "admin" ? "Admin Login" : "Teacher Login"}
          </CardTitle>
          <CardDescription className="text-gray-500">
            Sign in to continue to the system
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-5">

            {/* Email */}
            <div className="space-y-1">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  placeholder="byre@gmail.com"
                  required
                  className="w-full pl-9 py-2 rounded-md border focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full pl-9 pr-10 py-2 rounded-md border focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition"
          >
            Login
          </button>

          <p className="text-xs text-gray-500 text-center">
            Authorized users only
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
