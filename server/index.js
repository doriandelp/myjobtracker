const express = require('express');

const app = express();
const PORT = 3000;

// Middleware pour lire le JSON
app.use(express.json());

// Route de test
app.get('/', (req, res) => {
    res.json({ message: 'API MyJobTracker is running' });
})

// Lancement du serveur
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})