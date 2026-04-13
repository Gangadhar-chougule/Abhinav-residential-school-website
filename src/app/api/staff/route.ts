import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import { isAuthenticated } from '@/lib/session';
import { uploadFile, deleteFile } from '@/lib/blob';

export async function GET() {
  try {
    const { rows } = await sql`
      SELECT * FROM staff ORDER BY is_featured DESC, sort_order ASC
    `;
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching staff:', error);
    return NextResponse.json(
      { error: 'Failed to fetch staff' },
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
      const uploadResult = await uploadFile(file, 'staff');
      imageUrl = uploadResult.url;
    }

    const { rows } = await sql`
      INSERT INTO staff (name, email, phone, department, position, bio, image_url, is_featured, status, sort_order)
      VALUES (
        ${formData.get('name')},
        ${formData.get('email')},
        ${formData.get('phone') || null},
        ${formData.get('department')},
        ${formData.get('position')},
        ${formData.get('bio') || null},
        ${imageUrl || null},
        ${formData.get('isFeatured') === 'true'},
        ${formData.get('status') || 'active'},
        ${parseInt(formData.get('sortOrder') as string) || 0}
      )
      RETURNING *
    `;

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error('Error creating staff:', error);
    return NextResponse.json(
      { error: 'Failed to create staff member' },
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
        { error: 'Staff ID is required' },
        { status: 400 }
      );
    }

    // Get current staff to check for existing image
    const { rows: currentStaff } = await sql`
      SELECT image_url FROM staff WHERE id = ${id}
    `;

    let imageUrl = currentStaff[0]?.image_url;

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
      const uploadResult = await uploadFile(file, 'staff');
      imageUrl = uploadResult.url;
    }

    const { rows } = await sql`
      UPDATE staff SET
        name = ${formData.get('name')},
        email = ${formData.get('email')},
        phone = ${formData.get('phone') || null},
        department = ${formData.get('department')},
        position = ${formData.get('position')},
        bio = ${formData.get('bio') || null},
        image_url = ${imageUrl || null},
        is_featured = ${formData.get('isFeatured') === 'true'},
        status = ${formData.get('status') || 'active'},
        sort_order = ${parseInt(formData.get('sortOrder') as string) || 0},
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `;

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error('Error updating staff:', error);
    return NextResponse.json(
      { error: 'Failed to update staff member' },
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
        { error: 'Staff ID is required' },
        { status: 400 }
      );
    }

    // Get image URL before deleting
    const { rows } = await sql`
      SELECT image_url FROM staff WHERE id = ${id}
    `;

    if (rows[0]?.image_url) {
      try {
        await deleteFile(rows[0].image_url);
      } catch (e) {
        console.log('Failed to delete image:', e);
      }
    }

    await sql`
      DELETE FROM staff WHERE id = ${id}
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting staff:', error);
    return NextResponse.json(
      { error: 'Failed to delete staff member' },
      { status: 500 }
    );
  }
}
