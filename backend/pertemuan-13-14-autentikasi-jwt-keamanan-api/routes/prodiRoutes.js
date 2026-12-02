const express = require("express");
const router = express.Router();
const prodiController = require("../controllers/prodiController");
const verifyToken = require("../middlewares/verifyToken");

// Route publik (tanpa token)
router.get("/", prodiController.getAll);
router.get("/:id", prodiController.getById);

// Route terproteksi (wajib token JWT)
router.post("/", verifyToken, prodiController.create);
router.put("/:id", verifyToken, prodiController.update);
router.delete("/:id", verifyToken, prodiController.remove);

module.exports = router;