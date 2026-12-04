
import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';

export async function GET() {
    try {
        const products = await executeQuery(
            `SELECT YEAR(release_date) AS release_year,
            SUM(total_gross) AS sum_total_gross
            FROM topopening
            GROUP BY YEAR(release_date)
            ORDER BY YEAR(release_date);`
        );

        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json(
            { message: 'Error fetching products' },
            { status: 500 }
        );
    }
}
