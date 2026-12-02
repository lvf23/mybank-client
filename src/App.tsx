import { Outlet } from "react-router";

import AppHeader from "@/components/app/header/header";
import AppMain from "@/components/app/main";

export function App() {
    return (
        <>
            <AppHeader />
            <AppMain>
                <Outlet />
            </AppMain>
        </>
    );
}

export default App;
