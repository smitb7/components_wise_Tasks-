import { useEffect, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [orders, setOrders] = useState([]);
  const [courses, setCourses] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);

  const [activeSection, setActiveSection] = useState("students");

  const user = JSON.parse(localStorage.getItem("user"));

  // FETCH STUDENTS
  const fetchStudents = async () => {
    try {
      const { data } = await API.get("/admin/students");
      setStudents(data);
    } catch (error) {
      toast.error("Failed to fetch students");
    }
  };

  // FETCH ORDERS
  const fetchOrders = async () => {
    try {
      const { data } = await API.get("/orders");
      setOrders(data);
    } catch (error) {
      toast.error("Failed to fetch orders");
    }
  };

  // FETCH COURSES
  const fetchCourses = async () => {
    try {
      const { data } = await API.get("/courses");
      setCourses(data);
    } catch (error) {
      toast.error("Failed to fetch courses");
    }
  };

  // FETCH FEEDBACKS
  const fetchFeedbacks = async () => {
    try {
      const { data } = await API.get("/feedbacks");
      setFeedbacks(data);
    } catch (error) {
      toast.error("Failed to fetch feedbacks");
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchOrders();
    fetchCourses();
    fetchFeedbacks();
  }, []);

  // LOGOUT
  const logoutHandler = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col md:flex-row">

      {/* SIDEBAR */}
      <div className="w-full md:w-72 bg-slate-900 border-r border-slate-800 p-6">

        <h1 className="text-3xl font-bold text-blue-400 mb-10">
          {user?.role === "admin"
            ? "Admin Panel"
            : "Student Panel"}
        </h1>

        <div className="space-y-4">

          {/* STUDENTS BUTTON */}
          <button
            onClick={() => setActiveSection("students")}
            className={`w-full p-3 rounded-xl transition-all duration-300 ${
              activeSection === "students"
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            Students
          </button>

          {/* ORDERS BUTTON */}
          <button
            onClick={() => setActiveSection("orders")}
            className={`w-full p-3 rounded-xl transition-all duration-300 ${
              activeSection === "orders"
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            Orders
          </button>

          {/* COURSES BUTTON */}
          <button
            onClick={() => setActiveSection("courses")}
            className={`w-full p-3 rounded-xl transition-all duration-300 ${
              activeSection === "courses"
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            Courses
          </button>

          {/* FEEDBACK BUTTON */}
          <button
            onClick={() => setActiveSection("feedbacks")}
            className={`w-full p-3 rounded-xl transition-all duration-300 ${
              activeSection === "feedbacks"
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            Feedbacks
          </button>

          {/* LOGOUT */}
          <button
            onClick={logoutHandler}
            className="w-full bg-red-600 hover:bg-red-700 transition-all duration-300 p-3 rounded-xl mt-10"
          >
            Logout
          </button>

        </div>
      </div>


      {/* MAIN CONTENT */}
      <div className="flex-1 p-4 md:p-8 overflow-y-auto">

        {/* WELCOME CARD */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl mb-10 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Welcome, {user?.name}
          </h2>

          <p className="text-slate-400 text-lg">
            Logged in as:{" "}
            <span className="capitalize text-blue-400">
              {user?.role}
            </span>
          </p>
        </div>


        {/* STUDENTS SECTION */}
        {activeSection === "students" && (
          <div className="mb-14">

            <h3 className="text-2xl font-semibold mb-6">
              Students
            </h3>

            {students.length > 0 ? (
              <div className="overflow-x-auto rounded-2xl border border-slate-800">

                <table className="w-full">

                  <thead className="bg-slate-900">
                    <tr>
                      <th className="p-4 text-left">Name</th>
                      <th className="p-4 text-left">Email</th>
                      <th className="p-4 text-left">Role</th>
                    </tr>
                  </thead>

                  <tbody>
                    {students.map((student) => (
                      <tr
                        key={student._id}
                        className="border-t border-slate-800 hover:bg-slate-900/50 transition-all"
                      >
                        <td className="p-4">{student.name}</td>
                        <td className="p-4">{student.email}</td>
                        <td className="p-4 capitalize">
                          {student.role}
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>

              </div>
            ) : (
              <p className="text-slate-400">
                No students found
              </p>
            )}
          </div>
        )}


        {/* ORDERS SECTION */}
        {activeSection === "orders" && (
          <div className="mb-14">

            <h3 className="text-2xl font-semibold mb-6">
              Orders
            </h3>

            {orders.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">

                {orders.map((order) => (
                  <div
                    key={order._id}
                    className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition-all"
                  >
                    <h4 className="text-2xl font-bold text-blue-400 mb-3">
                      {order.course?.title || "Course"}
                    </h4>

                    <p className="text-slate-300">
                      Student: {order.student?.name || "N/A"}
                    </p>

                    <p className="text-slate-300 mt-2">
                      Amount: ₹ {order.amount}
                    </p>

                    <span className="inline-block mt-5 bg-green-600 px-4 py-1 rounded-full text-sm">
                      {order.status}
                    </span>
                  </div>
                ))}

              </div>
            ) : (
              <p className="text-slate-400">
                No orders found
              </p>
            )}
          </div>
        )}


        {/* COURSES SECTION */}
        {activeSection === "courses" && (
          <div className="mb-14">

            <h3 className="text-2xl font-semibold mb-6">
              Courses
            </h3>

            {courses.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">

                {courses.map((course) => (
                  <div
                    key={course._id}
                    className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition-all"
                  >
                    <h4 className="text-2xl font-bold text-blue-400 mb-3">
                      {course.title}
                    </h4>

                    <p className="text-slate-400 mb-4">
                      {course.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-green-400 font-semibold text-lg">
                        ₹ {course.price}
                      </span>

                      <span className="text-slate-500 text-sm">
                        Enrolled: {course.enrolledStudentsCount || 0}
                      </span>
                    </div>
                  </div>
                ))}

              </div>
            ) : (
              <p className="text-slate-400">
                No courses found
              </p>
            )}
          </div>
        )}


        {/* FEEDBACKS SECTION */}
        {activeSection === "feedbacks" && (
          <div>

            <h3 className="text-2xl font-semibold mb-6">
              Feedbacks
            </h3>

            {feedbacks.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">

                {feedbacks.map((feedback) => (
                  <div
                    key={feedback._id}
                    className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition-all"
                  >
                    <h4 className="text-xl font-semibold mb-2">
                      {feedback.student?.name || "Student"}
                    </h4>

                    <p className="text-slate-400 mt-3">
                      {feedback.comment}
                    </p>

                    <div className="mt-5 flex items-center justify-between">

                      <span className="text-yellow-400 font-semibold">
                        ⭐ {feedback.rating}/5
                      </span>

                      <span className="text-sm text-slate-500">
                        {feedback.course?.title || "Course"}
                      </span>

                    </div>
                  </div>
                ))}

              </div>
            ) : (
              <p className="text-slate-400">
                No feedbacks found
              </p>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;