const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const path = require("path");

// Upload image
router.post("/", upload.single("image"), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        // Trả về URL tương đối thay vì tuyệt đối
        const imageUrl = `/uploads/images/${req.file.filename}`;
        
        res.json({
            imageUrl: imageUrl,
            filename: req.file.filename,
            fullUrl: `http://localhost:5000${imageUrl}`
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
