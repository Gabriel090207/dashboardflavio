import "./Dashboard.css";

import {
    DollarSign,
    Target,
    TrendingUp,
    Shield,
} from "lucide-react";

import StatCard from "../../components/StatCard/StatCard";
import CapitalChart from "../../components/CapitalChart/CapitalChart";
import AIInsights from "../../components/AIInsights/AIInsights";

import HourResult from "../../components/Analytics/HourResult/HourResult";
import AssetResult from "../../components/Analytics/AssetResult/AssetResult";

import SetupResult from "../../components/Analytics/SetupResult/SetupResult";

import PerformanceCalendar from "../../components/PerformanceCalendar/PerformanceCalendar";
import OperationsTable from "../../components/OperationsTable/OperationsTable";

function Dashboard() {
    return (
        <div className="dashboard">

            <div className="dashboard-cards">

                <StatCard
                    icon={<DollarSign size={22} />}
                    title="Lucro Total"
                    value="R$ 18.420,00"
                    subtitle="▲ 8,21% vs período anterior"
                />

                <StatCard
                    icon={<Target size={22} />}
                    title="Win Rate"
                    value="72,8%"
                    subtitle="▲ 3,15% vs período anterior"
                />

                <StatCard
                    icon={<TrendingUp size={22} />}
                    title="Profit Factor"
                    value="2,41"
                    subtitle="● Excelente"
                />

                <StatCard
                    icon={<Shield size={22} />}
                    title="Drawdown"
                    value="-3,22%"
                    subtitle="● Controlado"
                    subtitleColor="#3b82f6"
                />

            </div>

            <div className="dashboard-main">

                <CapitalChart />

                <AIInsights />

            </div>

            <div className="analytics-grid">

                <HourResult />

                <AssetResult />

               

                <SetupResult />

            </div>


            <div className="dashboard-bottom">

                <PerformanceCalendar />

                <OperationsTable />

            </div>

        </div>
    );
}

export default Dashboard;