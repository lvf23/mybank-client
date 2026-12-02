import "@/styles/components/app/header/header.css";

import logo from "@/assets/react.svg";
import { AppHeaderCreateDropdown } from "@/components/app/header/create-dropdown";

export default function AppHeader() {
    return (
        <header className="app-header">
            <a href="/" className="logo">
                <img src={logo} alt="" />
                <span>MyBank</span>
            </a>
            <AppHeaderCreateDropdown />
        </header>
    );
}
