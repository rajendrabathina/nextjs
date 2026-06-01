// PostgreSQL API Example - Products CRUD
// Demonstrates: GET (list all), POST (create new product)

import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db/postgres';

// Database schema (run this in PostgreSQL first):
// CREATE TABLE products (
//   id SERIAL PRIMARY KEY,
//   name VARCHAR(255) NOT NULL,
//   description TEXT,
//   price DECIMAL(10, 2) NOT NULL,
//   stock INTEGER DEFAULT 0,
//   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// );

export async function GET() {
  try {
    // Fetch all products from PostgreSQL
    const result = await query(
      'SELECT * FROM products ORDER BY created_at DESC LIMIT 50'
    );

    return NextResponse.json({
      success: true,
      count: result.rowCount,
      products: result.rows,
    });
  } catch (error: any) {
    console.error('PostgreSQL Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Database connection error. Make sure PostgreSQL is running and the products table exists.',
        details: error.message 
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, price, stock } = body;

    // Validate input
    if (!name || !price) {
      return NextResponse.json(
        { success: false, error: 'Name and price are required' },
        { status: 400 }
      );
    }

    // Insert new product
    const result = await query(
      'INSERT INTO products (name, description, price, stock) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, description || null, parseFloat(price), parseInt(stock) || 0]
    );

    return NextResponse.json({
      success: true,
      product: result.rows[0],
    }, { status: 201 });

  } catch (error: any) {
    console.error('PostgreSQL Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create product', details: error.message },
      { status: 500 }
    );
  }
}
