
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const isOfficialPortal = location.pathname === "/official-login";
  const expectedRole = isOfficialPortal ? "official" : "citizen";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      setLoading(true);

      const response = await api.post("/auth/login", formData);

      const { token, user } = response.data;

      if (user.role !== expectedRole) {
        setMessage(
          isOfficialPortal
            ? "This account is not registered as an official."
            : "Please use the official login portal for this account."
        );
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      navigate(
        isOfficialPortal
          ? "/official-dashboard"
          : "/dashboard"
      );

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Login failed. Check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-blue-900">
          Civic Issue Reporter
        </h1>

        <h2 className="text-xl font-semibold mt-5">
          {isOfficialPortal ? "Official Login" : "Citizen Login"}
        </h2>

        <p className="text-gray-500 mt-2">
          {isOfficialPortal
            ? "Access the municipal complaint management portal."
            : "Login to report and track civic issues."}
        </p>

        {message && (
          <p className="mt-4 text-sm text-red-600">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="username"
              className="w-full border rounded-lg p-3"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              className="w-full border rounded-lg p-3"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white p-3 rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {!isOfficialPortal && (
          <p className="text-center mt-6 text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-blue-700 font-semibold"
            >
              Register
            </Link>
          </p>
        )}

        <div className="border-t mt-6 pt-5 text-center text-sm">
          {isOfficialPortal ? (
            <Link
              to="/login"
              className="text-blue-700 font-semibold"
            >
              Citizen Login
            </Link>
          ) : (
            <Link
              to="/official-login"
              className="text-green-700 font-semibold"
            >
              Municipal Official Login
            </Link>
          )}
        </div>

      </div>
    </div>
  );
}

export default Login;
