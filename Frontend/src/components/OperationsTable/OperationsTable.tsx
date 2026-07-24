import "./OperationsTable.css";

import {
    ArrowUp,
    ArrowDown,
    Play,
    ChevronDown
} from "lucide-react";

const operations = [

    {
        date:"31/05/2024",
        asset:"WIN",
        setup:"Rompimento",
        direction:"buy",
        result:420,
        time:"09:12:24",
        duration:"00:03:15"
    },

    {
        date:"31/05/2024",
        asset:"WDO",
        setup:"VWAP",
        direction:"sell",
        result:-180,
        time:"10:45:10",
        duration:"00:02:41"
    },

    {
        date:"31/05/2024",
        asset:"WIN",
        setup:"Pullback",
        direction:"buy",
        result:320,
        time:"11:23:18",
        duration:"00:01:58"
    },

    {
        date:"31/05/2024",
        asset:"IND",
        setup:"Rompimento",
        direction:"sell",
        result:-120,
        time:"13:32:07",
        duration:"00:04:21"
    },

    {
        date:"31/05/2024",
        asset:"WIN",
        setup:"Rompimento",
        direction:"buy",
        result:520,
        time:"14:05:33",
        duration:"00:02:17"
    }

];

export default function OperationsTable(){

    return(

        <section className="operations-table">

            <div className="operations-header">

                <h3>Últimas Operações</h3>

                <button className="operations-filter">

                    Ver todas

                    <ChevronDown size={16}/>

                </button>

            </div>

            <div className="operations-content">

                <div className="operations-labels">

                    <span>DATA</span>

                    <span>ATIVO</span>

                    <span>SETUP</span>

                    <span>DIREÇÃO</span>

                    <span>RESULTADO</span>

                    <span>HORÁRIO</span>

                    <span>DURAÇÃO</span>

                    <span></span>

                </div>

                <div className="operations-list">

                    {operations.map((item,index)=>(

                        <div
                            key={index}
                            className="operation-row"
                        >

                            <span className="operation-date">

                                {item.date}

                            </span>

                            <span className="operation-asset">

                                {item.asset}

                            </span>

                            <span className="operation-setup">

                                {item.setup}

                            </span>

                            <span className={`operation-direction ${item.direction}`}>

                                {

                                    item.direction === "buy"

                                    ?

                                    <>

                                        <ArrowUp size={14}/>

                                        Compra

                                    </>

                                    :

                                    <>

                                        <ArrowDown size={14}/>

                                        Venda

                                    </>

                                }

                            </span>

                            <span
                                className={`operation-result ${item.result > 0 ? "profit" : "loss"}`}
                            >

                                {

                                    item.result > 0

                                    ?

                                    `R$ ${item.result},00`

                                    :

                                    `-R$ ${Math.abs(item.result)},00`

                                }

                            </span>

                            <span className="operation-time">

                                {item.time}

                            </span>

                            <span className="operation-duration">

                                {item.duration}

                            </span>

                            <button
                                className="operation-action"
                            >

                                <Play size={14}/>

                            </button>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}