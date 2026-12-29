
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import demoApi from "../services/demoApi";

function DemoOfficialLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      setLoading(true);

      const response = await demoApi.post("/auth/login", formData);
      const { token, user } = response.data;

      if (user.role !== "official") {
        setMessage("This account is not registered as a demo official.");
        return;
      }

      localStorage.setItem("demoToken", token);
      localStorage.setItem("demoUser", JSON.stringify(user));

      navigate("/demo-official-dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Login failed. Check your demo credentials."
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
          Demo Official Login
        </h2>

        <p className="text-gray-500 mt-2">
          Access the demonstration dashboard using sample data.
        </p>

        {message && (
          <p className="mt-4 text-sm text-red-600">{message}</p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
              className="w-full border rounded-lg p-3"
              placeholder="Enter demo official email"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
              className="w-full border rounded-lg p-3"
              placeholder="Enter demo password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 text-white p-3 rounded-lg font-semibold hover:bg-green-800 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Enter Demo Dashboard"}
          </button>
        </form>

        <div className="border-t mt-6 pt-5 text-center text-sm">
          <Link to="/" className="text-blue-700 font-semibold">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DemoOfficialLogin;
