const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const MedicalReport = require('../models/MedicalReport');
const path = require('path');

// Upload medical report
router.post('/upload', auth, upload.single('report'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const report = new MedicalReport({
            userId: req.user._id,
            fileName: req.file.originalname,
            fileType: req.file.mimetype,
            fileSize: req.file.size,
            filePath: req.file.path,
            previewUrl: `/api/reports/view/${path.basename(req.file.path)}`,
            description: req.body.description
        });

        await report.save();

        res.status(201).json({
            message: 'Medical report uploaded successfully',
            report: {
                id: report._id,
                fileName: report.fileName,
                previewUrl: report.previewUrl,
                uploadDate: report.uploadDate
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get user's medical reports
router.get('/my-reports', auth, async (req, res) => {
    try {
        const reports = await MedicalReport.find({ userId: req.user._id })
            .sort({ uploadDate: -1 });

        res.json({
            reports: reports.map(report => ({
                id: report._id,
                fileName: report.fileName,
                previewUrl: report.previewUrl,
                uploadDate: report.uploadDate,
                description: report.description
            }))
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// View/download report
router.get('/view/:filename', auth, async (req, res) => {
    try {
        const report = await MedicalReport.findOne({
            filePath: path.join('uploads', req.params.filename),
            userId: req.user._id
        });

        if (!report) {
            return res.status(404).json({ error: 'Report not found' });
        }

        res.sendFile(path.resolve(report.filePath));
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router; 