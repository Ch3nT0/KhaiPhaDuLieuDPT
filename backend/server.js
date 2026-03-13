const express = require('express');
const cors = require('cors');
const uploadRoutes = require('./routes/uploadRoutes');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Điều hướng route
app.use('/api', uploadRoutes);

// Tạo thư mục uploads nếu chưa có
const fs = require('fs');
if (!fs.existsSync('./uploads')) fs.mkdirSync('./uploads');

app.listen(3000, () => console.log('Node.js Backend running on port 3000'));