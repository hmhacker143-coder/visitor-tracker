const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;
const FILE = 'visits.json';

app.get('/:name', (req, res) => {
    const name = req.params.name;

    const visits = fs.existsSync(FILE)
        ? JSON.parse(fs.readFileSync(FILE, 'utf8'))
        : [];

    const visit = {
        name: name,
        time: new Date().toLocaleString()
    };

    visits.push(visit);

    fs.writeFileSync(FILE, JSON.stringify(visits, null, 2));

    console.log('New visit:', visit);

    res.send('Welcome!');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
