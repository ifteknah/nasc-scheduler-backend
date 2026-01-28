const express = require("express");
const router = express.Router();

let busySlots = [];
let idCounter = 1;

/* ===================== HELPERS ===================== */

const parseDateTime = (dateStr, timeStr) => {
  const [dd, mm, yyyy] = dateStr.split("-").map(Number);
  const [hh, min] = timeStr.split(":").map(Number);
  return new Date(yyyy, mm - 1, dd, hh, min);
};

/* ===================== ROUTES ===================== */

// GET busy by alias
router.get("/", (req, res) => {
  const { alias } = req.query;
  res.json(busySlots.filter(b => b.alias === alias));
});

// ADD single busy
router.post("/", (req, res) => {
  const { alias, start, end, reason } = req.body;

  busySlots.push({
    id: idCounter++,
    alias,
    start,
    end,
    reason
  });

  res.json({ success: true });
});

// UPDATE busy
router.put("/:id", (req, res) => {
  const slot = busySlots.find(b => b.id == req.params.id);
  if (!slot) return res.status(404).json({ error: "Not found" });

  slot.start = req.body.start;
  slot.end = req.body.end;
  slot.reason = req.body.reason;

  res.json({ success: true });
});

// DELETE busy
router.delete("/:id", (req, res) => {
  busySlots = busySlots.filter(b => b.id != req.params.id);
  res.json({ success: true });
});

// BULK UPLOAD BUSY
router.post("/bulk", (req, res) => {
  const { records } = req.body;

  records.forEach(r => {
    busySlots.push({
      id: idCounter++,
      alias: r.alias,
      start: r.start,
      end: r.end,
      reason: r.reason
    });
  });

  res.json({ success: true, inserted: records.length });
});

module.exports = router;
// DELETE all busy slots for an associate
router.delete("/by-alias/:alias", (req, res) => {
  const alias = req.params.alias;
  busySlots = busySlots.filter(b => b.alias !== alias);
  res.json({ success: true });
});
