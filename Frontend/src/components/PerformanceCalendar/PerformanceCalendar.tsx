import "./PerformanceCalendar.css";

import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

const calendarData = [

    { day: "28", type: "empty" },
    { day: "29", type: "empty" },
    { day: "30", type: "empty" },

    { value: "R$ 560", type: "profit" },
    { value: "R$ 820", type: "profit" },
    { value: "-R$ 240", type: "loss" },
    { day: "4", type: "empty" },

    { value: "-R$ 180", type: "loss" },
    { value: "R$ 720", type: "profit" },
    { value: "R$ 310", type: "profit" },
    { value: "-R$ 350", type: "loss" },
    { value: "R$ 1.200", type: "profit" },
    { value: "R$ 980", type: "profit" },
    { day: "11", type: "empty" },

    { day: "12", type: "empty" },
    { value: "R$ 450", type: "profit" },
    { value: "R$ 780", type: "profit" },
    { value: "R$ 320", type: "profit" },
    { value: "R$ 1.450", type: "profit" },
    { value: "-R$ 520", type: "loss" },
    { day: "18", type: "empty" },

    { day: "19", type: "empty" },
    { value: "R$ 230", type: "profit" },
    { value: "R$ 630", type: "profit" },
    { value: "-R$ 120", type: "loss" },
    { value: "R$ 1.100", type: "profit" },
    { value: "-R$ 610", type: "loss" },
    { day: "25", type: "empty" },

    { day: "26", type: "empty" },
    { value: "R$ 850", type: "profit" },
    { value: "R$ 420", type: "profit" },
    { value: "R$ 310", type: "profit" },
    { value: "R$ 710", type: "profit" },
    { value: "R$ 640", type: "profit" },
    { day: "1", type: "empty" }

];

function PerformanceCalendar() {
    return (
        <section className="performance-calendar">

            <header className="performance-calendar__header">

                <h2 className="performance-calendar__title">
                    Calendário de Performance
                </h2>

                <div className="performance-calendar__navigation">

                    <button
                        className="performance-calendar__button"
                        type="button"
                        aria-label="Mês anterior"
                    >
                        <ChevronLeft size={16} />
                    </button>

                    <button
                        className="performance-calendar__month"
                        type="button"
                    >
                        Maio/2024
                    </button>

                    <button
                        className="performance-calendar__button"
                        type="button"
                        aria-label="Próximo mês"
                    >
                        <ChevronRight size={16} />
                    </button>

                </div>

            </header>

            <div className="performance-calendar__weekdays">

                <span>DOM</span>
                <span>SEG</span>
                <span>TER</span>
                <span>QUA</span>
                <span>QUI</span>
                <span>SEX</span>
                <span>SÁB</span>

            </div>

            <div className="performance-calendar__grid">

                {calendarData.map((item, index) => (

                    <div
                        key={index}
                        className={`performance-calendar__day performance-calendar__day--${item.type}`}
                    >

                        {item.day || item.value}

                    </div>

                ))}

            </div>

            <div className="performance-calendar__legend">

                <div>
                    <span className="legend green"></span>
                    Lucro
                </div>

                <div>
                    <span className="legend red"></span>
                    Prejuízo
                </div>

                <div>
                    <span className="legend gray"></span>
                    Sem operações
                </div>

            </div>

        </section>
    );
}

export default PerformanceCalendar;