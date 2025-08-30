const express = require("express");
const router = express.Router({ mergeParams: true });
const {
  createSubcategory,
  getSubcategories,
  getSubcategoryById,
  updateSubcategory,
  deleteSubcategory,
} = require("../controllers/subcategoryController");

const { protect } = require("../middleware/authMiddleware");

// Routes
router.route("/")
  .get(getSubcategories)
  .post(protect, createSubcategory);

router.route("/:id")
  .get(getSubcategoryById)
  .put(protect, updateSubcategory)
  .delete(protect, deleteSubcategory);

module.exports = router;
