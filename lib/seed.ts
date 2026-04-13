import { sql } from '@vercel/postgres';
import bcrypt from 'bcryptjs';

export async function seedDatabase() {
  console.log('🌱 Seeding database...');

  try {
    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    await sql`
      INSERT INTO admins (email, password, name, role)
      VALUES (
        'admin@school.edu',
        ${hashedPassword},
        'Admin User',
        'admin'
      )
      ON CONFLICT (email) DO NOTHING
    `;
    console.log('✅ Admin user created');

    // Seed site content with hero images
    const siteContent = [
      { key: 'school_name', value: 'Sanctuary High School', type: 'text', description: 'School name displayed on homepage' },
      { key: 'school_tagline', value: 'Empowering Minds, Building Futures', type: 'text', description: 'Tagline displayed in hero section' },
      { key: 'total_students', value: '1,284', type: 'text', description: 'Total student count stat' },
      { key: 'total_teachers', value: '86', type: 'text', description: 'Total teacher count stat' },
      { key: 'total_activities', value: '42', type: 'text', description: 'Total activities count stat' },
      { key: 'hero_image', value: '', type: 'image', description: 'Hero section background image (upload via admin panel)' },
      { key: 'hero_image_overlay', value: '', type: 'image', description: 'Hero overlay pattern (optional)' },
      { key: 'contact_email', value: 'info@sanctuaryhigh.edu', type: 'text', description: 'Contact email address' },
      { key: 'contact_phone', value: '+1 (555) 123-4567', type: 'text', description: 'Contact phone number' },
      { key: 'contact_address', value: '123 Education Lane, Knowledge City', type: 'text', description: 'School address' },
    ];

    for (const content of siteContent) {
      await sql`
        INSERT INTO site_content (key, value, type, description)
        VALUES (${content.key}, ${content.value}, ${content.type}, ${content.description})
        ON CONFLICT (key) DO NOTHING
      `;
    }
    console.log('✅ Site content seeded');

    // Seed staff
    const staff = [
      {
        name: 'Dr. Elena Rodriguez',
        email: 'elena.rodriguez@sanctuaryhigh.edu',
        phone: '+1 (555) 100-1001',
        department: 'Science',
        position: 'Head of Science Department',
        is_featured: true,
        status: 'active',
        bio: 'Ph.D. in Physics with 15 years of teaching experience.',
        sort_order: 1,
      },
      {
        name: 'Mark J. Peterson',
        email: 'mark.peterson@sanctuaryhigh.edu',
        department: 'Mathematics',
        position: 'Senior Math Teacher',
        status: 'active',
        sort_order: 2,
      },
      {
        name: 'Sarah Chen',
        email: 'sarah.chen@sanctuaryhigh.edu',
        department: 'English',
        position: 'English Literature Teacher',
        status: 'active',
        sort_order: 3,
      },
      {
        name: 'David Wilson',
        email: 'david.wilson@sanctuaryhigh.edu',
        department: 'Physical Education',
        position: 'PE Teacher & Coach',
        status: 'active',
        sort_order: 4,
      },
    ];

    for (const s of staff) {
      await sql`
        INSERT INTO staff (name, email, phone, department, position, is_featured, status, bio, sort_order)
        VALUES (
          ${s.name}, ${s.email}, ${s.phone || null}, ${s.department}, ${s.position},
          ${s.is_featured}, ${s.status}, ${s.bio || null}, ${s.sort_order}
        )
        ON CONFLICT (email) DO NOTHING
      `;
    }
    console.log('✅ Staff seeded');

    // Seed announcements
    const announcements = [
      {
        title: 'Annual Science Fair 2024',
        content: 'Join us for the annual science fair showcasing innovative projects from our talented students. Parents and guardians are warmly invited to attend.',
        type: 'event',
        is_featured: true,
        start_date: new Date('2024-03-15'),
        end_date: new Date('2024-03-16'),
        priority: 'high',
        is_active: true,
      },
      {
        title: 'Term 2 Examination Schedule Released',
        content: 'The examination schedule for Term 2 has been published. Students can download the timetable from the student portal.',
        type: 'notice',
        start_date: new Date('2024-03-01'),
        priority: 'normal',
        is_active: true,
      },
      {
        title: 'Scholarship Applications Open',
        content: 'Applications for merit-based scholarships are now open. Eligible students should submit their applications by March 30th.',
        type: 'notice',
        start_date: new Date('2024-03-05'),
        end_date: new Date('2024-03-30'),
        priority: 'high',
        is_active: true,
      },
    ];

    for (const a of announcements) {
      await sql`
        INSERT INTO announcements (title, content, type, is_featured, start_date, end_date, priority, is_active)
        VALUES (
          ${a.title}, ${a.content}, ${a.type}, ${a.is_featured},
          ${a.start_date}, ${a.end_date || null}, ${a.priority}, ${a.is_active}
        )
      `;
    }
    console.log('✅ Announcements seeded');

    // Seed activities with placeholder images
    const activities = [
      {
        title: 'Science Discovery Day',
        description: 'Students explored hands-on experiments and interactive workshops.',
        category: 'Academic',
        image_url: 'https://placehold.co/800x600/0040a1/ffffff?text=Science+Discovery',
        is_featured: true,
        event_date: new Date('2024-02-20'),
      },
      {
        title: 'Inter-School Sports Championship',
        description: 'Our athletes brought home the gold in multiple events.',
        category: 'Sports',
        image_url: 'https://placehold.co/800x600/006c47/ffffff?text=Sports+Championship',
        event_date: new Date('2024-02-15'),
      },
      {
        title: 'Art Exhibition - Urban Canvas',
        description: 'Creative expressions from our young artists on display.',
        category: 'Arts',
        image_url: 'https://placehold.co/800x600/822800/ffffff?text=Art+Exhibition',
        event_date: new Date('2024-02-10'),
      },
    ];

    for (const a of activities) {
      await sql`
        INSERT INTO activities (title, description, category, image_url, is_featured, event_date)
        VALUES (${a.title}, ${a.description || null}, ${a.category}, ${a.image_url}, ${a.is_featured}, ${a.event_date})
      `;
    }
    console.log('✅ Activities seeded');

    console.log('🎉 Database seeding completed!');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    throw error;
  }
}
