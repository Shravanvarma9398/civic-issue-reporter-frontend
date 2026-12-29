
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import demoApi from "../services/demoApi";
import ComplaintMap from "../components/ComplaintMap";

function DemoOfficialDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("demoUser") || "null");
  const token = localStorage.getItem("demoToken");

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [filter, setFilter] = useState("all");

  // Fetch demo complaints
  const fetchComplaints = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await demoApi.get("/complaints/official/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = response.data;

      const complaintList = Array.isArray(data)
        ? data
        : Array.isArray(data.complaints)
        ? data.complaints
        : Array.isArray(data.data?.complaints)
        ? data.data.complaints
        : [];

      setComplaints(complaintList);
    } catch (err) {
      console.error("Fetch demo complaints error:", err);

      if (err.response?.status === 401 || err.response?.status === 403) {
        setError("You are not authorized to access the demo dashboard.");
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to load demo complaints. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token || user?.role !== "official") {
      navigate("/demo-official-login");
      return;
    }

    fetchComplaints();
  }, []);

  // Update demo complaint status
  const handleStatusChange = async (complaintId, newStatus) => {
    try {
      setUpdatingId(complaintId);
      setError("");

      await demoApi.patch(
        `/complaints/${complaintId}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComplaints((previousComplaints) =>
        previousComplaints.map((complaint) =>
          complaint._id === complaintId
            ? { ...complaint, status: newStatus }
            : complaint
        )
      );
    } catch (err) {
      console.error("Demo status update error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to update demo complaint status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Demo logout
  const handleLogout = () => {
    localStorage.removeItem("demoToken");
    localStorage.removeItem("demoUser");
    navigate("/demo-official-login");
  };

  // Dashboard statistics
  const totalComplaints = complaints.length;

  const pendingCount = complaints.filter(
    (complaint) => complaint.status === "pending"
  ).length;

  const inProgressCount = complaints.filter(
    (complaint) => complaint.status === "in-progress"
  ).length;

  const resolvedCount = complaints.filter(
    (complaint) => complaint.status === "resolved"
  ).length;

  // Filter complaints
  const filteredComplaints =
    filter === "all"
      ? complaints
      : complaints.filter((complaint) => complaint.status === filter);

  // Status styling
  const getStatusStyle = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "in-progress":
        return "bg-blue-100 text-blue-800";
      case "resolved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-blue-900">
              Demo Municipal Official Dashboard
            </h1>

            <p className="mt-2 text-gray-600">
              Welcome, {user?.name || "Demo Official"}!
            </p>

            <p className="mt-1 text-sm text-green-700 font-medium">
              Demonstration environment — sample data only
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={fetchComplaints}
              disabled={loading}
              className="bg-white border px-4 py-2 rounded-lg hover:bg-gray-50"
            >
              Refresh
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-gray-500">Total Complaints</p>
            <h2 className="text-3xl font-bold mt-2">{totalComplaints}</h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-gray-500">Pending</p>
            <h2 className="text-3xl font-bold text-yellow-600 mt-2">
              {pendingCount}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-gray-500">In Progress</p>
            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {inProgressCount}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-gray-500">Resolved</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {resolvedCount}
            </h2>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Complaints section */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold text-gray-800">
              Sample Citizen Complaints
            </h2>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border rounded-lg p-2"
            >
              <option value="all">All Complaints</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {loading ? (
            <p className="text-center py-10 text-gray-500">
              Loading demo complaints...
            </p>
          ) : filteredComplaints.length === 0 ? (
            <p className="text-center py-10 text-gray-500">
              No demo complaints found.
            </p>
          ) : (
            <div className="space-y-6">
              {filteredComplaints.map((complaint) => (
                <div
                  key={complaint._id}
                  className="border rounded-xl p-4 sm:p-5"
                >
                  <div className="flex flex-col sm:flex-row justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {complaint.title}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Category: {complaint.category}
                      </p>

                      <p className="text-xs text-gray-400 mt-1 break-all">
                        Complaint ID: {complaint._id}
                      </p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold h-fit ${getStatusStyle(
                        complaint.status
                      )}`}
                    >
                      {complaint.status}
                    </span>
                  </div>

                  <p className="text-gray-700 mt-4">
                    {complaint.description}
                  </p>

                  {/* Citizen details */}
                  <div className="mt-3 text-sm text-gray-600">
                    <p>
                      Reported by:{" "}
                      {complaint.reportedBy?.name || "Demo Citizen"}
                    </p>

                    <p>
                      Reported on:{" "}
                      {complaint.createdAt
                        ? new Date(complaint.createdAt).toLocaleString()
                        : "Not available"}
                    </p>
                  </div>

                  {/* Complaint images */}
                  {complaint.images?.length > 0 && (
                    <div className="mt-5">
                      <h4 className="font-semibold mb-3">
                        Issue Photographs
                      </h4>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                        {complaint.images.map((image, index) =>
                          image.url ? (
                            <a
                              key={image.publicId || index}
                              href={image.url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <img
                                src={image.url}
                                alt={`Demo complaint ${index + 1}`}
                                className="w-full h-32 object-cover rounded-lg border"
                              />
                            </a>
                          ) : null
                        )}
                      </div>
                    </div>
                  )}

                  {/* Complaint location */}
                  {complaint.location && (
                    <div className="mt-5">
                      <h4 className="font-semibold mb-3">
                        Issue Location
                      </h4>

                      <ComplaintMap location={complaint.location} />
                    </div>
                  )}

                  {/* Update status */}
                  <div className="mt-5 pt-4 border-t">
                    <label className="block font-semibold mb-2">
                      Update Demo Complaint Status
                    </label>

                    <select
                      value={complaint.status}
                      disabled={updatingId === complaint._id}
                      onChange={(e) =>
                        handleStatusChange(complaint._id, e.target.value)
                      }
                      className="w-full sm:w-64 border rounded-lg p-3 disabled:opacity-50"
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="rejected">Rejected</option>
                    </select>

                    {updatingId === complaint._id && (
                      <p className="text-sm text-blue-600 mt-2">
                        Updating status...
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DemoOfficialDashboard;
