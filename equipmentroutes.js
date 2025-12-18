const express = require("express");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();
const filePath = "./data/equipment.json";

// READ
router.get("/", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  res.json(data);
});

// CREATE
router.post("/", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  const newEquipment = { id: uuidv4(), ...req.body };
  data.push(newEquipment);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.status(201).json(newEquipment);
});

// UPDATE
router.put("/:id", (req, res) => {
  let data = JSON.parse(fs.readFileSync(filePath));
  data = data.map(item =>
    item.id === req.params.id ? { ...item, ...req.body } : item
  );
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json({ message: "Updated successfully" });
});

// DELETE
router.delete("/:id", (req, res) => {
  let data = JSON.parse(fs.readFileSync(filePath));
  data = data.filter(item => item.id !== req.params.id);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json({ message: "Deleted successfully" });
});

module.exports = router;
