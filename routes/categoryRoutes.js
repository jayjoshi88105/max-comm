const express = require("express");
const router = express.Router();
const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  addSubcategory,
  updateSubcategory,
  deleteSubcategory,
} = require("../controllers/categoryController");

const { protect } = require("../middleware/authMiddleware");

// Category routes
router.route("/")
  .get(getCategories)
  .post(protect, createCategory);

router.route("/:id")
  .get(getCategoryById)
  .put(protect, updateCategory)
  .delete(protect, deleteCategory);

// Subcategory routes
router.route("/:id/subcategories")
  .post(protect, addSubcategory);

router.route("/:categoryId/subcategories/:subcategoryId")
  .put(protect, updateSubcategory)
  .delete(protect, deleteSubcategory);

module.exports = router;
