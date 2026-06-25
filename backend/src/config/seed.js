const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
require('dotenv').config();

const prisma = new PrismaClient();

const seedDb = async () => {
  try {
    console.log('Verifying and seeding database using Prisma ORM...');
    
    // Seed default admin account if not exists
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@ieeepune.org';
    const adminPassword = process.env.ADMIN_PASSWORD || 'AdminPassword123';
    
    const adminCheck = await prisma.admin.findUnique({
      where: { email: adminEmail.trim().toLowerCase() }
    });

    if (!adminCheck) {
      console.log('Creating default administrator account...');
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(adminPassword, saltRounds);
      
      await prisma.admin.create({
        data: {
          name: 'IEEE Pune Admin',
          email: adminEmail.trim().toLowerCase(),
          passwordHash: hashedPassword,
          role: 'superadmin'
        }
      });
      console.log(`Seeding complete: Created admin account under "${adminEmail}"`);
    } else {
      console.log('Administrator account already exists in database.');
    }
  } catch (error) {
    console.error('Prisma seeding failed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
};

module.exports = seedDb;
