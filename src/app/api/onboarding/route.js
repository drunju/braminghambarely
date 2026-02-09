import { NextResponse } from 'next/server';
import { query } from '@/lib/tiger';

export async function POST(request) {
    try {
        const data = await request.json();
        const { name, instagram, revenueGoal } = data;

        // Ensure the table exists (simple check for demo/initial setup)
        await query(`
      CREATE TABLE IF NOT EXISTS creator_applications (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        instagram TEXT,
        revenue_goal TEXT,
        status TEXT DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        const result = await query(
            'INSERT INTO creator_applications (name, instagram, revenue_goal) VALUES ($1, $2, $3) RETURNING *',
            [name, instagram, revenueGoal]
        );

        return NextResponse.json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error('Onboarding Error:', error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
