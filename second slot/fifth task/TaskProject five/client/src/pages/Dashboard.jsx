import { useEffect, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";
import socket from "../socket";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [orders, setOrders] = useState([]);
  const [courses, setCourses] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [sortBy, setSortBy] = useState("newest");
  const [analytics, setAnalytics] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    completedPayments: 0,
    failedPayments: 0,
  });

  const [categoryForm, setCategoryForm] = useState({
    name: "",
    description: "",
  });

  const [activeSection, setActiveSection] = useState("students");
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

  // FETCH ANALYTICS
  const fetchAnalytics = async () => {
    try {
      const { data } = await API.get("/orders/analytics");
      setAnalytics(data);
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH COURSES
  const fetchCourses = async (sort = sortBy) => {
    try {
      const { data } = await API.get(`/courses?sort=${sort}`);
      setCourses(data);
    } catch (error) {
      toast.error("Failed to fetch courses");
    }
  };

  // TOGGLE COURSE STATUS
  const toggleCourseStatus = async (id) => {
    try {
      await API.patch(`/courses/${id}/toggle`);
      toast.success("Course status updated");
      fetchCourses();
    } catch (error) {
      toast.error("Failed to update course");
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

  // FETCH CATEGORIES
  const fetchCategories = async () => {
    try {
      const { data } = await API.get("/categories");
      setCategories(data);
    } catch (error) {
      toast.error("Failed to fetch categories");
    }
  };

  // CREATE CATEGORY
  const createCategory = async (e) => {
    e.preventDefault();

    try {
      await API.post("/categories", categoryForm);
      toast.success("Category created");

      setCategoryForm({
        name: "",
        description: "",
      });

      fetchCategories();
    } catch (error) {
      toast.error("Failed to create category");
    }
  };

  // DELETE CATEGORY
  const deleteCategory = async (id) => {
    try {
      await API.delete(`/categories/${id}`);
      toast.success("Category deleted");
      fetchCategories();
    } catch (error) {
      toast.error("Failed to delete category");
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchOrders();
    fetchCourses(sortBy);
    fetchFeedbacks();
    fetchCategories();
    fetchAnalytics();
  }, [sortBy]);

  // REAL-TIME SOCKET EVENTS
  useEffect(() => {
    socket.on("newEnrollment", () => {
      fetchStudents();
      fetchCourses();
      toast.success("New enrollment received");
    });

    socket.on("newOrder", () => {
      fetchOrders();
      fetchAnalytics();
      toast.success("New order received");
    });

    socket.on("orderPaid", () => {
      fetchOrders();
      fetchAnalytics();
      toast.success("Payment completed");
    });

    return () => {
      socket.off("newEnrollment");
      socket.off("newOrder");
      socket.off("orderPaid");
    };
  }, []);

  // LOGOUT
  const logoutHandler = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* MOBILE TOPBAR */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-blue-400">
          {user?.role === "admin" ? "Admin Panel" : "Student Panel"}
        </h1>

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
          {user?.role === "admin" ? "Admin Panel" : "Student Panel"}
        </h1>

        <div className="space-y-4">
          <button
            onClick={() => {
              setActiveSection("students");
              setSidebarOpen(false);
            }}
            className={`w-full p-3 rounded-xl transition-all duration-300 ${
              activeSection === "students"
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            Students
          </button>

          <button
            onClick={() => {
              setActiveSection("orders");
              setSidebarOpen(false);
            }}
            className={`w-full p-3 rounded-xl transition-all duration-300 ${
              activeSection === "orders"
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            Orders
          </button>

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
              setActiveSection("analytics");
              setSidebarOpen(false);
            }}
            className={`w-full p-3 rounded-xl transition-all duration-300 ${
              activeSection === "analytics"
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            Analytics
          </button>

          <button
            onClick={() => {
              setActiveSection("categories");
              setSidebarOpen(false);
            }}
            className={`w-full p-3 rounded-xl transition-all duration-300 ${
              activeSection === "categories"
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            Categories
          </button>

          <button
            onClick={() => {
              setActiveSection("feedbacks");
              setSidebarOpen(false);
            }}
            className={`w-full p-3 rounded-xl transition-all duration-300 ${
              activeSection === "feedbacks"
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            Feedbacks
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

        {/* ANALYTICS */}
        {activeSection === "analytics" && (
          <div>
            <h3 className="text-2xl font-semibold mb-6">Payment Analytics</h3>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                <h4 className="text-slate-400">Revenue</h4>
                <p className="text-3xl font-bold text-green-400 mt-2">
                  ₹ {analytics.totalRevenue}
                </p>
              </div>

              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                <h4 className="text-slate-400">Orders</h4>
                <p className="text-3xl font-bold text-blue-400 mt-2">
                  {analytics.totalOrders}
                </p>
              </div>

              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                <h4 className="text-slate-400">Successful</h4>
                <p className="text-3xl font-bold text-green-400 mt-2">
                  {analytics.completedPayments}
                </p>
              </div>

              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                <h4 className="text-slate-400">Failed</h4>
                <p className="text-3xl font-bold text-red-400 mt-2">
                  {analytics.failedPayments}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STUDENTS */}
        {activeSection === "students" && (
          <div>
            <h3 className="text-2xl font-semibold mb-6">Students</h3>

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
                    <tr key={student._id} className="border-t border-slate-800">
                      <td className="p-4">{student.name}</td>
                      <td className="p-4">{student.email}</td>
                      <td className="p-4 capitalize">{student.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS */}
        {activeSection === "orders" && (
          <div>
            <h3 className="text-2xl font-semibold mb-6">Orders</h3>

            <div className="grid md:grid-cols-2 gap-6">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl"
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
          </div>
        )}

        {/* COURSES */}
        {activeSection === "courses" && (
          <div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <h3 className="text-2xl font-semibold">Courses</h3>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="mt-3 md:mt-0 bg-slate-800 border border-slate-700 px-4 py-2 rounded-xl"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="priceLow">Price Low → High</option>
                <option value="priceHigh">Price High → Low</option>
                <option value="popular">Most Enrolled</option>
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {courses.map((course) => (
                <div
                  key={course._id}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="text-2xl font-bold text-blue-400">
                      {course.title}
                    </h4>

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        course.isActive ? "bg-green-600" : "bg-red-600"
                      }`}
                    >
                      {course.isActive ? "Active" : "Disabled"}
                    </span>
                  </div>

                  <p className="text-slate-400 mb-5">{course.description}</p>

                  <div className="flex items-center justify-between mb-5">
                    <span className="text-green-400 font-semibold text-lg">
                      ₹ {course.price}
                    </span>

                    <span className="text-slate-500 text-sm">
                      Enrolled: {course.enrolledStudentsCount || 0}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleCourseStatus(course._id)}
                    className={`w-full py-3 rounded-xl font-semibold transition-all ${
                      course.isActive
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {course.isActive ? "Disable Course" : "Enable Course"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CATEGORIES */}
        {activeSection === "categories" && (
          <div>
            <h3 className="text-2xl font-semibold mb-6">Categories</h3>

            <form
              onSubmit={createCategory}
              className="bg-slate-900 border border-slate-800 p-6 rounded-2xl mb-8"
            >
              <div className="grid md:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Category Name"
                  value={categoryForm.name}
                  onChange={(e) =>
                    setCategoryForm({
                      ...categoryForm,
                      name: e.target.value,
                    })
                  }
                  className="bg-slate-800 border border-slate-700 p-3 rounded-xl outline-none"
                  required
                />

                <input
                  type="text"
                  placeholder="Description"
                  value={categoryForm.description}
                  onChange={(e) =>
                    setCategoryForm({
                      ...categoryForm,
                      description: e.target.value,
                    })
                  }
                  className="bg-slate-800 border border-slate-700 p-3 rounded-xl outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="mt-5 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
              >
                Add Category
              </button>
            </form>

            <div className="grid md:grid-cols-2 gap-6">
              {categories.map((category) => (
                <div
                  key={category._id}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl"
                >
                  <h4 className="text-2xl font-bold text-blue-400 mb-3">
                    {category.name}
                  </h4>

                  <p className="text-slate-400 mb-5">{category.description}</p>

                  <button
                    onClick={() => deleteCategory(category._id)}
                    className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-xl"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FEEDBACKS */}
        {activeSection === "feedbacks" && (
          <div>
            <h3 className="text-2xl font-semibold mb-6">Feedbacks</h3>

            <div className="grid md:grid-cols-2 gap-6">
              {feedbacks.map((feedback) => (
                <div
                  key={feedback._id}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl"
                >
                  <h4 className="text-xl font-semibold mb-2">
                    {feedback.student?.name || "Student"}
                  </h4>

                  <p className="text-slate-400 mt-3">{feedback.comment}</p>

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
          </div>
        )}
      </div>  
    </div>
  );
}

export default Dashboard;