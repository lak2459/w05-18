
import { LineChart01 } from "@/components/line-chart-01";
import { BarChart02 } from "@/components/bar-chart-02";
import { DoughnutChart03 } from "@/components/doughnut-chart-03";

export default function Dashboard() {
    return (
        <div className="p-8 space-y-10">

            <h1 className="text-3xl font-bold text-center">
                Movie Dashboard
            </h1>

            <div className="max-w-5xl mx-auto">
                <LineChart01 />
            </div>

            <div className="max-w-5xl mx-auto">
                <BarChart02 />
            </div>

            <div className="max-w-xl mx-auto">
                <DoughnutChart03 />
            </div>

        </div>
    );
}
