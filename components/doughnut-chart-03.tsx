
"use client";

import { useEffect, useState } from 'react';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    Title,
    type ChartData,
} from 'chart.js';

import { Doughnut } from 'react-chartjs-2';

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    Title
);

const options = {
    responsive: true,
    plugins: {
        legend: {
            position: 'bottom' as const,
        },
        title: {
            display: true,
            text: 'Top 10 Movie Distributors',
        },
    },
};

const colors = [
    '#FF6384',
    '#36A2EB',
    '#FFCD56',
    '#4BC0C0',
    '#9966FF',
    '#FF9F40',
    '#84CC16',
    '#64748B',
    '#EC4899',
    '#14B8A6',
];

export function DoughnutChart03() {
    const [data, setData] = useState<ChartData<'doughnut'>>({
        labels: [],
        datasets: [
            {
                label: 'Total Movies',
                data: [],
                backgroundColor: colors,
                borderWidth: 1,
            },
        ],
    });

    useEffect(() => {
        async function fetchData() {
            const res = await fetch('/api/graph03');

            if (!res.ok) {
                throw new Error('Failed to get data');
            }

            const jsonData = await res.json();

            setData({
                labels: jsonData.map(
                    (item: { distributor: string }) =>
                        item.distributor
                ),
                datasets: [
                    {
                        label: 'Total Movies',
                        data: jsonData.map(
                            (item: { total_movies: number }) =>
                                Number(item.total_movies)
                        ),
                        backgroundColor: colors,
                        borderWidth: 1,
                    },
                ],
            });
        }

        fetchData().catch(console.error);
    }, []);

    return <Doughnut data={data} options={options} />;
}
