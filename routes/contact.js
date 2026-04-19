import express from 'express';

const router = express.Router();

// This is a placeholder route. You would add your contact form submission logic here.
router.post('/', (req, res) => {
    console.log('Received a contact form submission:', req.body);
    // Example: Send an email, save to database, etc.
    res.status(200).json({ message: 'Contact message received successfully!' });
});

export default router;