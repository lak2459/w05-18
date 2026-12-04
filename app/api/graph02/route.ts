
import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';

export async function GET() {
    try {
        const movies = await executeQuery(
            `SELECT title, total_gross
            FROM topopening
            ORDER BY total_gross DESC
            LIMIT 10;`
        );

        return NextResponse.json(movies);
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { message: 'Error fetching movies' },
            { status: 500 }
        );
    }
}
