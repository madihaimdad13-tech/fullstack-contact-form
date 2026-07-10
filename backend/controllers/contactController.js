const prisma = require("../config/prisma");
const Contact = require("../models/contact");

// ================= CREATE CONTACT =================
const createContact = async (req, res) => {
  try {
    let { name, email, contactNumber, message, address } = req.body;

    // Sanitization
    name = name?.trim();
    email = email?.trim();
    contactNumber = contactNumber?.trim();
    message = message?.trim();
    address = address?.trim();

    // Validation
    if (!name || !email || !contactNumber || !message) {
      return res.status(400).json({
        success: false,
        message: "All required fields are mandatory.",
      });
    }

    // Save in MongoDB
    const mongoContact = await Contact.create({
      name,
      email,
      contactNumber,
      message,
      address,
    });

    // Save in PostgreSQL
    const postgresContact = await prisma.contact.create({
      data: {
        name,
        email,
        contactNumber,
        message,
        address,
      },
    });

    res.status(201).json({
      success: true,
      message: "Contact saved successfully in MongoDB and PostgreSQL.",
      mongoContact,
      postgresContact,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET ALL CONTACTS =================
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();

    res.status(200).json({
      success: true,
      data: contacts,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= UPDATE CONTACT =================
const updateContact = async (req, res) => {
  try {
    const { id } = req.params;

    let { name, email, contactNumber, message, address } = req.body;

    const updatedContact = await Contact.findByIdAndUpdate(
      id,
      {
        name: name?.trim(),
        email: email?.trim(),
        contactNumber: contactNumber?.trim(),
        message: message?.trim(),
        address: address?.trim(),
      },
      { new: true }
    );

    if (!updatedContact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact updated successfully.",
      data: updatedContact,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= DELETE CONTACT =================
const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedContact = await Contact.findByIdAndDelete(id);

    if (!deletedContact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact deleted successfully.",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  createContact,
  getContacts,
  updateContact,
  deleteContact,
};