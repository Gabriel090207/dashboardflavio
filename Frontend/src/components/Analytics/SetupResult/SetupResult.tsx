import "./SetupResult.css";

type SetupData = {
    name: string;
    wins: number;
    color: string;
};

const setups: SetupData[] = [
    {
        name: "Pullback",
        wins: 94,
        color: "#2F7BFF",
    },
    {
        name: "Rompimento",
        wins: 81,
        color: "#22C55E",
    },
    {
        name: "Reversão",
        wins: 67,
        color: "#A855F7",
    },
];

const maxValue = Math.max(...setups.map(item => item.wins));

export default function SetupResult() {

    return (

        <article className="setup-result">

            <header className="setup-result-header">

                <div>

                    <h3>Performance dos Setups</h3>

                    <span>
                        Eficiência das estratégias utilizadas
                    </span>

                </div>

                <div className="setup-result-badge">

                    <span className="setup-badge-dot" />

                    Setups

                </div>

            </header>

            <div className="setup-list">

                {setups.map((setup) => (

                    <div
                        className="setup-item"
                        key={setup.name}
                    >

                        <div className="setup-top">

                            <div className="setup-title">

                                <span
                                    className="setup-color"
                                    style={{
                                        background: setup.color,
                                        boxShadow: `0 0 8px ${setup.color}90`,
                                    }}
                                />

                                <span>{setup.name}</span>

                            </div>

                            <strong>

                                {setup.wins}%

                            </strong>

                        </div>

                        <div className="setup-progress">

                            <div
                                className="setup-progress-fill"
                                style={{
                                    width: `${(setup.wins / maxValue) * 100}%`,
                                    background: `linear-gradient(90deg, ${setup.color}, ${setup.color}BB)`
                                }}
                            />

                        </div>

                    </div>

                ))}

            </div>

        </article>

    );

}