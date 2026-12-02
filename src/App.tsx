import { Outlet } from "react-router";

import AppHeader from "@/components/app-header";
import Main from "@/components/main";

export function App() {
    return (
        <>
            <AppHeader />
            <Main>
                <Outlet />
            </Main>
        </>
    );
}

export default App;
