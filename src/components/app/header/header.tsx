import "@/styles/components/app/header/header.css";

import logo from "@/assets/react.svg";
import { CreateDropdown } from "@/components/create-dropdown";

export default function AppHeader() {
    return (
        <header className="app-header">
            <a href="/" className="logo">
                <img src={logo} alt="" />
                <span>MyBank</span>
            </a>
            <CreateDropdown />
        </header>
    );
}
