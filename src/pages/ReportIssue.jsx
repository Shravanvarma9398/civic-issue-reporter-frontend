
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import LocationPicker from "../components/LocationPicker";

function ReportIssue() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
  });

  const [location, setLocation] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  // Handle text inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Display messages
  const showMessage = (text, type = "error") => {
    setMessage(text);
    setMessageType(type);
  };

  // Get current GPS location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      showMessage("Your browser does not support GPS location.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation([
          position.coords.latitude,
          position.coords.longitude,
        ]);

        showMessage("Current location selected!", "success");
      },
      (error) => {
        console.error("GPS error:", error);
        showMessage(
          "Unable to get GPS location. Please select it on the map."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
      }
    );
  };

  // Handle camera and gallery images
  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (images.length + selectedFiles.length > 5) {
      showMessage("You can upload a maximum of 5 images.");
      e.target.value = "";
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    const invalidFile = selectedFiles.find(
      (file) =>
        !allowedTypes.includes(file.type) ||
        file.size > 5 * 1024 * 1024
    );

    if (invalidFile) {
      showMessage(
        "Only JPEG, PNG and WebP images up to 5 MB each are allowed."
      );
      e.target.value = "";
      return;
    }

    setImages((previousImages) => [
      ...previousImages,
      ...selectedFiles,
    ]);

    showMessage("Images added successfully!", "success");

    // Allow selecting the same image again if needed
    e.target.value = "";
  };

  // Remove selected image
  const removeImage = (indexToRemove) => {
    setImages((previousImages) =>
      previousImages.filter((_, index) => index !== indexToRemove)
    );
  };

  // Submit complaint
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const token = localStorage.getItem("token");

    if (!token) {
      showMessage("Please log in before submitting a complaint.");
      return;
    }

    if (!location) {
      showMessage("Please select the issue location on the map.");
      return;
    }

    if (images.length > 5) {
      showMessage("You can upload a maximum of 5 images.");
      return;
    }

    const data = new FormData();

    data.append("title", formData.title.trim());
    data.append("description", formData.description.trim());
    data.append("category", formData.category);

    data.append(
      "location",
      JSON.stringify({
        type: "Point",
        coordinates: [location[1], location[0]],
      })
    );

    images.forEach((image) => {
      data.append("images", image);
    });

    try {
      setLoading(true);
      showMessage("Submitting your complaint...", "success");

      console.log("Images selected:", images);
      console.log("Images count:", images.length);

      const response = await api.post("/complaints", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Complaint response:", response.data);
      console.log(
        "Uploaded images:",
        response.data.complaint?.images
      );

      showMessage(
        response.data.message || "Complaint submitted successfully!",
        "success"
      );

      setTimeout(() => {
        navigate("/dashboard");
      }, 1200);
    } catch (error) {
      console.error(
        "Complaint submission error:",
        error.response?.data || error
      );

      showMessage(
        error.response?.data?.message ||
          "Unable to submit complaint. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">

        <Link
          to="/dashboard"
          className="text-blue-700 font-semibold hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="bg-white rounded-2xl shadow-sm p-6 mt-5">

          <h1 className="text-2xl font-bold text-blue-900">
            Report a Civic Issue
          </h1>

          <p className="text-gray-500 mt-2">
            Help improve your locality by reporting an issue.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-6"
          >

            {/* Issue title */}
            <div>
              <label className="block font-medium mb-2">
                Issue Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                maxLength={100}
                className="w-full border rounded-lg p-3"
                placeholder="Example: Damaged road near main street"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block font-medium mb-2">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
              >
                <option value="">Select issue category</option>
                <option value="roads">Roads</option>
                <option value="garbage">Garbage</option>
                <option value="drainage">Drainage</option>
                <option value="water">Water</option>
                <option value="streetlights">Streetlights</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block font-medium mb-2">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                maxLength={1000}
                rows={4}
                className="w-full border rounded-lg p-3"
                placeholder="Describe the issue and its impact..."
              />
            </div>

            {/* Image upload */}
            <div className="space-y-3">

              <label className="block font-semibold">
                Upload Issue Photographs
              </label>

              <p className="text-sm text-gray-500">
                Maximum 5 images. Each image must be under 5 MB.
              </p>

              <div className="flex flex-wrap gap-3">

                {/* Camera */}
                <label className="cursor-pointer bg-blue-700 text-white px-4 py-3 rounded-lg hover:bg-blue-800">
                  📷 Take Photo

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    capture="environment"
                    className="hidden"
                    onChange={handleImageChange}
                    disabled={images.length >= 5}
                  />
                </label>

                {/* Gallery */}
                <label className="cursor-pointer bg-slate-700 text-white px-4 py-3 rounded-lg hover:bg-slate-800">
                  🖼️ Choose from Gallery

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    className="hidden"
                    onChange={handleImageChange}
                    disabled={images.length >= 5}
                  />
                </label>

              </div>

              {/* Selected image count */}
              <p className="text-sm font-medium text-gray-600">
                {images.length} / 5 images selected
              </p>

              {/* Image previews */}
              {images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

                  {images.map((image, index) => (
                    <div
                      key={`${image.name}-${index}`}
                      className="relative"
                    >
                      <img
                        src={URL.createObjectURL(image)}
                        alt={`Selected issue ${index + 1}`}
                        className="w-full h-36 object-cover rounded-lg border"
                      />

                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-7 h-7"
                        aria-label={`Remove image ${index + 1}`}
                      >
                        ×
                      </button>
                    </div>
                  ))}

                </div>
              )}

            </div>

            {/* Location */}
            <div>
              <h2 className="font-semibold text-lg mb-2">
                Issue Location
              </h2>

              <button
                type="button"
                onClick={getCurrentLocation}
                className="bg-blue-700 text-white px-5 py-3 rounded-lg mb-4 hover:bg-blue-800"
              >
                Use My Current Location
              </button>

              <p className="text-sm text-gray-500 mb-3">
                Or click on the map to select the exact issue location.
              </p>

              <LocationPicker
                location={location}
                onLocationSelect={setLocation}
              />

              {location && (
                <p className="text-sm text-green-700 mt-3">
                  Location selected:{" "}
                  {location[0].toFixed(6)},{" "}
                  {location[1].toFixed(6)}
                </p>
              )}
            </div>

            {/* Message */}
            {message && (
              <p
                className={`text-sm ${
                  messageType === "success"
                    ? "text-green-700"
                    : "text-red-600"
                }`}
              >
                {message}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 text-white p-3 rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Complaint"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default ReportIssue;
