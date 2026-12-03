import { Outlet } from "react-router";

import { Toaster } from "@/components/ui/toast";

import AppHeader from "@/components/app/header/header";
import AppMain from "@/components/app/main";

export function App() {
    return (
        <>
            <AppHeader />
            <AppMain>
                <Outlet />
            </AppMain>
            <Toaster />
        </>
    );
}

export default App;
