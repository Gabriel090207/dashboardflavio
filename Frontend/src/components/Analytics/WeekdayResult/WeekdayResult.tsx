import "./WeekdayResult.css";

type DayResult = {
    day: string;
    value: number;
};

const data: DayResult[] = [
    { day: "SEG", value: 62 },
    { day: "TER", value: 91 },
    { day: "QUA", value: 74 },
    { day: "QUI", value: 100 },
    { day: "SEX", value: 83 },
];

const maxValue = Math.max(...data.map(item => item.value));

export default function WeekdayResult() {

    return (

        <article className="weekday-result">

            <header className="weekday-result-header">

                <div>

                    <h3>Resultado por Dia</h3>

                    <span>
                        Performance semanal das operações
                    </span>

                </div>

                <div className="weekday-result-badge">

                    <span className="weekday-badge-dot" />

                    Semana

                </div>

            </header>

            <div className="weekday-chart">

                <svg
                    viewBox="0 0 430 240"
                    preserveAspectRatio="none"
                >

                    <defs>

                        <linearGradient
                            id="weekdayBar"
                            x1="0%"
                            y1="100%"
                            x2="0%"
                            y2="0%"
                        >

                            <stop
                                offset="0%"
                                stopColor="#1C58E8"
                            />

                            <stop
                                offset="100%"
                                stopColor="#4D9BFF"
                            />

                        </linearGradient>

                        <filter
                            id="weekdayGlow"
                            x="-50%"
                            y="-50%"
                            width="200%"
                            height="200%"
                        >

                            <feGaussianBlur
                                stdDeviation="5"
                                result="blur"
                            />

                            <feMerge>

                                <feMergeNode in="blur" />

                                <feMergeNode in="SourceGraphic" />

                            </feMerge>

                        </filter>

                    </defs>

                    {[0, 1, 2, 3].map(index => (

                        <line
                            key={index}
                            x1="35"
                            y1={30 + index * 45}
                            x2="405"
                            y2={30 + index * 45}
                            className="weekday-grid"
                        />

                    ))}

                    {data.map((item, index) => {

                        const width = 42;
                        const gap = 28;

                        const x =
                            52 +
                            index * (width + gap);

                        const usableHeight = 150;

                        const barHeight =
                            usableHeight *
                            (item.value / maxValue);

                        const y =
                            190 -
                            barHeight;

                        return (

                            <g
                                key={item.day}
                                className="weekday-bar-group"
                            >

                                <rect
                                    className="weekday-bar-shadow"
                                    x={x}
                                    y={y}
                                    rx="12"
                                    width={width}
                                    height={barHeight}
                                />

                                <rect
                                    className="weekday-bar"
                                    x={x}
                                    y={y}
                                    rx="12"
                                    width={width}
                                    height={barHeight}
                                    fill="url(#weekdayBar)"
                                    filter="url(#weekdayGlow)"
                                />

                                <text
                                    className="weekday-value"
                                    x={x + width / 2}
                                    y={y - 10}
                                    textAnchor="middle"
                                >
                                    {item.value}%
                                </text>

                                <text
                                    className="weekday-label"
                                    x={x + width / 2}
                                    y="215"
                                    textAnchor="middle"
                                >
                                    {item.day}
                                </text>

                            </g>

                        );

                    })}

                </svg>

            </div>

        </article>

    );

}