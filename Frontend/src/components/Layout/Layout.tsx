import { useState } from "react";

import "./Layout.css";

import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";

type LayoutProps = {

    children: React.ReactNode;

};

function Layout({

    children,

}: LayoutProps) {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (

        <div className="layout">

            <Sidebar

                open={sidebarOpen}

                onClose={() => setSidebarOpen(false)}

            />

            <div className="layout-main">

                <Header

                    onMenuClick={() =>

                        setSidebarOpen(true)

                    }

                />

                <main className="layout-content">

                    {children}

                </main>

            </div>

        </div>

    );

}

export default Layout;