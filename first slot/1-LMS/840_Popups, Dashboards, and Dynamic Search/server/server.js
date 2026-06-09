const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

//  Dummy Data 

const courses = [
  {
    id: 1,
    title: "React Basics",
    description: "Learn React",
    price: 999,
    videoPreview: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 2,
    title: "Node.js",
    description: "Learn Backend",
    price: 799,
    videoPreview: "https://www.w3schools.com/html/movie.mp4",
  },
];

const users = [
  { id: 1, name: "John", email: "john@gmail.com" },
  { id: 2, name: "Jane", email: "jane@gmail.com" },
];

let enrollments = [];

//  APIs 

// Get all courses
app.get("/courses", (req, res) => {
  res.json(courses);
});

// Search courses
app.get("/courses/search", (req, res) => {
  const { query } = req.query;

  const filtered = courses.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );

  res.json(filtered);
});

// Enroll
app.post("/enroll", (req, res) => {
  const { courseId } = req.body;

  enrollments.push({ courseId });

  res.json({ message: "Enrolled successfully" });
});

// Get users (Admin)
app.get("/users", (req, res) => {
  res.json(users);
});

app.listen(8080, () => console.log("Server running"));




// testing URL's 
// 1. http://localhost:5173/           (preview with course name and search)
// 2. http://localhost:5173/admin      (Get the data )
// 3. http://localhost:8080/courses/search?query=react         (search query testing for react course)
// 4. http://localhost:8080/courses/search?query=node           (search query testing for Node.js course)
// 5.http://localhost:8080/users                                (get users)

