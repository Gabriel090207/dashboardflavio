import "./CapitalChart.css";

import { ChevronDown } from "lucide-react";

function CapitalChart() {
    return (
        <section className="capital-chart">

            <div className="capital-chart-header">

                <h3>Evolução do Capital</h3>

                <button className="chart-filter">

                    Diário

                    <ChevronDown size={16} />

                </button>

            </div>

            <div className="capital-chart-body">

                <svg
                    className="capital-grid"
                    viewBox="0 0 900 300"
                    preserveAspectRatio="none"
                >

                    <defs>

                        <linearGradient
                            id="capitalFill"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >

                            <stop
                                offset="0%"
                                stopColor="#0D5BFF"
                                stopOpacity=".35"
                            />

                            <stop
                                offset="100%"
                                stopColor="#0D5BFF"
                                stopOpacity="0"
                            />

                        </linearGradient>

                        <filter id="capitalGlow">

                            <feGaussianBlur stdDeviation="4" result="blur"/>

                            <feMerge>

                                <feMergeNode in="blur"/>

                                <feMergeNode in="SourceGraphic"/>

                            </feMerge>

                        </filter>

                    </defs>

                    {/* Grid Horizontal */}

                    {[45, 85, 125, 165, 205, 245].map((y) => (
                        <line
                            key={y}
                            x1="60"
                            y1={y}
                            x2="880"
                            y2={y}
                            className="grid-line"
                        />
                    ))}

                    {/* Grid Vertical */}

                    {[170, 280, 390, 500, 610, 720, 830].map((x) => (
                        <line
                            key={x}
                            x1={x}
                            y1="20"
                            x2={x}
                            y2="245"
                            className="grid-line"
                        />
                    ))}

                    {/* Área */}

                    <path

                        d="
                        M60 230
                        L110 220
                        L145 195
                        L180 205
                        L220 175
                        L270 182
                        L320 145
                        L380 95
                        L450 125
                        L510 115
                        L560 82
                        L620 108
                        L680 70
                        L740 45
                        L800 58
                        L850 25
                        L850 260
                        L60 260
                        Z
                        "

                        fill="url(#capitalFill)"

                    />

                    {/* Linha */}

                    <path

                        d="
                        M60 230
                        L110 220
                        L145 195
                        L180 205
                        L220 175
                        L270 182
                        L320 145
                        L380 95
                        L450 125
                        L510 115
                        L560 82
                        L620 108
                        L680 70
                        L740 45
                        L800 58
                        L850 25
                        "

                        className="capital-line"

                    />

                    {/* Último ponto */}

                    <circle
                        cx="850"
                        cy="25"
                        r="6"
                        className="capital-dot"
                    />

                </svg>

                <div className="y-axis">

                    <span>R$ 30K</span>
                    <span>R$ 25K</span>
                    <span>R$ 20K</span>
                    <span>R$ 15K</span>
                    <span>R$ 10K</span>
                    <span>R$ 5K</span>
                    <span>R$ 0</span>

                </div>

                <div className="x-axis">

                    <span>01/05</span>
                    <span>06/05</span>
                    <span>11/05</span>
                    <span>16/05</span>
                    <span>21/05</span>
                    <span>26/05</span>
                    <span>31/05</span>

                </div>

            </div>

        </section>
    );
}

export default CapitalChart;