// MongoDB API Example - Blog Posts CRUD
// Demonstrates: GET (list all), POST (create new post)

import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/mongodb';

// Collection: posts
// Document structure:
// {
//   title: string,
//   content: string,
//   author: string,
//   tags: string[],
//   published: boolean,
//   createdAt: Date,
//   updatedAt: Date
// }

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const postsCollection = db.collection('posts');

    // Parse query parameters
    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get('limit') || '50');
    const tag = searchParams.get('tag');

    // Build query filter
    const filter: any = {};
    if (tag) {
      filter.tags = tag;
    }

    // Fetch posts
    const posts = await postsCollection
      .find(filter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();

    return NextResponse.json({
      success: true,
      count: posts.length,
      posts,
    });

  } catch (error: any) {
    console.error('MongoDB Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Database connection error. Make sure MongoDB is running.',
        details: error.message 
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const postsCollection = db.collection('posts');

    const body = await request.json();
    const { title, content, author, tags, published } = body;

    // Validate input
    if (!title || !content || !author) {
      return NextResponse.json(
        { success: false, error: 'Title, content, and author are required' },
        { status: 400 }
      );
    }

    // Create new post document
    const newPost = {
      title,
      content,
      author,
      tags: tags || [],
      published: published || false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await postsCollection.insertOne(newPost);

    return NextResponse.json({
      success: true,
      post: {
        _id: result.insertedId,
        ...newPost,
      },
    }, { status: 201 });

  } catch (error: any) {
    console.error('MongoDB Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create post', details: error.message },
      { status: 500 }
    );
  }
}
