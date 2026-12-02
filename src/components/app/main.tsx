import "@/styles/components/app/main.css";

interface MainProps {
    children: React.ReactNode;
}

export default function Main({ children }: MainProps) {
    return <main className="app-main">{children}</main>;
}
