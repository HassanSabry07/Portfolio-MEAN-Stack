const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path'); // إضافة مكتبة path للتعامل مع المسارات

// استيراد الـ Routers
const home = require('./home');
const about = require('./about');
const experience = require('./experince');
const skills = require('./skills');
const projects = require('./projects');
const contact = require('./contact');

// 1. Middlewares
app.use(express.json());
app.use(cors()); 


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 3. Routes
app.use('/home', home);
app.use('/about', about);
app.use('/experience', experience);
app.use('/skills', skills);
app.use('/projects', projects);
app.use('/contact', contact);

// 4. Database Connection
mongoose.connect('mongodb://localhost:27017/myDB')
    .then(() => console.log('✅ Database connected successfully'))
    .catch((err) => console.log('❌ Database connection error:', err));

// 5. Start Server
app.listen(port, () => {
    console.log(`🚀 Server is running on port ${port}`);
    console.log(`📸 Images are available at: http://localhost:${port}/uploads/`);
});