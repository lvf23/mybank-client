import { Outlet } from "react-router";

import Header from "@/components/header";
import Main from "@/components/main";

export function App() {
    return (
        <>
            <Header />
            <Main>
                <Outlet />
            </Main>
        </>
    );
}

export default App;
