import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import { isAuthenticated } from '@/lib/session';
import { uploadFile, deleteFile } from '@/lib/blob';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const active = searchParams.get('active');

    let query = sql`SELECT * FROM announcements`;
    if (active === 'true') {
      query = sql`SELECT * FROM announcements WHERE is_active = true`;
    }
    query = sql`${query} ORDER BY is_featured DESC, priority DESC, created_at DESC`;

    const { rows } = await query;
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching announcements:', error);
    return NextResponse.json(
      { error: 'Failed to fetch announcements' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('image') as File | null;
    
    let imageUrl = '';
    if (file && file.size > 0) {
      const uploadResult = await uploadFile(file, 'announcements');
      imageUrl = uploadResult.url;
    }

    const { rows } = await sql`
      INSERT INTO announcements (
        title, content, type, is_featured, image_url, start_date, end_date, priority, is_active
      )
      VALUES (
        ${formData.get('title')},
        ${formData.get('content')},
        ${formData.get('type') || 'notice'},
        ${formData.get('isFeatured') === 'true'},
        ${imageUrl || null},
        ${new Date(formData.get('startDate') as string)},
        ${formData.get('endDate') ? new Date(formData.get('endDate') as string) : null},
        ${formData.get('priority') || 'normal'},
        ${formData.get('isActive') !== 'false'}
      )
      RETURNING *
    `;

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error('Error creating announcement:', error);
    return NextResponse.json(
      { error: 'Failed to create announcement' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const id = formData.get('id') as string;
    const file = formData.get('image') as File | null;

    if (!id) {
      return NextResponse.json(
        { error: 'Announcement ID is required' },
        { status: 400 }
      );
    }

    // Get current announcement to check for existing image
    const { rows: currentAnnouncement } = await sql`
      SELECT image_url FROM announcements WHERE id = ${id}
    `;

    let imageUrl = currentAnnouncement[0]?.image_url;

    // Upload new image if provided
    if (file && file.size > 0) {
      // Delete old image if exists
      if (imageUrl) {
        try {
          await deleteFile(imageUrl);
        } catch (e) {
          console.log('Failed to delete old image:', e);
        }
      }
      const uploadResult = await uploadFile(file, 'announcements');
      imageUrl = uploadResult.url;
    }

    const { rows } = await sql`
      UPDATE announcements SET
        title = ${formData.get('title')},
        content = ${formData.get('content')},
        type = ${formData.get('type') || 'notice'},
        is_featured = ${formData.get('isFeatured') === 'true'},
        image_url = ${imageUrl || null},
        start_date = ${new Date(formData.get('startDate') as string)},
        end_date = ${formData.get('endDate') ? new Date(formData.get('endDate') as string) : null},
        priority = ${formData.get('priority') || 'normal'},
        is_active = ${formData.get('isActive') !== 'false'},
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `;

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error('Error updating announcement:', error);
    return NextResponse.json(
      { error: 'Failed to update announcement' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Announcement ID is required' },
        { status: 400 }
      );
    }

    // Get image URL before deleting
    const { rows } = await sql`
      SELECT image_url FROM announcements WHERE id = ${id}
    `;

    if (rows[0]?.image_url) {
      try {
        await deleteFile(rows[0].image_url);
      } catch (e) {
        console.log('Failed to delete image:', e);
      }
    }

    await sql`
      DELETE FROM announcements WHERE id = ${id}
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting announcement:', error);
    return NextResponse.json(
      { error: 'Failed to delete announcement' },
      { status: 500 }
    );
  }
}
