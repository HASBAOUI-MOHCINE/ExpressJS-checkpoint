const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Set template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to verify time of request
const workingHoursMiddleware = (req, res, next) => {
    const date = new Date();
    const day = date.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = date.getHours();

    // Working hours: Monday (1) to Friday (5), 9am to 5pm (17)
    // We assume "to 17" means up until 17:00
    const isWorkingDay = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWorkingDay && isWorkingHour) {
        next();
    } else {
        res.render('closed', { 
            title: 'Closed',
            message: 'Our web application is only available during working hours (Monday to Friday, from 9 to 17).' 
        });
    }
};

// Apply middleware globally (or you can apply it to specific routes)
app.use(workingHoursMiddleware);

// Routes
app.get('/', (req, res) => {
    res.render('index', { title: 'Home' });
});

app.get('/services', (req, res) => {
    res.render('services', { title: 'Our Services' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us' });
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
