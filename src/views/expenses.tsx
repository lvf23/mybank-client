import { IconPlus } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";

import PageHeader from "@/components/page/header";

export default function Expenses() {
    return (
        <div className="expenses-view">
            <PageHeader>
                <h1>Expenses</h1>
                <Button>
                    <IconPlus />
                    Add Expense
                </Button>
            </PageHeader>
            <div>
                <p>No expenses found.</p>
            </div>
        </div>
    );
}
