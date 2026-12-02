import "@/styles/components/page/header.css";

interface PageHeaderProps {
    children: React.ReactNode;
}

export default function PageHeader({ children }: PageHeaderProps) {
    return <header className="page-header">{children}</header>;
}
