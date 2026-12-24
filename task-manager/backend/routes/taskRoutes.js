import express from "express";
import Task from "../models/Task.js";
import auth from "../middleware/auth.js";

const router = express.Router();
router.use(auth);

router.get("/", async (req, res) => {
  const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json(tasks);
});

router.post("/", async (req, res) => {
  const title = req.body?.title?.trim();
  if (!title) return res.status(400).json({ message: "Task likhein" });
  const task = await Task.create({ title, user: req.userId });
  res.status(201).json(task);
});

router.put("/:id", async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    { done: req.body?.done },
    { returnDocument: "after" }
  );
  res.json(task);
});

router.delete("/:id", async (req, res) => {
  await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
  res.json({ message: "Delete ho gaya" });
});

export default router;