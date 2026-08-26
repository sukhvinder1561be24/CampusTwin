const express = require("express");
const cors = require("cors");
const path = require("path");

const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const lostFoundRoutes = require("./routes/lostFoundRoutes");
const eventClubRoutes = require("./routes/eventClubRoutes");
const complaintStudyGroupRoutes = require("./routes/complaintStudyGroupRoutes");
const skillConfessionRoutes = require("./routes/skillConfessionRoutes");
const placementRoutes = require("./routes/placementRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const campusAchievementRoutes = require("./routes/campusAchievementRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const chatRoutes = require("./routes/chatRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Chapter 14 — uploaded files (product images, complaint attachments, etc.)
// are served statically from /uploads once multer saves them there.
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Serves the Phase 1 interface demo (public/index.html) at the server root,
// so visiting http://localhost:5000 shows the actual UI instead of plain
// text. This is the SAME file as the standalone demo — it still works with
// mock data by default; nothing here requires the API to be wired up.
app.use(express.static(path.join(__dirname, "public")));

// Chapter 1 — basic health check, useful to confirm the API (not just the
// static file server) is up
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Chapter 2
app.use("/api/auth", authRoutes);
// Chapter 3
app.use("/api/users", userRoutes);
// Chapter 4
app.use("/api/products", productRoutes);
// Chapter 5
app.use("/api/lostfound", lostFoundRoutes);
// Chapter 6 (events + clubs share one router)
app.use("/api", eventClubRoutes);
// Chapter 7 (complaints + study groups share one router)
app.use("/api", complaintStudyGroupRoutes);
// Chapter 8 (skills + confessions share one router)
app.use("/api", skillConfessionRoutes);
// Chapter 9
app.use("/api/chat", chatRoutes);
// Chapter 10
app.use("/api/placements", placementRoutes);
// Chapter 11
app.use("/api/attendance", attendanceRoutes);
// Chapter 12 (campus locations + achievements share one router)
app.use("/api/campus", campusAchievementRoutes);
// Chapter 13
app.use("/api/analytics", analyticsRoutes);
// Chapter 14 — file uploads
app.use("/api/uploads", uploadRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
