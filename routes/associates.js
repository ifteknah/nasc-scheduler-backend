const express = require("express");
const router = express.Router();

/* ===================== IN-MEMORY DATA ===================== */

let associates = [
  { alias: "ntadakod", shift_start: "06:00", shift_end: "15:00", weekoffs: ["Sun","Mon"] },
  { alias: "ifteknah", shift_start: "15:00", shift_end: "00:00", weekoffs: ["Sun","Sat"] }
];

/* ===================== ROUTES ===================== */

// GET all associates
router.get("/", (req, res) => {
  res.json(associates);
});

// ADD associate
router.post("/", (req, res) => {
  const { alias, shift_start, shift_end, weekoffs } = req.body;

  if (associates.find(a => a.alias === alias)) {
    return res.status(400).json({ error: "Alias already exists" });
  }

  associates.push({ alias, shift_start, shift_end, weekoffs });
  res.json({ success: true });
});

// BULK ADD associates
router.post("/bulk", (req, res) => {
  const { associates: list } = req.body;

  list.forEach(a => {
    if (!associates.find(x => x.alias === a.alias)) {
      associates.push(a);
    }
  });

  res.json({ success: true });
});

// DELETE associate (GLOBAL REMOVE)
router.delete("/:alias", (req, res) => {
  const alias = req.params.alias;

  const before = associates.length;
  associates = associates.filter(a => a.alias !== alias);

  if (associates.length === before) {
    return res.status(404).json({ error: "Alias not found" });
  }

  res.json({ success: true });
});

module.exports = router;
