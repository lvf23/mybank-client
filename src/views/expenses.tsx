import { IconPlus } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";

import PageHeader from "@/components/page/header";

import ExpensesDialog from "@/components/expenses/dialog";
import { type ExpenseFormData } from "@/types/form-data/expense";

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

    function handleOnConfirm(expenseFormData: ExpenseFormData) {
        console.log({ expenseFormData });
    }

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
                    onConfirm={handleOnConfirm}
                />
            </div>
        </div>
    );
}
