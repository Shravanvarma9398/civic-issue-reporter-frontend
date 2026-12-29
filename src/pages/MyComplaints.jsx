
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ComplaintMap from "../components/ComplaintMap";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please log in to view your complaints.");
          return;
        }

        const response = await api.get("/complaints/my-complaints", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("FULL API RESPONSE:", response.data);

console.log(
  "COMPLAINT IMAGES:",
  response.data.complaints?.map((complaint) => complaint.images)
);

        const data = response.data;

        const complaintList = Array.isArray(data)
          ? data
          : Array.isArray(data.complaints)
          ? data.complaints
          : Array.isArray(data.data)
          ? data.data
          : Array.isArray(data.data?.complaints)
          ? data.data.complaints
          : [];

        setComplaints(complaintList);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load your complaints."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  const statusStyles = {
    pending: "bg-yellow-100 text-yellow-800",
    "in-progress": "bg-blue-100 text-blue-800",
    resolved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
  };

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading complaints...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto">

        <Link
          to="/dashboard"
          className="text-blue-700 font-semibold"
        >
          ← Back to Dashboard
        </Link>

        <div className="flex flex-wrap justify-between items-center gap-4 mt-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-blue-900">
              My Complaints
            </h1>
            <p className="text-gray-500 mt-2">
              Track the civic issues you have reported.
            </p>
          </div>

          <Link
            to="/report-issue"
            className="bg-blue-700 text-white px-5 py-3 rounded-lg hover:bg-blue-800"
          >
            + Report Issue
          </Link>
        </div>

        {error && (
          <p className="bg-red-100 text-red-700 p-4 rounded-lg">
            {error}
          </p>
        )}

        {!error && complaints.length === 0 && (
          <div className="bg-white rounded-xl p-10 text-center">
            <h2 className="text-xl font-semibold">
              No complaints yet
            </h2>
            <p className="text-gray-500 mt-2">
              Your submitted complaints will appear here.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {complaints.map((complaint) => (
            <div
              key={complaint._id}
              className="bg-white rounded-xl shadow-sm p-5"
            >

              {/* Complaint Images */}
              {complaint.images?.length > 0 && (
                <div className="mb-5">
                  <h3 className="font-semibold mb-2">
                    Issue Photographs
                  </h3>

                  <div className="grid grid-cols-2 gap-2">
                    {complaint.images.map((image, index) => (
                      image.url && (
                        <img
                          key={image.publicId || index}
                          src={image.url}
                          alt={`Complaint ${index + 1}`}
                          className="w-full h-40 object-cover rounded-lg"
                        />
                      )
                    ))}
                  </div>
                </div>
              )}

              {/* Title and Status */}
              <div className="flex justify-between items-start gap-3">
                <h2 className="text-lg font-bold text-slate-800">
                  {complaint.title}
                </h2>

                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    statusStyles[complaint.status] ||
                    "bg-gray-100 text-gray-700"
                  }`}
                >
                  {complaint.status || "pending"}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-600 mt-3">
                {complaint.description}
              </p>

              {/* Complaint Details */}
              <div className="mt-4 text-sm text-gray-500 space-y-1">
                <p>
                  Category: {complaint.category}
                </p>

                <p>
                  Reported:{" "}
                  {complaint.createdAt
                    ? new Date(complaint.createdAt).toLocaleDateString()
                    : "Not available"}
                </p>
              </div>

              {/* Location Map */}
              <div className="mt-5">
                <h3 className="font-semibold text-slate-800 mb-2">
                  Issue Location
                </h3>

                <ComplaintMap location={complaint.location} />

                {complaint.location?.coordinates?.length === 2 && (
                  <p className="text-xs text-gray-500 mt-2">
                    Latitude: {complaint.location.coordinates[1].toFixed(6)}
                    <br />
                    Longitude: {complaint.location.coordinates[0].toFixed(6)}
                  </p>
                )}
              </div>

              {/* Complaint ID */}
              <p className="text-xs text-gray-400 mt-4 break-all">
                Complaint ID: {complaint._id}
              </p>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyComplaints;
