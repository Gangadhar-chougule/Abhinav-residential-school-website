import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import { isAuthenticated } from '@/lib/session';
import { uploadFile, deleteFile } from '@/lib/blob';

export async function GET() {
  try {
    const { rows } = await sql`
      SELECT * FROM activities ORDER BY event_date DESC
    `;
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching activities:', error);
    return NextResponse.json(
      { error: 'Failed to fetch activities' },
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
      const uploadResult = await uploadFile(file, 'activities');
      imageUrl = uploadResult.url;
    }

    const { rows } = await sql`
      INSERT INTO activities (title, description, category, image_url, is_featured, event_date)
      VALUES (
        ${formData.get('title')},
        ${formData.get('description') || null},
        ${formData.get('category')},
        ${imageUrl || null},
        ${formData.get('isFeatured') === 'true'},
        ${new Date(formData.get('eventDate') as string)}
      )
      RETURNING *
    `;

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error('Error creating activity:', error);
    return NextResponse.json(
      { error: 'Failed to create activity' },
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
        { error: 'Activity ID is required' },
        { status: 400 }
      );
    }

    // Get current activity to check for existing image
    const { rows: currentActivity } = await sql`
      SELECT image_url FROM activities WHERE id = ${id}
    `;

    let imageUrl = currentActivity[0]?.image_url;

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
      const uploadResult = await uploadFile(file, 'activities');
      imageUrl = uploadResult.url;
    }

    const { rows } = await sql`
      UPDATE activities SET
        title = ${formData.get('title')},
        description = ${formData.get('description') || null},
        category = ${formData.get('category')},
        image_url = ${imageUrl || null},
        is_featured = ${formData.get('isFeatured') === 'true'},
        event_date = ${new Date(formData.get('eventDate') as string)},
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `;

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error('Error updating activity:', error);
    return NextResponse.json(
      { error: 'Failed to update activity' },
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
        { error: 'Activity ID is required' },
        { status: 400 }
      );
    }

    // Get image URL before deleting
    const { rows } = await sql`
      SELECT image_url FROM activities WHERE id = ${id}
    `;

    if (rows[0]?.image_url) {
      try {
        await deleteFile(rows[0].image_url);
      } catch (e) {
        console.log('Failed to delete image:', e);
      }
    }

    await sql`
      DELETE FROM activities WHERE id = ${id}
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting activity:', error);
    return NextResponse.json(
      { error: 'Failed to delete activity' },
      { status: 500 }
    );
  }
}
