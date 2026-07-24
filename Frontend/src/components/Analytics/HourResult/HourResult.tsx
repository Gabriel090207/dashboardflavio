import "./HourResult.css";

const hourData = [
    { hour: "09h", value: 620 },
    { hour: "10h", value: 980 },
    { hour: "11h", value: 760 },
    { hour: "12h", value: 1380 },
    { hour: "13h", value: 910 },
    { hour: "14h", value: 1650 },
    { hour: "15h", value: 1220 },
];

const chart = {
    width: 640,
    height: 240,
    top: 18,
    right: 16,
    bottom: 34,
    left: 48,
};

const maxValue = 2000;

const formatCurrency = (value: number) => {
    if (value === 0) {
        return "R$ 0";
    }

    return `R$ ${(value / 1000).toFixed(1)}k`;
};

export default function HourResult() {
    const innerWidth = chart.width - chart.left - chart.right;
    const innerHeight = chart.height - chart.top - chart.bottom;

    const columnWidth = innerWidth / hourData.length;
    const barWidth = 34;

    const gridValues = [2000, 1500, 1000, 500, 0];

    return (
        <article className="hour-result">

            <header className="hour-result-header">
                <div>
                    <h3>Resultado por Horário</h3>
                    <span>Desempenho por faixa de horário</span>
                </div>

                <div className="hour-result-indicator">
                    <span className="hour-indicator-dot" />
                    Lucro
                </div>
            </header>

            <div className="hour-result-body">

                <svg
                    className="hour-result-chart"
                    viewBox={`0 0 ${chart.width} ${chart.height}`}
                    preserveAspectRatio="none"
                    role="img"
                    aria-label="Gráfico de resultado por horário"
                >

                    <defs>

                        <linearGradient
                            id="hourBarGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="0%"
                                stopColor="#4B91FF"
                            />

                            <stop
                                offset="45%"
                                stopColor="#1769FF"
                            />

                            <stop
                                offset="100%"
                                stopColor="#0A42CE"
                            />
                        </linearGradient>

                        <linearGradient
                            id="hourBarHighlight"
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="0"
                        >
                            <stop
                                offset="0%"
                                stopColor="rgba(255,255,255,0)"
                            />

                            <stop
                                offset="50%"
                                stopColor="rgba(255,255,255,.22)"
                            />

                            <stop
                                offset="100%"
                                stopColor="rgba(255,255,255,0)"
                            />
                        </linearGradient>

                        <filter
                            id="hourBarGlow"
                            x="-70%"
                            y="-40%"
                            width="240%"
                            height="200%"
                        >
                            <feGaussianBlur
                                stdDeviation="7"
                                result="blur"
                            />

                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>

                        <filter
                            id="hourStrongGlow"
                            x="-90%"
                            y="-50%"
                            width="280%"
                            height="220%"
                        >
                            <feGaussianBlur
                                stdDeviation="11"
                                result="blur"
                            />

                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>

                    </defs>

                    {gridValues.map((value) => {
                        const y =
                            chart.top +
                            innerHeight -
                            (value / maxValue) * innerHeight;

                        return (
                            <g key={value}>

                                <line
                                    className="hour-grid-line"
                                    x1={chart.left}
                                    y1={y}
                                    x2={chart.width - chart.right}
                                    y2={y}
                                />

                                <text
                                    className="hour-y-label"
                                    x={chart.left - 10}
                                    y={y + 4}
                                    textAnchor="end"
                                >
                                    {formatCurrency(value)}
                                </text>

                            </g>
                        );
                    })}

                    <line
                        className="hour-base-line"
                        x1={chart.left}
                        y1={chart.top + innerHeight}
                        x2={chart.width - chart.right}
                        y2={chart.top + innerHeight}
                    />

                    {hourData.map((item, index) => {
                        const normalizedHeight =
                            (item.value / maxValue) * innerHeight;

                        const x =
                            chart.left +
                            index * columnWidth +
                            columnWidth / 2 -
                            barWidth / 2;

                        const y =
                            chart.top +
                            innerHeight -
                            normalizedHeight;

                        const isBest =
                            item.value ===
                            Math.max(...hourData.map((data) => data.value));

                        return (
                            <g
                                key={item.hour}
                                className="hour-bar-group"
                            >

                                <rect
                                    className={
                                        isBest
                                            ? "hour-bar-shadow hour-bar-shadow-best"
                                            : "hour-bar-shadow"
                                    }
                                    x={x}
                                    y={y}
                                    width={barWidth}
                                    height={normalizedHeight}
                                    rx="7"
                                />

                                <rect
                                    className={
                                        isBest
                                            ? "hour-bar hour-bar-best"
                                            : "hour-bar"
                                    }
                                    x={x}
                                    y={y}
                                    width={barWidth}
                                    height={normalizedHeight}
                                    rx="7"
                                    fill="url(#hourBarGradient)"
                                    filter={
                                        isBest
                                            ? "url(#hourStrongGlow)"
                                            : "url(#hourBarGlow)"
                                    }
                                />

                                <rect
                                    className="hour-bar-highlight"
                                    x={x + 5}
                                    y={y + 5}
                                    width={barWidth - 10}
                                    height={Math.max(normalizedHeight - 10, 0)}
                                    rx="5"
                                    fill="url(#hourBarHighlight)"
                                />

                                <text
                                    className="hour-value-label"
                                    x={x + barWidth / 2}
                                    y={y - 10}
                                    textAnchor="middle"
                                >
                                    {`R$ ${item.value}`}
                                </text>

                                <text
                                    className="hour-x-label"
                                    x={x + barWidth / 2}
                                    y={chart.top + innerHeight + 24}
                                    textAnchor="middle"
                                >
                                    {item.hour}
                                </text>

                            </g>
                        );
                    })}

                </svg>

            </div>

        </article>
    );
}