const express = require('express');
const router = express.Router();
const multer = require('multer');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const upload = multer({ dest: 'uploads/' });

router.post('/upload', upload.single('media'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file" });

    const filePath = path.resolve(req.file.path);
    const pythonScript = path.resolve(__dirname, '../../ai-engine/processor.py');

    // Gọi tiến trình Python
    const pythonProcess = spawn('python', [pythonScript, filePath]);

    let resultData = "";
    pythonProcess.stdout.on('data', (data) => { resultData += data.toString(); });

    pythonProcess.on('close', (code) => {
        // Xóa file tạm sau khi đào dữ liệu xong
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

        try {
            res.json(JSON.parse(resultData));
        } catch (e) {
            res.status(500).json({ error: "Mining failed", raw: resultData });
        }
    });
});

module.exports = router;