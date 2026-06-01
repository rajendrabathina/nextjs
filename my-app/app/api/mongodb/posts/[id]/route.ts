// MongoDB API Example - Single Post Operations
// Demonstrates: GET (by id), PUT (update), DELETE

import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = await getDatabase();
    const postsCollection = db.collection('posts');

    // Validate ObjectId
    if (!ObjectId.isValid(params.id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid post ID' },
        { status: 400 }
      );
    }

    const post = await postsCollection.findOne({ _id: new ObjectId(params.id) });

    if (!post) {
      return NextResponse.json(
        { success: false, error: 'Post not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      post,
    });

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Database error', details: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = await getDatabase();
    const postsCollection = db.collection('posts');

    // Validate ObjectId
    if (!ObjectId.isValid(params.id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid post ID' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { title, content, author, tags, published } = body;

    // Build update object
    const updateFields: any = {
      updatedAt: new Date(),
    };

    if (title) updateFields.title = title;
    if (content) updateFields.content = content;
    if (author) updateFields.author = author;
    if (tags !== undefined) updateFields.tags = tags;
    if (published !== undefined) updateFields.published = published;

    const result = await postsCollection.findOneAndUpdate(
      { _id: new ObjectId(params.id) },
      { $set: updateFields },
      { returnDocument: 'after' }
    );

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Post not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      post: result,
    });

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Failed to update post', details: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = await getDatabase();
    const postsCollection = db.collection('posts');

    // Validate ObjectId
    if (!ObjectId.isValid(params.id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid post ID' },
        { status: 400 }
      );
    }

    const result = await postsCollection.findOneAndDelete({ 
      _id: new ObjectId(params.id) 
    });

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Post not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Post deleted successfully',
      post: result,
    });

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete post', details: error.message },
      { status: 500 }
    );
  }
}
