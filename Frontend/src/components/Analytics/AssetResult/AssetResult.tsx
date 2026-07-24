import "./AssetResult.css";

type AssetData = {
    name:string;
    value:number;
    color:string;
};

const assetData:AssetData[] = [

    {
        name:"WIN",
        value:42,
        color:"#2F7BFF",
    },

    {
        name:"WDO",
        value:28,
        color:"#22C55E",
    },

    {
        name:"NASDAQ",
        value:18,
        color:"#A855F7",
    },

    {
        name:"S&P 500",
        value:12,
        color:"#F59E0B",
    },

];

const totalResult = 12480;

const radius = 72;
const circumference = 2 * Math.PI * radius;

const formatCurrency = (value:number) => {

    return new Intl.NumberFormat("pt-BR", {

        style:"currency",
        currency:"BRL",
        maximumFractionDigits:0,

    }).format(value);

};

export default function AssetResult(){

    let accumulatedPercentage = 0;

    return(

        <article className="asset-result">

            <header className="asset-result-header">

                <div>

                    <h3>Resultado por Ativo</h3>

                    <span>
                        Distribuição do lucro por mercado
                    </span>

                </div>

                <div className="asset-result-badge">

                    <span className="asset-result-badge-dot"/>

                    Ativos

                </div>

            </header>

            <div className="asset-result-content">

                <div className="asset-chart-area">

                    <svg
                        className="asset-donut"
                        viewBox="0 0 220 220"
                        role="img"
                        aria-label="Gráfico de resultado por ativo"
                    >

                        <defs>

                            <filter
                                id="assetDonutGlow"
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

                                    <feMergeNode in="blur"/>

                                    <feMergeNode in="SourceGraphic"/>

                                </feMerge>

                            </filter>

                            <radialGradient
                                id="assetCenterGlow"
                                cx="50%"
                                cy="50%"
                                r="50%"
                            >

                                <stop
                                    offset="0%"
                                    stopColor="rgba(47,123,255,.13)"
                                />

                                <stop
                                    offset="70%"
                                    stopColor="rgba(47,123,255,.03)"
                                />

                                <stop
                                    offset="100%"
                                    stopColor="rgba(47,123,255,0)"
                                />

                            </radialGradient>

                        </defs>

                        <circle
                            className="asset-center-glow"
                            cx="110"
                            cy="110"
                            r="82"
                            fill="url(#assetCenterGlow)"
                        />

                        <circle
                            className="asset-donut-track"
                            cx="110"
                            cy="110"
                            r={radius}
                        />

                        {assetData.map((asset) => {

                            const segmentLength =
                                circumference * (asset.value / 100);

                            const segmentOffset =
                                circumference *
                                (accumulatedPercentage / 100);

                            accumulatedPercentage += asset.value;

                            return(

                                <circle
                                    key={asset.name}
                                    className="asset-donut-segment"
                                    cx="110"
                                    cy="110"
                                    r={radius}
                                    stroke={asset.color}
                                    strokeDasharray={
                                        `${segmentLength} ${circumference - segmentLength}`
                                    }
                                    strokeDashoffset={-segmentOffset}
                                    style={{

                                        filter:`drop-shadow(0 0 6px ${asset.color}55)`,

                                    }}
                                />

                            );

                        })}

                        <circle
                            className="asset-donut-inner"
                            cx="110"
                            cy="110"
                            r="49"
                        />

                        <text
                            className="asset-center-label"
                            x="110"
                            y="95"
                            textAnchor="middle"
                        >
                            Resultado
                        </text>

                        <text
                            className="asset-center-value"
                            x="110"
                            y="119"
                            textAnchor="middle"
                        >
                            {formatCurrency(totalResult)}
                        </text>

                        <text
                            className="asset-center-period"
                            x="110"
                            y="139"
                            textAnchor="middle"
                        >
                            no período
                        </text>

                    </svg>

                </div>

                <div className="asset-legend">

                    {assetData.map((asset) => (

                        <div
                            className="asset-legend-item"
                            key={asset.name}
                        >

                            <div className="asset-legend-info">

                                <span
                                    className="asset-legend-dot"
                                    style={{
                                        background:asset.color,
                                        boxShadow:`0 0 8px ${asset.color}80`,
                                    }}
                                />

                                <span className="asset-legend-name">
                                    {asset.name}
                                </span>

                            </div>

                            <strong>
                                {asset.value}%
                            </strong>

                        </div>

                    ))}

                </div>

            </div>

        </article>

    );

}