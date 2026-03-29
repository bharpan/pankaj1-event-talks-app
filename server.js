const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

const talksData = [
    {
        title: "The Future of AI in Software Engineering",
        speakers: ["Dr. Alex W. Smith"],
        category: ["AI", "Software Development"],
        description: "Explore how AI is revolutionizing software development, from automated code generation to intelligent debugging.",
        startTime: "10:00 AM",
        endTime: "11:00 AM"
    },
    {
        title: "WebAssembly: Beyond the Browser",
        speakers: ["Maria Garcia"],
        category: ["Web Development", "Performance"],
        description: "Dive into WebAssembly's potential outside the browser, including server-side applications and desktop environments.",
        startTime: "11:10 AM",
        endTime: "12:10 PM"
    },
    {
        title: "Securing Modern Web Applications",
        speakers: ["John A. Williams", "Sarah B. Lee"],
        category: ["Security", "Web Development"],
        description: "Learn best practices and common pitfalls in securing contemporary web applications against emerging threats.",
        startTime: "12:20 PM",
        endTime: "01:20 PM"
    },
    {
        title: "Lunch Break",
        speakers: [],
        category: ["Break", "Networking"],
        description: "Time to refuel and network with fellow attendees.",
        startTime: "01:20 PM",
        endTime: "02:20 PM"
    },
    {
        title: "Containerization with Docker and Kubernetes",
        speakers: ["David K. Brown"],
        category: ["DevOps", "Cloud Computing"],
        description: "A practical guide to deploying and managing applications using Docker and Kubernetes.",
        startTime: "02:20 PM",
        endTime: "03:20 PM"
    },
    {
        title: "Introduction to Quantum Computing",
        speakers: ["Dr. Emily Chen"],
        category: ["Quantum Computing", "Future Tech"],
        description: "An accessible introduction to the principles of quantum computing and its potential impact.",
        startTime: "03:30 PM",
        endTime: "04:30 PM"
    },
    {
        title: "Building Scalable Microservices with Node.js",
        speakers: ["Michael J. Davis"],
        category: ["Backend Development", "Node.js", "Architecture"],
        description: "Discover patterns and practices for designing and implementing scalable microservices using Node.js.",
        startTime: "04:40 PM",
        endTime: "05:40 PM"
    }
];

// Serve static files from the current directory
app.use(express.static(path.join(__dirname, '.')));

// API endpoint to get talks data
app.get('/api/talks', (req, res) => {
    res.json(talksData);
});

// Serve index.html for the root path
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
    console.log(`Node.js backend listening at http://localhost:${port}`);
    console.log(`Access the website at http://localhost:${port}`);
    console.log(`Access the API at http://localhost:${port}/api/talks`);
});
