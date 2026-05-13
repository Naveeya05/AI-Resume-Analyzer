const express = require('express');
const cors = require('cors');
const app = express();

const multer = require('multer');
const pdfParse = require('pdf-parse');
const fs = require('fs');

const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.json());

// Company-wise skills
const companySkills = {

    Google: [
        "React",
        "Node.js",
        "DSA",
        "Communication"
    ],

    Amazon: [
        "Java",
        "SQL",
        "AWS",
        "Communication"
    ],
    Infosys: [
        "Java",
        "DBMS",
        "Web Development",
        "Communication"
    ],

    TCS: [
        "Java",
        "SQL",
        "Communication"
    ]

};

// Motivational messages
const skillMessages = {

    React:
        "🚀 React is highly demanded for frontend developer jobs.",

    "Node.js":
        "🔥 Node.js helps build powerful backend applications.",

    DSA:
        "💡 DSA is important for coding interviews in product companies.",

    SQL:
        "📊 SQL is required for database and analyst roles.",

    AWS:
        "☁ AWS skills increase cloud job opportunities.",

    Java:
        "☕ Java is widely used in enterprise software development.",

    "Web Development":
        "📤 Designing and developing websites and web applications that run on the internet.",

    DBMS:
    "🗄 DBMS helps in managing and organizing databases efficiently.",
    Communication:
        "🗣 Communication skills are important for teamwork and interviews."

};

// Salary packages
const rolePackages = {

    "Frontend Developer": "6 - 12 LPA",

    "Java Developer": "5 - 10 LPA",

    "Database Developer": "4 - 8 LPA",

    "Cloud Engineer": "8 - 15 LPA"

};

// Home route
app.get('/', (req, res) => {
    res.send('Resume Analyzer Server Running 🚀');
});

// Upload and analyze PDF resume
app.post('/upload', upload.single('resume'), async (req, res) => {

    try {

        console.log("File received:", req.file);

        const dataBuffer = fs.readFileSync(req.file.path);

        const data = await pdfParse(dataBuffer);

        const resumeText = data.text;

        // Selected company
        const company = req.body.company;

        let missingSkills = [];

        // Company-wise skill checking
        companySkills[company].forEach(skill => {

            if (!resumeText.toLowerCase().includes(skill.toLowerCase())) {
                missingSkills.push(skill);
            }

        });

        // Match score
        const matchedSkills =
            companySkills[company].length - missingSkills.length;

        const score =
            Math.round(
                (matchedSkills / companySkills[company].length) * 100
            );

        // Motivational suggestions
        let suggestions = [];

        missingSkills.forEach(skill => {

            suggestions.push(skillMessages[skill]);

        });

        // Recommended roles
        let recommendedRoles = [];

        if (
            resumeText.toLowerCase().includes("react")
        ) {
            recommendedRoles.push("Frontend Developer");
        }

        if (
            resumeText.toLowerCase().includes("java")
        ) {
            recommendedRoles.push("Java Developer");
        }

        if (
            resumeText.toLowerCase().includes("sql")
        ) {
            recommendedRoles.push("Database Developer");
        }

        if (
            resumeText.toLowerCase().includes("aws")
        ) {
            recommendedRoles.push("Cloud Engineer");
        }

        // Salary predictions
        let packages = [];

        recommendedRoles.forEach(role => {

            packages.push({
                role: role,
                salary: rolePackages[role]
            });

        });

        // ATS Score Calculation

        let atsScore = 0;

        let atsChecks = [];

        // Skills check
        if (
            resumeText.toLowerCase().includes("java") ||
            resumeText.toLowerCase().includes("react") ||
            resumeText.toLowerCase().includes("sql")
        ) {

            atsScore += 25;

            atsChecks.push("✅ Skills Section Found");

        }

        // Education check
        if (
            resumeText.toLowerCase().includes("education")
        ) {

            atsScore += 20;

            atsChecks.push("✅ Education Section Found");

        }

        // Projects check
        if (
            resumeText.toLowerCase().includes("project")
        ) {

            atsScore += 20;

            atsChecks.push("✅ Projects Section Found");

        }

        // Experience check
        if (
            resumeText.toLowerCase().includes("experience")
        ) {

            atsScore += 20;

            atsChecks.push("✅ Experience Section Found");

        }

        // Certifications check
        if (
            resumeText.toLowerCase().includes("certification")
        ) {

            atsScore += 15;

            atsChecks.push("✅ Certifications Found");

        }

        res.json({
            message: "Resume analyzed successfully",
            company: company,
            missingSkills: missingSkills,
            score: score,
            suggestions: suggestions,
            recommendedRoles: recommendedRoles,
            packages: packages,
            atsScore: atsScore,
            atsChecks: atsChecks
        });

    } catch (error) {

        console.log("FULL ERROR:", error);

        res.status(500).send("Error processing file");
    }

});

// Server
app.listen(5000, () => {
    console.log('🚀 Server running on http://localhost:5000');
});