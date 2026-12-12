import express from "express";
import cors from "cors";
import compression from "compression";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { BLOG_POSTS, TESTIMONIALS } from "./data.js";
import {
  analyzeAtsScore,
  calculateSalary,
  analyzeJobMatch,
  generateAssistantReply,
} from "./tools.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const DATA_DIR = path.join(ROOT_DIR, "data");
const CONTACTS_FILE = path.join(DATA_DIR, "contacts.json");

const PORT = Number(process.env.PORT) || 7091;
const HOST = process.env.HOST || "0.0.0.0";

const app = express();
app.use(cors());
app.use(compression());
app.use(express.json({ limit: "2mb" }));

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "meridiotalent", port: PORT });
});

// Blog posts
app.get("/api/blog/posts", (_req, res) => {
  res.json({ posts: BLOG_POSTS });
});

// Testimonials
app.get("/api/testimonials", (_req, res) => {
  res.json({ testimonials: TESTIMONIALS });
});

// Contact form submission
app.post("/api/contact", (req, res) => {
  const { name, email, phone = "", visa_status = "", message } = req.body || {};
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res
      .status(400)
      .json({ detail: "Name, email, and message are required." });
  }

  const entry = {
    id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim(),
    email: email.trim(),
    phone: String(phone).trim(),
    visa_status: String(visa_status).trim(),
    message: message.trim(),
    created_at: new Date().toISOString(),
  };

  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    let list = [];
    if (fs.existsSync(CONTACTS_FILE)) {
      list = JSON.parse(fs.readFileSync(CONTACTS_FILE, "utf8"));
    }
    list.push(entry);
    fs.writeFileSync(CONTACTS_FILE, JSON.stringify(list, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save contact lead:", err);
  }

  return res.status(201).json({
    status: "ok",
    id: entry.id,
    message: "Consultation request received.",
  });
});

// AI Tool: ATS Resume Checker
app.post("/api/tools/ats-score", (req, res) => {
  const { resume_text = "", target_role = "Senior Software Engineer" } = req.body || {};
  if (String(resume_text).trim().length < 40) {
    return res
      .status(400)
      .json({ detail: "Please provide at least 40 characters of resume text." });
  }
  const result = analyzeAtsScore(resume_text, target_role);
  return res.json(result);
});

// AI Tool: Salary Calculator
app.post("/api/tools/salary", (req, res) => {
  const { role, years_experience, location, skills } = req.body || {};
  if (!role || !String(role).trim()) {
    return res.status(400).json({ detail: "Target role is required." });
  }
  const result = calculateSalary({ role, years_experience, location, skills });
  return res.json(result);
});

// AI Tool: Job Match Analyzer
app.post("/api/tools/job-match", (req, res) => {
  const { resume_text = "", job_description = "" } = req.body || {};
  if (String(resume_text).trim().length < 30 || String(job_description).trim().length < 30) {
    return res
      .status(400)
      .json({ detail: "Please provide both resume text and job description." });
  }
  const result = analyzeJobMatch(resume_text, job_description);
  return res.json(result);
});

// AI Assistant Streaming Chat
app.post("/api/assistant/chat", async (req, res) => {
  const { message = "" } = req.body || {};
  const reply = generateAssistantReply(String(message));

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Transfer-Encoding", "chunked");

  const tokens = reply.split(/(\s+)/);
  for (const token of tokens) {
    if (res.writableEnded) break;
    res.write(token);
    await new Promise((r) => setTimeout(r, 12));
  }
  res.end();
});

// Serve static frontend build
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR, { maxAge: "1d" }));
  app.get("*", (req, res) => {
    if (req.path.startsWith("/api/")) {
      return res.status(404).json({ detail: "API endpoint not found" });
    }
    return res.sendFile(path.join(DIST_DIR, "index.html"));
  });
} else {
  app.get("/", (_req, res) => {
    res.status(503).send("Frontend build not found. Run `npm run build` first.");
  });
}

app.listen(PORT, HOST, () => {
  console.log(`Meridio Talent server listening on http://${HOST}:${PORT}`);
});
