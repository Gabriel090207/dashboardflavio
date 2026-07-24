import "./AIInsights.css";

import {
    Brain,
    Clock3,
    TrendingUp,
    CalendarDays,
    Wallet,
    Target,
} from "lucide-react";

function AIInsights() {
    return (
        <section className="ai-insights">

            <div className="ai-header">

                <h3>IA Insights</h3>

            </div>

            <div className="ai-grid">

                <div className="ai-item">

                    <div className="ai-icon">
                        <Brain size={18} />
                    </div>

                    <div>

                        <strong>Seu melhor horário é entre 09:15 e 10:30</strong>

                        <span>Você ganha 82% das vezes nesse período.</span>

                    </div>

                </div>

                <div className="ai-item">

                    <div className="ai-icon success">
                        <Clock3 size={18} />
                    </div>

                    <div>

                        <strong>Evite operar após 15:40</strong>

                        <span>Seu lucro médio cai 42% depois desse horário.</span>

                    </div>

                </div>

                <div className="ai-item">

                    <div className="ai-icon">
                        <TrendingUp size={18} />
                    </div>

                    <div>

                        <strong>WIN é seu melhor ativo</strong>

                        <span>Lucro 37% maior que o segundo colocado.</span>

                    </div>

                </div>

                <div className="ai-item">

                    <div className="ai-icon success">
                        <CalendarDays size={18} />
                    </div>

                    <div>

                        <strong>Quinta-feira é seu melhor dia</strong>

                        <span>34% do seu lucro semanal vem desse dia.</span>

                    </div>

                </div>

                <div className="ai-item">

                    <div className="ai-icon">
                        <Wallet size={18} />
                    </div>

                    <div>

                        <strong>Lote ideal: 2 contratos</strong>

                        <span>Seu Profit Factor aumenta para 2.89.</span>

                    </div>

                </div>

                <div className="ai-item">

                    <div className="ai-icon success">
                        <Target size={18} />
                    </div>

                    <div>

                        <strong>Setup Rompimento tem melhor resultado</strong>

                        <span>Expectativa de R$ 78,45 por operação.</span>

                    </div>

                </div>

            </div>

           

        </section>
    );
}

export default AIInsights;