import "./Header.css";

import {
    CalendarDays,
    Sun,
    Bell,
    ChevronDown,
    Menu,
} from "lucide-react";

type HeaderProps = {

    onMenuClick: () => void;

};

function Header({

    onMenuClick,

}: HeaderProps) {

    return (

        <header className="header">

            <div className="header-left">

                <button

                    className="menu-button"

                    onClick={onMenuClick}

                >

                    <Menu size={22} />

                </button>

                <div>

                    <h1>Dashboard</h1>

                    <span>

                        Visão geral da sua performance

                    </span>

                </div>

            </div>

            <div className="header-right">

                <button className="date-picker">

                    <CalendarDays size={18} />

                    <span>

                        01/05/2024 - 31/05/2024

                    </span>

                    <ChevronDown size={16} />

                </button>

                <button className="icon-button">

                    <Sun size={20} />

                </button>

                <button className="icon-button">

                    <Bell size={20} />

                </button>

                <button className="profile-button">

                    <img

                        src="https://i.pravatar.cc/100"

                        alt="Perfil"

                    />

                    <div>

                        <strong>

                            George

                        </strong>

                        <span>

                            Trader Pro

                        </span>

                    </div>

                    <ChevronDown size={16} />

                </button>

            </div>

        </header>

    );

}

export default Header;