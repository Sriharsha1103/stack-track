const {seedDatabase} = require('./seed');
const { connectDB, disconnectDB } = require('./utils/Connect');

const User = require('./models/User');
const Project = require('./models/Project');



const displayMessage = async() => {
    console.log("Database seeding completed successfully.");
    try{
        await connectDB();

        console.log("The users are");
        const users = await User.find({});
        users.forEach(user => {
            console.log(`Name: ${user.name}, Email: ${user.email}, Role: ${user.role}`);
        });

        console.log("\nThe projects are");
        const projects = await Project.find({}).populate('studentId', 'name email');

        projects.forEach(project => {
            console.log(`Title: ${project.title}, Student: ${project.studentId.name}, Tech Stack: ${project.techStack}`);
        });

        
        disconnectDB();
    } catch (error) {
        console.error('Error connecting to the database:', error);
    }

}

const startApp = async () => {
    await seedDatabase();
    displayMessage();
}

startApp();