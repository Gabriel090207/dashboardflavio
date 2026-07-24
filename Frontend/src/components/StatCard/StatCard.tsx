import "./StatCard.css";

import type { ReactNode } from "react";

type StatCardProps = {
    icon: ReactNode;
    title: string;
    value: string;
    subtitle: string;
    subtitleColor?: string;
};

function StatCard({
    icon,
    title,
    value,
    subtitle,
    subtitleColor = "#24c768",
}: StatCardProps) {
    return (
        <div className="stat-card">

            <div className="stat-card-header">

                <div className="stat-card-icon">
                    {icon}
                </div>

                <span>{title}</span>

            </div>

            <h2>{value}</h2>

            <p style={{ color: subtitleColor }}>
                {subtitle}
            </p>

            <div className="stat-card-chart">

                <svg
                    className="sparkline"
                    viewBox="0 0 180 60"
                    preserveAspectRatio="none"
                >

                    <defs>

                        <linearGradient
                            id="sparkFill"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="0%"
                                stopColor="#0D5BFF"
                                stopOpacity=".45"
                            />

                            <stop
                                offset="100%"
                                stopColor="#0D5BFF"
                                stopOpacity="0"
                            />
                        </linearGradient>

                        <filter
                            id="sparkGlow"
                            x="-50%"
                            y="-50%"
                            width="200%"
                            height="200%"
                        >

                            <feGaussianBlur
                                stdDeviation="3"
                                result="blur"
                            />

                            <feMerge>

                                <feMergeNode in="blur" />

                                <feMergeNode in="SourceGraphic" />

                            </feMerge>

                        </filter>

                    </defs>

                    {/* Área preenchida */}

                    <path
                        d="
                        M0 22
                        L15 17
                        L30 18
                        L45 10
                        L60 12
                        L75 20
                        L90 18
                        L105 15
                        L120 6
                        L135 10
                        L150 17
                        L165 16
                        L180 8
                        L180 60
                        L0 60
                        Z
                        "
                        fill="url(#sparkFill)"
                    />

                    {/* Linha */}

                    <path
                        d="
                        M0 22
                        L15 17
                        L30 18
                        L45 10
                        L60 12
                        L75 20
                        L90 18
                        L105 15
                        L120 6
                        L135 10
                        L150 17
                        L165 16
                        L180 8
                        "
                        fill="none"
                        stroke="#0D5BFF"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        filter="url(#sparkGlow)"
                    />

                </svg>

            </div>

        </div>
    );
}

export default StatCard;