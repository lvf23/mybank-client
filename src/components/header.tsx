import "@/styles/components/header.css";

import logo from "@/assets/react.svg";

export default function Header() {
    return (
        <header>
            <a href="/" className="logo">
                <img src={logo} alt="" />
                <span>MyBank</span>
            </a>
        </header>
    );
}
