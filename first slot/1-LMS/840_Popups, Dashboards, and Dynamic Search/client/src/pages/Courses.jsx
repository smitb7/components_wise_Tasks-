import { useEffect, useState } from "react";
import API from "../api/axios";
import EnrollPopup from "../components/EnrollPopup";
import { toast } from "react-toastify";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    API.get("/courses").then((res) => setCourses(res.data));
  }, []);

  const handleSearch = async (q) => {
    const res = await API.get(`/courses/search?query=${q}`);
    setCourses(res.data);
  };

  const enroll = async () => {
    await API.post("/enroll", { courseId: selected.id });
    toast.success("Enrolled!");
    setSelected(null);
  };

  return (
    <div className="p-5">
      <input
        placeholder="Search..."
        className="border p-2 mb-4"
        onChange={(e) => handleSearch(e.target.value)}
      />

      <div className="grid grid-cols-2 gap-4">
        {courses.map((c) => (
          <div key={c.id} className="border p-3">
            <h2>{c.title}</h2>

            <video controls className="w-full h-40">
              <source src={c.videoPreview} />
            </video>

            <button
              onClick={() => setSelected(c)}
              className="bg-blue-500 text-white px-2 py-1 mt-2"
            >
              Enroll
            </button>
          </div>
        ))}
      </div>

      {selected && (
        <EnrollPopup
          course={selected}
          onClose={() => setSelected(null)}
          onConfirm={enroll}
        />
      )}
    </div>
  );
};

export default Courses;