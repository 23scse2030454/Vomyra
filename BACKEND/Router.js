const express = require('express');
const router = express.Router();
const Control = require('./Control');

router.get('/queue', Control.getQueue);
router.post('/queue/:rowId/approve', Control.approveRow);

module.exports = router;
