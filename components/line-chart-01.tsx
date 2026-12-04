
"use client";

import { useEffect, useState } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    type ChartData,
} from 'chart.js';

import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

export const options = {
    responsive: true,
    plugins: {
        legend: {
            position: 'top' as const,
        },
        title: {
            display: true,
            text: 'Chart.js Line Chart',
        },
    },
};

export async function getData() {
    const res = await fetch('/api/graph01');

    if (!res.ok) {
        throw new Error('Failed to get data');
    }

    return res.json();
}

export function LineChart01() {
    const [data, setData] = useState<ChartData<'line'>>({
        labels: [],
        datasets: [
            {
                label: 'Dataset 1',
                data: [],
                borderColor: 'rgb(255, 99, 132)',
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
            },
        ],
    });

    useEffect(() => {
        async function fetchData() {
            const jsonData = await getData();

            console.log(jsonData);

            setData({
                labels: jsonData.map(
                    (item: { release_year: number }) =>
                        String(item.release_year)
                ),
                datasets: [
                    {
                        label: 'Dataset 1',
                        data: jsonData.map(
                            (item: { sum_total_gross: string }) =>
                                Number(item.sum_total_gross)
                        ),
                        borderColor: 'rgb(255, 99, 132)',
                        backgroundColor: 'rgba(255, 99, 132, 0.5)',
                    },
                ],
            });
        }

        fetchData().catch(console.error);
    }, []);

    return <Line data={data} options={options} />;
}
