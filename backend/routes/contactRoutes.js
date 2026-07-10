const express = require("express");

const router = express.Router();

const {
  createContact,
  getContacts,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");

// CREATE
router.post("/contact", createContact);

// READ
router.get("/contact", getContacts);

// UPDATE
router.put("/contact/:id", updateContact);

// DELETE
router.delete("/contact/:id", deleteContact);

module.exports = router;