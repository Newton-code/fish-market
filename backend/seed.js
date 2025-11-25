const bcrypt = require('bcryptjs');
const { sequelize, connectDB, syncDB } = require('./src/config/database');
const { User } = require('./src/models');

const seedUser = async () => {
  try {
    await connectDB();
    await syncDB();
    
    const email = 'test@example.com';
    const password = 'password123';
    const name = 'Test User';
    const role = 'buyer';
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      console.log('User already exists');
      process.exit(0);
    }
    
    await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });
    
    console.log(`User created: ${email} / ${password}`);
    await sequelize.close();
  } catch (error) {
    console.error('Error seeding user:', error);
    process.exit(1);
  }
};

seedUser();
