import { IconPlus } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

import PageHeader from "@/components/page/header";

import ExpensesDialog from "@/components/expenses/dialog";
import { type ExpenseFormData } from "@/types/form-data/expense";

import { useState } from "react";

import { type DialogMode } from "@/types/dialog-mode";

import "@/styles/components/expenses/dialog.css";

function getInitialExpenseFormData(): ExpenseFormData {
    return {
        name: "",
        type: "",
        amount: 0,
    };
}

export default function Expenses() {
    const [expensesDialogOpen, setExpensesDialogOpen] = useState(false);
    const [expensesDialogMode, setExpensesDialogMode] =
        useState<DialogMode>("add");
    const [expensesDialogData, setExpensesDialogData] =
        useState<ExpenseFormData>(getInitialExpenseFormData());

    const [expensesDialogKey, setExpensesDialogKey] = useState(0);

    const openExpensesDialog = (mode: DialogMode, data: ExpenseFormData) => {
        handleExpensesDialogKey();

        setExpensesDialogMode(mode);
        setExpensesDialogData(data);
        setExpensesDialogOpen(true);
    };

    function handleOnConfirm(expenseFormData: ExpenseFormData) {
        console.log({ expenseFormData });

        toast.add({
            title: "Expense saved",
            description: `Expense has been saved successfully.`,
            type: "success",
        });
    }

    function handleExpensesDialogKey() {
        setExpensesDialogKey((prevKey) =>
            prevKey >= Number.MAX_SAFE_INTEGER ? 0 : prevKey + 1
        );
    }

    function handleClearData() {
        handleExpensesDialogKey();

        return getInitialExpenseFormData();
    }

    return (
        <div className="expenses-view">
            <PageHeader>
                <h1>Expenses</h1>
                <Button
                    onClick={() =>
                        openExpensesDialog("add", getInitialExpenseFormData())
                    }
                >
                    <IconPlus />
                    Add Expense
                </Button>
            </PageHeader>
            <div>
                <p>No expenses found.</p>
                <ExpensesDialog
                    key={expensesDialogKey}
                    mode={expensesDialogMode}
                    open={expensesDialogOpen}
                    data={expensesDialogData}
                    clearData={handleClearData}
                    onOpenChange={setExpensesDialogOpen}
                    onConfirm={handleOnConfirm}
                />
            </div>
        </div>
    );
}
