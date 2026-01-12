const {connectDB, disconnectDB} = require('./utils/Connect')
const User = require('./models/User');
const Project = require('./models/Project');


const seedDatabase = async () => {
    try{
        await connectDB()
        console.log('Connected to the database');   

        // Clear existing data
        await User.deleteMany({});
        await Project.deleteMany({});

        // Seed Users
        const students = await User.create([
            {
              name: 'Alice Student',
              email: 'alice@student.college.edu',
              role: 'student',
              college: 'Engineering College',
              id: 'STU001',
              yearOfStudy: 3,
              branch: 'CSE',
              section: 'A',
              githubUsername: 'alice-dev'
            },
            {
              name: 'Bob Student',
              email: 'bob@student.college.edu',
              role: 'student',
              college: 'Engineering College',
              id: 'STU002',
              yearOfStudy: 4,
              branch: 'ECE',
              section: 'B',
              githubUsername: 'bob-coder'
            }
          ]);
      
          const faculty = await User.create({
            name: 'Dr. Smith',
            email: 'smith@faculty.college.edu',
            role: 'faculty',
            college: 'Engineering College',
            id: 'FAC001',
            department: 'CSE'
          });

        // Seed Projects
        const projects = await Project.create([
            {
              studentId: students[0]._id,
              title: 'E-Commerce Platform',
              description: 'A full-stack e-commerce application built with React and Node.js.',
              repoUrl: 'https://github.com/alice-dev/ecommerce',
              techStack: 'MERN',
              submittedAt: new Date('2023-10-15'),
              evaluation: {
                evaluatedBy: faculty._id,
                score: 85,
                feedback: 'Great work on the UI. Backend validation could be improved.',
                details: {
                  codeQuality: 8,
                  projectStructure: 9,
                  functionality: 8,
                  documentation: 9
                },
                status: 'evaluated',
                evaluatedAt: new Date('2023-10-20')
              }
            },
            {
              studentId: students[0]._id,
              title: 'Task Manager',
              description: 'A simple task management tool using Angular and Express.',
              repoUrl: 'https://github.com/alice-dev/task-manager',
              techStack: 'MEAN',
              submittedAt: new Date('2023-11-01'),
            },
            {
              studentId: students[1]._id,
              title: 'Social Media Dashboard',
              description: 'Analytics dashboard for social media accounts.',
              repoUrl: 'https://github.com/bob-coder/social-dash',
              techStack: 'MERN',
              submittedAt: new Date('2023-11-05'),
            }
          ]);
        console.log('Database seeded successfully');
        disconnectDB();
    }
    catch(err){
        console.error('Database connection error:', err);
        process.exit(1);
    }
}

module.exports = {seedDatabase};