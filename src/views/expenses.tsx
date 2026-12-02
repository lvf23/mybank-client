import { IconPlus } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";

import PageHeader from "@/components/page/header";

import ExpensesDialog from "@/components/expenses/dialog";

import { useState } from "react";

import { type DialogMode } from "@/types/dialog-mode";

export default function Expenses() {
    const [expensesDialogOpen, setExpensesDialogOpen] = useState(false);
    const [expensesDialogMode, setExpensesDialogMode] =
        useState<DialogMode>("add");

    const openExpensesDialog = (mode: DialogMode) => {
        setExpensesDialogMode(mode);
        setExpensesDialogOpen(true);
    };

    return (
        <div className="expenses-view">
            <PageHeader>
                <h1>Expenses</h1>
                <Button onClick={() => openExpensesDialog("add")}>
                    <IconPlus />
                    Add Expense
                </Button>
            </PageHeader>
            <div>
                <p>No expenses found.</p>
                <ExpensesDialog
                    mode={expensesDialogMode}
                    open={expensesDialogOpen}
                    onOpenChange={setExpensesDialogOpen}
                />
            </div>
        </div>
    );
}
