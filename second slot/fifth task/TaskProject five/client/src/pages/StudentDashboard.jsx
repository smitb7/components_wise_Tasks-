import { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";
import socket from "../socket";

function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [activeSection, setActiveSection] = useState("courses");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loadingCourseId, setLoadingCourseId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (document.getElementById("razorpay-checkout-js")) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.id = "razorpay-checkout-js";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const fetchCourses = async () => {
    try {
      const { data } = await API.get("/courses?sort=newest");
      setCourses(data);
    } catch (error) {
      toast.error("Failed to fetch courses");
    }
  };

  const fetchMyEnrollments = async () => {
    try {
      const { data } = await API.get("/enrollments/me");
      setEnrollments(data);
    } catch (error) {
      toast.error("Failed to fetch your enrollments");
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchMyEnrollments();
  }, []);

  useEffect(() => {
    socket.on("newEnrollment", () => {
      fetchMyEnrollments();
    });

    socket.on("orderPaid", () => {
      fetchMyEnrollments();
    });

    return () => {
      socket.off("newEnrollment");
      socket.off("orderPaid");
    };
  }, []);

  const enrolledCourseIds = useMemo(() => {
    return new Set(
      enrollments.map((enrollment) => {
        if (typeof enrollment.course === "string") {
          return enrollment.course;
        }
        return enrollment.course?._id;
      })
    );
  }, [enrollments]);

  const handleBuyCourse = async (course) => {
    try {
      setLoadingCourseId(course._id);

      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        toast.error("Razorpay SDK failed to load");
        return;
      }

      const { data } = await API.post("/orders/create-razorpay-order", {
        studentId: user._id,
        courseId: course._id,
        amount: course.price,
      });

      const options = {
        key: data.key,
        amount: data.razorpayOrder.amount,
        currency: data.razorpayOrder.currency,
        name: "BrainyBeam Courses",
        description: course.title,
        order_id: data.razorpayOrder.id,
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#2563eb",
        },
        handler: async (response) => {
          try {
            await API.post("/orders/verify-payment", response);

            toast.success("Payment successful");
            fetchCourses();
            fetchMyEnrollments();
          } catch (error) {
            toast.error(
              error.response?.data?.message || "Payment verification failed"
            );
          }
        },
        modal: {
          ondismiss: () => {
            toast("Payment cancelled");
          },
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to start payment"
      );
    } finally {
      setLoadingCourseId(null);
    }
  };

  const logoutHandler = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const activeCourses = courses.filter((course) => course.isActive);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* MOBILE TOPBAR */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-blue-400">Student Panel</h1>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="space-y-1"
        >
          <div className="w-6 h-1 bg-white rounded"></div>
          <div className="w-6 h-1 bg-white rounded"></div>
          <div className="w-6 h-1 bg-white rounded"></div>
        </button>
      </div>

      {/* SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        ></div>
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed md:static top-0 left-0 h-full w-72 bg-slate-900 border-r border-slate-800 p-6 z-50 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <h1 className="text-3xl font-bold text-blue-400 mb-10 mt-10 md:mt-0">
          Student Panel
        </h1>

        <div className="space-y-4">
          <button
            onClick={() => {
              setActiveSection("courses");
              setSidebarOpen(false);
            }}
            className={`w-full p-3 rounded-xl transition-all duration-300 ${
              activeSection === "courses"
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            Courses
          </button>

          <button
            onClick={() => {
              setActiveSection("enrollments");
              setSidebarOpen(false);
            }}
            className={`w-full p-3 rounded-xl transition-all duration-300 ${
              activeSection === "enrollments"
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            My Enrollments
          </button>

          <button
            onClick={logoutHandler}
            className="w-full bg-red-600 hover:bg-red-700 transition-all duration-300 p-3 rounded-xl mt-10"
          >
            Logout
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-4 md:p-8 overflow-y-auto mt-20 md:mt-0">
        {/* WELCOME CARD */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl mb-10 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Welcome, {user?.name}
          </h2>

          <p className="text-slate-400 text-lg">
            Logged in as:{" "}
            <span className="capitalize text-blue-400">{user?.role}</span>
          </p>
        </div>

        {/* COURSES */}
        {activeSection === "courses" && (
          <div>
            <h3 className="text-2xl font-semibold mb-6">Available Courses</h3>

            {activeCourses.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {activeCourses.map((course) => {
                  const alreadyEnrolled = enrolledCourseIds.has(course._id);

                  return (
                    <div
                      key={course._id}
                      className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <h4 className="text-2xl font-bold text-blue-400">
                          {course.title}
                        </h4>

                        <span className="px-3 py-1 rounded-full text-sm bg-green-600">
                          Active
                        </span>
                      </div>

                      <p className="text-slate-400 mb-5">
                        {course.description}
                      </p>

                      <div className="flex items-center justify-between mb-5">
                        <span className="text-green-400 font-semibold text-lg">
                          ₹ {course.price}
                        </span>

                        <span className="text-slate-500 text-sm">
                          Enrolled: {course.enrolledStudentsCount || 0}
                        </span>
                      </div>

                      {alreadyEnrolled ? (
                        <button
                          disabled
                          className="w-full py-3 rounded-xl font-semibold bg-slate-700 cursor-not-allowed"
                        >
                          Enrolled
                        </button>
                      ) : (
                        <button
                          onClick={() => handleBuyCourse(course)}
                          disabled={loadingCourseId === course._id}
                          className="w-full py-3 rounded-xl font-semibold bg-blue-600 hover:bg-blue-700 transition-all"
                        >
                          {loadingCourseId === course._id
                            ? "Opening Checkout..."
                            : "Buy Course"}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-slate-400">No active courses found</p>
            )}
          </div>
        )}

        {/* ENROLLMENTS */}
        {activeSection === "enrollments" && (
          <div>
            <h3 className="text-2xl font-semibold mb-6">My Enrollments</h3>

            {enrollments.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {enrollments.map((enrollment) => (
                  <div
                    key={enrollment._id}
                    className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg"
                  >
                    <h4 className="text-2xl font-bold text-blue-400 mb-3">
                      {enrollment.course?.title || "Course"}
                    </h4>

                    <p className="text-slate-400">
                      {enrollment.course?.description || ""}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-green-400 font-semibold">
                        Status: {enrollment.status || "enrolled"}
                      </span>

                      <span className="text-slate-500 text-sm">
                        {enrollment.createdAt
                          ? new Date(enrollment.createdAt).toLocaleDateString()
                          : ""}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-400">No enrollments yet</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;