
"use client";

import { useEffect, useState } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    type ChartData,
} from 'chart.js';

import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const options = {
    responsive: true,
    indexAxis: 'y' as const,
    plugins: {
        legend: {
            position: 'top' as const,
        },
        title: {
            display: true,
            text: 'Top 10 Highest Grossing Movies',
        },
    },
};

export function BarChart02() {
    const [data, setData] = useState<ChartData<'bar'>>({
        labels: [],
        datasets: [
            {
                label: 'Total Gross (USD)',
                data: [],
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgb(54, 162, 235)',
                borderWidth: 1,
            },
        ],
    });

    useEffect(() => {
        async function fetchData() {
            const res = await fetch('/api/graph02');

            if (!res.ok) {
                throw new Error('Failed to get data');
            }

            const jsonData = await res.json();

            setData({
                labels: jsonData.map(
                    (item: { title: string }) => item.title
                ),
                datasets: [
                    {
                        label: 'Total Gross (USD)',
                        data: jsonData.map(
                            (item: { total_gross: number }) =>
                                Number(item.total_gross)
                        ),
                        backgroundColor: 'rgba(54, 162, 235, 0.6)',
                        borderColor: 'rgb(54, 162, 235)',
                        borderWidth: 1,
                    },
                ],
            });
        }

        fetchData().catch(console.error);
    }, []);

    return <Bar data={data} options={options} />;
}
