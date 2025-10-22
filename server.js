const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configure EJS for server-side rendering
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware for parsing form data
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Store form submissions in memory (in a real app, you'd use a database)
const formSubmissions = {
    personal: [],
    contact: [],
    registration: []
};

// Route to serve the main page with forms
app.get('/', (req, res) => {
    res.render('index', {
        message: null,
        error: null
    });
});

// Route to handle personal information form submission
app.post('/submit-personal', (req, res) => {
    try {
        const { firstName, lastName, email, phone, age } = req.body;
        
        // Basic validation
        if (!firstName || !lastName || !email) {
            return res.render('index', {
                message: null,
                error: 'First name, last name, and email are required fields.'
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.render('index', {
                message: null,
                error: 'Please enter a valid email address.'
            });
        }

        // Store the submission
        const submission = {
            id: Date.now(),
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim(),
            phone: phone ? phone.trim() : '',
            age: age ? parseInt(age) : null,
            submittedAt: new Date().toISOString()
        };

        formSubmissions.personal.push(submission);

        res.render('index', {
            message: `Thank you, ${firstName}! Your personal information has been submitted successfully.`,
            error: null
        });

    } catch (error) {
        console.error('Error processing personal form:', error);
        res.render('index', {
            message: null,
            error: 'An error occurred while processing your submission. Please try again.'
        });
    }
});

// Route to handle contact form submission
app.post('/submit-contact', (req, res) => {
    try {
        const { contactName, contactEmail, subject, message } = req.body;
        
        // Basic validation
        if (!contactName || !contactEmail || !subject || !message) {
            return res.render('index', {
                message: null,
                error: 'All fields are required for contact submissions.'
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(contactEmail)) {
            return res.render('index', {
                message: null,
                error: 'Please enter a valid email address.'
            });
        }

        // Store the submission
        const submission = {
            id: Date.now(),
            name: contactName.trim(),
            email: contactEmail.trim(),
            subject: subject.trim(),
            message: message.trim(),
            submittedAt: new Date().toISOString()
        };

        formSubmissions.contact.push(submission);

        res.render('index', {
            message: `Thank you for your message, ${contactName}! We'll get back to you soon regarding: ${subject}.`,
            error: null
        });

    } catch (error) {
        console.error('Error processing contact form:', error);
        res.render('index', {
            message: null,
            error: 'An error occurred while processing your message. Please try again.'
        });
    }
});

// Route to handle registration form submission
app.post('/submit-registration', (req, res) => {
    try {
        const { username, regEmail, password, confirmPassword, country } = req.body;
        
        // Basic validation
        if (!username || !regEmail || !password || !confirmPassword || !country) {
            return res.render('index', {
                message: null,
                error: 'All fields are required for registration.'
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(regEmail)) {
            return res.render('index', {
                message: null,
                error: 'Please enter a valid email address.'
            });
        }

        // Password validation
        if (password.length < 6) {
            return res.render('index', {
                message: null,
                error: 'Password must be at least 6 characters long.'
            });
        }

        // Password confirmation
        if (password !== confirmPassword) {
            return res.render('index', {
                message: null,
                error: 'Passwords do not match. Please try again.'
            });
        }

        // Check if username already exists
        const existingUser = formSubmissions.registration.find(user => user.username === username);
        if (existingUser) {
            return res.render('index', {
                message: null,
                error: 'Username already exists. Please choose a different username.'
            });
        }

        // Check if email already exists
        const existingEmail = formSubmissions.registration.find(user => user.email === regEmail);
        if (existingEmail) {
            return res.render('index', {
                message: null,
                error: 'Email address is already registered. Please use a different email.'
            });
        }

        // Store the submission (in a real app, you'd hash the password)
        const submission = {
            id: Date.now(),
            username: username.trim(),
            email: regEmail.trim(),
            password: password, // In production, hash this!
            country: country.trim(),
            submittedAt: new Date().toISOString()
        };

        formSubmissions.registration.push(submission);

        res.render('index', {
            message: `Welcome ${username}! Your account has been created successfully. You can now log in with your credentials.`,
            error: null
        });

    } catch (error) {
        console.error('Error processing registration form:', error);
        res.render('index', {
            message: null,
            error: 'An error occurred while creating your account. Please try again.'
        });
    }
});

// API endpoint to view all submissions (for debugging/development)
app.get('/api/submissions', (req, res) => {
    res.json({
        success: true,
        data: formSubmissions,
        counts: {
            personal: formSubmissions.personal.length,
            contact: formSubmissions.contact.length,
            registration: formSubmissions.registration.length
        }
    });
});

// API endpoint to view specific submission type
app.get('/api/submissions/:type', (req, res) => {
    const { type } = req.params;
    
    if (!formSubmissions[type]) {
        return res.status(404).json({
            success: false,
            error: 'Invalid submission type'
        });
    }

    res.json({
        success: true,
        type: type,
        count: formSubmissions[type].length,
        data: formSubmissions[type]
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).render('index', {
        message: null,
        error: 'Page not found. Please check the URL and try again.'
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Server error:', error);
    res.status(500).render('index', {
        message: null,
        error: 'Internal server error. Please try again later.'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📝 View forms at: http://localhost:${PORT}`);
    console.log(`🔍 API endpoints available at:`);
    console.log(`   - GET /api/submissions (all submissions)`);
    console.log(`   - GET /api/submissions/:type (specific type)`);
    console.log(`\n📋 Form submission endpoints:`);
    console.log(`   - POST /submit-personal`);
    console.log(`   - POST /submit-contact`);
    console.log(`   - POST /submit-registration`);
});

module.exports = app;
