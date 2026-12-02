import "@/styles/components/app/main.css";

interface AppMainProps {
    children: React.ReactNode;
}

export default function AppMain({ children }: AppMainProps) {
    return <main className="app-main">{children}</main>;
}
