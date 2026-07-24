import "./Sidebar.css";

import {
    LayoutDashboard,
    ArrowLeftRight,
    Upload,
    CandlestickChart,
    Clock3,
    CalendarDays,
    BrainCircuit,
    ShieldCheck,
    FileText,
    Sparkles,
    Settings,
    ChartNoAxesCombined,
    X,
} from "lucide-react";

const menu = [
    { icon: LayoutDashboard, label: "Dashboard" },
    { icon: ArrowLeftRight, label: "Operações" },
    { icon: Upload, label: "Importar Operações" },
    { icon: CandlestickChart, label: "Análise por Ativo" },
    { icon: Clock3, label: "Análise por Horário" },
    { icon: CalendarDays, label: "Dias da Semana" },
    { icon: BrainCircuit, label: "Estratégias" },
    { icon: ShieldCheck, label: "Gestão de Risco" },
    { icon: FileText, label: "Relatórios" },
    { icon: Sparkles, label: "IA Insights" },
    { icon: Settings, label: "Configurações" },
];

type SidebarProps = {

    open: boolean;

    onClose: () => void;

};

function Sidebar({

    open,

    onClose,

}: SidebarProps) {

    return (

        <>

            <div

                className={`sidebar-overlay ${open ? "show" : ""}`}

                onClick={onClose}

            />

            <aside

                className={`sidebar ${open ? "sidebar-open" : ""}`}

            >

                <div className="sidebar-logo">

                    <div className="logo-icon">

                        <ChartNoAxesCombined

                            size={30}

                            strokeWidth={2.4}

                        />

                    </div>

                    <div className="logo-text">

                        <h1>TRADER</h1>

                        <span>ANALYTICS</span>

                    </div>

                    <button

                        className="sidebar-close"

                        onClick={onClose}

                    >

                        <X size={22} />

                    </button>

                </div>

                <nav className="sidebar-menu">

                    {menu.map(({

                        icon: Icon,

                        label,

                    }, index) => (

                        <button

                            key={label}

                            className={

                                index === 0

                                    ? "active"

                                    : ""

                            }

                            onClick={onClose}

                        >

                            <Icon size={18} />

                            <span>

                                {label}

                            </span>

                        </button>

                    ))}

                </nav>

                <div className="sidebar-footer">

                    Meta Mensal

                </div>

            </aside>

        </>

    );

}

export default Sidebar;