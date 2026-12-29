
import { Link } from "react-router-dom";
import {
  Camera,
  ClipboardCheck,
  MapPin,
  ArrowRight,
  Building2,
  ShieldCheck,
} from "lucide-react";

function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-2">
            <Building2 className="text-blue-700" size={30} />
            <span className="text-xl font-bold">
              Civic Issue Reporter
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-5">
            <a href="#about" className="hover:text-blue-700">
              About
            </a>

            <a href="#how-it-works" className="hover:text-blue-700">
              How It Works
            </a>

            <Link to="/login" className="text-blue-700 font-semibold">
              Citizen Login
            </Link>

            <Link
              to="/official-login"
              className="bg-blue-700 text-white px-4 py-2.5 rounded-lg hover:bg-blue-800"
            >
              Official Login
            </Link>

            <Link
              to="/demo-official-login"
              className="bg-green-700 text-white px-4 py-2.5 rounded-lg hover:bg-green-800"
            >
              View Live Demo
            </Link>
          </div>

          <Link
            to="/login"
            className="sm:hidden bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Login
          </Link>

        </div>
      </nav>

      {/* Demo Access Notice */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex gap-3 items-start">
          <ShieldCheck className="text-amber-700 mt-1 shrink-0" size={22} />

          <div>
            <h2 className="font-bold text-amber-900">
              Project Demonstration Notice
            </h2>

            <p className="text-sm text-amber-800 mt-1 leading-relaxed">
              This is a demonstration version of Civic Issue Reporter,
              created for project presentation and evaluation.
              The demo portal uses sample data. Access to the actual
              official dashboard is restricted to the project creator.
              This platform is not an official government website.
            </p>
          </div>
        </div>
      </section>

      {/* Interviewer Demo Access */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-green-50 border border-green-200 rounded-2xl p-6">

            <h2 className="text-2xl font-bold text-green-900">
              Interviewer Demo Access
            </h2>

            <p className="text-gray-600 mt-2">
              Explore the municipal official dashboard using our
              demonstration account and sample complaints.
            </p>

            <div className="mt-5 space-y-3">
              <p>
                <strong>Demo Email:</strong>{" "}
                demo.official@civicapp.com
              </p>

              <p>
                <strong>Demo Password:</strong>{" "}
               shravanvarma@123
              </p>
            </div>

            <Link
              to="/demo-official-login"
              className="inline-block mt-5 bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800"
            >
              Open Demo Dashboard
            </Link>

            <p className="text-xs text-gray-500 mt-4">
              Sample data only. Changes made in this demo may be
              visible to other visitors. This is not an official
              government portal.
            </p>

          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Building Better Communities
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Your Voice.
              <span className="text-blue-700"> Your Community.</span>
              <br />
              A Better Tomorrow.
            </h1>

            <p className="text-slate-600 text-lg mt-6 leading-relaxed">
              Report civic issues in your locality, share photographs
              and locations, and track complaint progress through
              one simple platform connecting citizens and municipal
              authorities.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/register"
                className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 flex items-center gap-2"
              >
                Get Started
                <ArrowRight size={18} />
              </Link>

              <a
                href="#project-video"
                className="border border-slate-300 px-6 py-3 rounded-lg font-semibold hover:bg-slate-100"
              >
                Watch Project Video
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Camera size={19} className="text-blue-700" />
                Photo Reporting
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={19} className="text-blue-700" />
                Location Tracking
              </div>

              <div className="flex items-center gap-2">
                <ClipboardCheck size={19} className="text-blue-700" />
                Status Updates
              </div>
            </div>
          </div>

          {/* Project Video */}
          <div id="project-video" className="scroll-mt-24">
            <div className="bg-white p-3 rounded-2xl shadow-xl border border-slate-200">

              <video
                className="w-full max-h-[620px] object-contain rounded-xl bg-black"
                controls
                playsInline
                preload="metadata"
              >
                <source
                  src="/videos/civic-issue-reporter.mp4"
                  type="video/mp4"
                />
                Your browser does not support video playback.
              </video>

              <div className="px-3 py-4">
                <h2 className="text-xl font-bold">
                  Discover Civic Issue Reporter
                </h2>

                <p className="text-slate-500 text-sm mt-1">
                  See how citizens report issues and how municipal
                  officials review and update complaints.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold">
            Why Civic Issue Reporter?
          </h2>

          <p className="text-slate-600 mt-4 leading-relaxed">
            Civic problems affect the everyday lives of people.
            Our platform provides a digital way for citizens to
            report local issues and for municipal officials to
            review complaints and update their progress.
          </p>

        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-12">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center">
              <Camera size={38} className="mx-auto text-blue-700" />
              <h3 className="text-xl font-bold mt-5">
                1. Report an Issue
              </h3>
              <p className="text-slate-600 mt-3">
                Citizens submit complaints with descriptions,
                photographs and location details.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center">
              <ClipboardCheck size={38} className="mx-auto text-blue-700" />
              <h3 className="text-xl font-bold mt-5">
                2. Official Review
              </h3>
              <p className="text-slate-600 mt-3">
                Municipal officials review complaints and
                update their status through the dashboard.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center">
              <MapPin size={38} className="mx-auto text-blue-700" />
              <h3 className="text-xl font-bold mt-5">
                3. Track Progress
              </h3>
              <p className="text-slate-600 mt-3">
                Citizens revisit their complaints to see
                the latest available status.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Login Options */}
      <section className="bg-blue-950 text-white py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold">
            Be Part of a Better Community
          </h2>

          <p className="text-blue-100 mt-4">
            Choose your portal to continue.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">

            <Link
              to="/login"
              className="bg-white text-blue-950 px-7 py-3 rounded-lg font-semibold hover:bg-blue-100"
            >
              Citizen Login
            </Link>

            <Link
              to="/official-login"
              className="border border-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-900"
            >
              Municipal Official Login
            </Link>

            <Link
              to="/demo-official-login"
              className="bg-green-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-green-700"
            >
              Explore Live Demo
            </Link>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300 py-6">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="font-semibold">
            Civic Issue Reporter
          </p>

          <p className="text-sm mt-2">
            Your Voice. Your Community. A Better Tomorrow.
          </p>

          <p className="text-xs text-slate-500 mt-4">
            © {new Date().getFullYear()} Civic Issue Reporter.
            Built to support better communities.
          </p>

        </div>
      </footer>

    </div>
  );
}

export default Landing;
