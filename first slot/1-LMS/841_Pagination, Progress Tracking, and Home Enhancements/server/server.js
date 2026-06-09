const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Dummy Courses (10+ for pagination)
const courses = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  title: `Course ${i + 1}`,
  description: "Sample course",
}));

// Progress Data
let progressData = {};

//  Pagination API
app.get("/courses", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 6;

  const start = (page - 1) * limit;
  const end = start + limit;

  const paginated = courses.slice(start, end);

  res.json({
    courses: paginated,
    total: courses.length,
    page,
  });
});

//  Update Progress
app.post("/progress", (req, res) => {
  const { courseId, progress } = req.body;

  progressData[courseId] = progress;

  res.json({ message: "Progress updated" });
});

// Get Progress
app.get("/progress", (req, res) => {
  res.json(progressData);
});

app.listen(8080, () => console.log("Task2 Server running"));




// testing URL - http://localhost:5173/

