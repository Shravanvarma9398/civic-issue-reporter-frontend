
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await api.get("/complaints/my-complaints", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = response.data;

        const complaintList = Array.isArray(data)
          ? data
          : data.complaints || data.data?.complaints || data.data || [];

        setComplaints(complaintList);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your complaints."
        );

        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, [navigate]);

  const stats = [
    {
      title: "Total Complaints",
      value: complaints.length,
      color: "text-blue-700",
    },
    {
      title: "Pending",
      value: complaints.filter((c) => c.status === "pending").length,
      color: "text-orange-600",
    },
    {
      title: "In Progress",
      value: complaints.filter((c) => c.status === "in-progress").length,
      color: "text-purple-600",
    },
    {
      title: "Resolved",
      value: complaints.filter((c) => c.status === "resolved").length,
      color: "text-green-600",
    },
  ];

  const recentComplaints = [...complaints]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    )
    .slice(0, 3);

  const getStatusStyle = (status) => {
    const styles = {
      pending: "bg-orange-100 text-orange-700",
      "in-progress": "bg-purple-100 text-purple-700",
      resolved: "bg-green-100 text-green-700",
      rejected: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-900">
          Civic Issue Reporter
        </h1>

        <div className="flex items-center gap-4">
          <span className="text-gray-600 hidden sm:block">
            {user?.name}
          </span>

          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              Welcome, {user?.name || "Citizen"}!
            </h2>

            <p className="text-gray-500 mt-2">
              Help make your locality cleaner and safer.
            </p>
          </div>

          <Link
            to="/report-issue"
            className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold text-center hover:bg-blue-800"
          >
            + Report an Issue
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 rounded-xl shadow-sm"
            >
              <p className="text-gray-500">{item.title}</p>

              <h3 className={`text-3xl font-bold mt-3 ${item.color}`}>
                {loading ? "..." : item.value}
              </h3>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-slate-800">
              Recent Complaints
            </h3>

            <Link
              to="/my-complaints"
              className="text-blue-700 font-semibold"
            >
              View All →
            </Link>
          </div>

          {loading ? (
            <p className="text-center py-10 text-gray-500">
              Loading complaints...
            </p>
          ) : error ? (
            <p className="text-center py-10 text-red-600">
              {error}
            </p>
          ) : recentComplaints.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">
                You haven't submitted any complaints yet.
              </p>

              <Link
                to="/report-issue"
                className="inline-block mt-4 text-blue-700 font-semibold"
              >
                Report your first issue →
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {recentComplaints.map((complaint) => (
                <div
                  key={complaint._id}
                  className="border rounded-lg p-4 flex flex-col sm:flex-row justify-between gap-3"
                >
                  <div>
                    <h4 className="font-semibold text-slate-800">
                      {complaint.title}
                    </h4>

                    <p className="text-sm text-gray-500 mt-1">
                      {complaint.category}
                    </p>

                    <p className="text-xs text-gray-400 mt-2">
                      {complaint.createdAt
                        ? new Date(complaint.createdAt).toLocaleDateString()
                        : "Date unavailable"}
                    </p>
                  </div>

                  <div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                        complaint.status
                      )}`}
                    >
                      {complaint.status?.replace("-", " ") || "Unknown"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6">
          <Link
            to="/my-complaints"
            className="border border-blue-700 text-blue-700 px-6 py-3 rounded-lg font-semibold inline-block"
          >
            My Complaints
          </Link>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
