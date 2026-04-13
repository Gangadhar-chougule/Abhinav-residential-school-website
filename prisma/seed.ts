import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.admin.upsert({
    where: { email: 'admin@school.edu' },
    update: {},
    create: {
      email: 'admin@school.edu',
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin',
    },
  });
  console.log('✅ Admin user created (email: admin@school.edu, password: admin123)');

  // Site Content
  const siteContent = [
    { key: 'school_name', value: 'Sanctuary High School', type: 'text', description: 'School name displayed on homepage' },
    { key: 'school_tagline', value: 'Empowering Minds, Building Futures', type: 'text', description: 'Tagline displayed in hero section' },
    { key: 'total_students', value: '1,284', type: 'text', description: 'Total student count stat' },
    { key: 'total_teachers', value: '86', type: 'text', description: 'Total teacher count stat' },
    { key: 'total_activities', value: '42', type: 'text', description: 'Total activities count stat' },
    { key: 'hero_image', value: 'https://lh3.googleusercontent.com/hero-school-image.jpg', type: 'image', description: 'Hero section background image' },
    { key: 'contact_email', value: 'info@sanctuaryhigh.edu', type: 'text', description: 'Contact email address' },
    { key: 'contact_phone', value: '+1 (555) 123-4567', type: 'text', description: 'Contact phone number' },
    { key: 'contact_address', value: '123 Education Lane, Knowledge City', type: 'text', description: 'School address' },
  ];

  for (const content of siteContent) {
    await prisma.siteContent.upsert({
      where: { key: content.key },
      update: {},
      create: content,
    });
  }
  console.log('✅ Site content seeded');

  // Staff
  const staff = [
    {
      name: 'Dr. Elena Rodriguez',
      email: 'elena.rodriguez@sanctuaryhigh.edu',
      phone: '+1 (555) 100-1001',
      department: 'Science',
      position: 'Head of Science Department',
      isFeatured: true,
      status: 'active',
      bio: 'Ph.D. in Physics with 15 years of teaching experience.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQ4e8gWZy3bMkL5pN6rT7vX9wA2cD4fG6hJ8kL0mN2pQ4rS6tU8vW0xY2zA4bC6dE8fG0hI2jK4lM6nO8pQ0rS2tU4vW6xY8zA0bC2dE4fG6hI8jK0lM2nO4pQ6rS8tU0vW2xY4zA6bC8dE0fG2hI4jK6lM8nO0pQ2rS4tU6vW8xY0zA2bC4dE6fG8hI0jK2lM4nO6pQ8rS0tU2vW4xY6zA8bC0dE2fG4hI6jK8lM0nO2pQ4rS6tU8vW0xY2zA4bC6dE8fG0hI2jK4lM6nO8pQ0rS2tU4vW6xY8zA0bC2dE4fG6hI8jK0lM2nO4pQ6rS8',
      sortOrder: 1,
    },
    {
      name: 'Mark J. Peterson',
      email: 'mark.peterson@sanctuaryhigh.edu',
      department: 'Mathematics',
      position: 'Senior Math Teacher',
      status: 'active',
      imageUrl: 'https://lh3.googleusercontent.com/teacher-2.jpg',
      sortOrder: 2,
    },
    {
      name: 'Sarah Chen',
      email: 'sarah.chen@sanctuaryhigh.edu',
      department: 'English',
      position: 'English Literature Teacher',
      status: 'active',
      imageUrl: 'https://lh3.googleusercontent.com/teacher-3.jpg',
      sortOrder: 3,
    },
    {
      name: 'David Wilson',
      email: 'david.wilson@sanctuaryhigh.edu',
      department: 'Physical Education',
      position: 'PE Teacher & Coach',
      status: 'active',
      imageUrl: 'https://lh3.googleusercontent.com/teacher-4.jpg',
      sortOrder: 4,
    },
  ];

  for (const s of staff) {
    await prisma.staff.upsert({
      where: { email: s.email },
      update: {},
      create: s,
    });
  }
  console.log('✅ Staff seeded');

  // Announcements
  const announcements = [
    {
      title: 'Annual Science Fair 2024',
      content: 'Join us for the annual science fair showcasing innovative projects from our talented students. Parents and guardians are warmly invited to attend.',
      type: 'event',
      isFeatured: true,
      startDate: new Date('2024-03-15'),
      endDate: new Date('2024-03-16'),
      priority: 'high',
      isActive: true,
    },
    {
      title: 'Term 2 Examination Schedule Released',
      content: 'The examination schedule for Term 2 has been published. Students can download the timetable from the student portal.',
      type: 'notice',
      startDate: new Date('2024-03-01'),
      priority: 'normal',
      isActive: true,
    },
    {
      title: 'Scholarship Applications Open',
      content: 'Applications for merit-based scholarships are now open. Eligible students should submit their applications by March 30th.',
      type: 'notice',
      startDate: new Date('2024-03-05'),
      endDate: new Date('2024-03-30'),
      priority: 'high',
      isActive: true,
    },
  ];

  for (const announcement of announcements) {
    await prisma.announcement.create({
      data: announcement,
    });
  }
  console.log('✅ Announcements seeded');

  // Activities
  const activities = [
    {
      title: 'Science Discovery Day',
      description: 'Students explored hands-on experiments and interactive workshops.',
      category: 'Academic',
      imageUrl: 'https://lh3.googleusercontent.com/activity-1.jpg',
      isFeatured: true,
      eventDate: new Date('2024-02-20'),
    },
    {
      title: 'Inter-School Sports Championship',
      description: 'Our athletes brought home the gold in multiple events.',
      category: 'Sports',
      imageUrl: 'https://lh3.googleusercontent.com/activity-2.jpg',
      eventDate: new Date('2024-02-15'),
    },
    {
      title: 'Art Exhibition - Urban Canvas',
      description: 'Creative expressions from our young artists on display.',
      category: 'Arts',
      imageUrl: 'https://lh3.googleusercontent.com/activity-3.jpg',
      eventDate: new Date('2024-02-10'),
    },
  ];

  for (const activity of activities) {
    await prisma.activity.create({
      data: activity,
    });
  }
  console.log('✅ Activities seeded');

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
