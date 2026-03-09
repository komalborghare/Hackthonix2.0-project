const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Internship = require('./models/Internship');

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/smart_internship_portal');
        
        // Clear existing data
        await User.deleteMany();
        await Internship.deleteMany();

        // Create Users
        const company = await User.create({
            name: 'Alice Johnson',
            email: 'alice@google.com',
            password: 'password123',
            role: 'Company',
            companyName: 'Google'
        });

        const student = await User.create({
            name: 'Bob Smith',
            email: 'bob@example.com',
            password: 'password123',
            role: 'Student',
            skills: ['HTML', 'CSS', 'JavaScript']
        });

        // Create Internships
        await Internship.create([
            {
                company: company._id,
                companyName: 'Google',
                role: 'Frontend Intern',
                location: 'Remote',
                duration: '3 Months',
                stipend: '₹40,000 / Month',
                requiredSkills: ['React', 'JavaScript', 'CSS'],
                type: 'Remote',
                description: 'Work on cutting edge web technologies.'
            },
            {
                company: company._id,
                companyName: 'Google',
                role: 'Backend Intern',
                location: 'Mumbai',
                duration: '6 Months',
                stipend: '₹50,000 / Month',
                requiredSkills: ['Node.js', 'MongoDB', 'JavaScript'],
                type: 'Onsite',
                description: 'Build scalable APIs for our next generation products.'
            }
        ]);

        console.log('Sample data seeded successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error seeding data: ${error.message}`);
        process.exit(1);
    }
};

seedData();
