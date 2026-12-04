
import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';

export async function GET() {
    try {
        const distributors = await executeQuery(
            `SELECT distributor,
            COUNT(*) AS total_movies
            FROM topopening
            WHERE distributor IS NOT NULL
            AND TRIM(distributor) <> ''
            AND distributor <> 'None'
            GROUP BY distributor
            ORDER BY total_movies DESC
            LIMIT 10;`
        );

        return NextResponse.json(distributors);
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { message: 'Error fetching distributors' },
            { status: 500 }
        );
    }
}
