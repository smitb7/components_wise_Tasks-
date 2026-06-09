import { useEffect, useState } from "react";
import API from "../api/axios";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [page, setPage] = useState(1);

  const fetchCourses = async () => {
    const res = await API.get(`/courses?page=${page}`);
    setCourses(res.data.courses);
  };

  useEffect(() => {
    fetchCourses();
  }, [page]);

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">Courses</h1>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {courses.map((c) => (
          <div
            key={c.id}
            className="p-4 border rounded-xl shadow hover:shadow-lg transition"
          >
            <h2 className="font-semibold text-lg">{c.title}</h2>
            <p className="text-gray-500 text-sm">
              {c.description}
            </p>

            <button className="mt-3 w-full bg-blue-500 text-white py-1 rounded">
              View
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-3 mt-6">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="px-4 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="px-4 py-1 bg-gray-200 rounded">
          Page {page}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          className="px-4 py-1 border rounded"
        >
          Next
        </button>
      </div>

    </div>
  );
};

export default Courses;