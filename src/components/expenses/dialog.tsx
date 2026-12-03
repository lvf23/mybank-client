import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    // DialogTrigger,
} from "@/components/ui/dialog";
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldTitle,
    FieldContent,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

import { type DialogMode } from "@/types/dialog-mode";
import { type ExpenseFormData } from "@/types/form-data/expense";

import {
    createInputChangeHandler,
    createCustomInputChangeHandler,
} from "@/utils/form-handlers";

import MoneyInput from "@/components/form/money-input";

interface ExpensesDialogProps {
    open: boolean;
    mode: DialogMode;
    data: ExpenseFormData;
    onOpenChange: (open: boolean) => void;
    onConfirm: (expenseFormData: ExpenseFormData) => void;
    clearData: () => ExpenseFormData;
}

export default function ExpensesDialog({
    open,
    mode,
    onOpenChange,
    onConfirm,
    data,
    clearData,
}: ExpensesDialogProps) {
    const [reuseForm, setReuseForm] = useState<boolean>(
        mode === "add" ? true : false
    );
    const [formData, setFormData] = useState<ExpenseFormData>(data);

    const handleInputChange =
        createInputChangeHandler<ExpenseFormData>(setFormData);

    const handleInputCustomChange =
        createCustomInputChangeHandler<ExpenseFormData>(setFormData);

    const handleInputNumberChange = createCustomInputChangeHandler<
        ExpenseFormData,
        number
    >(setFormData);

    const expenseTypesItems = [
        { label: "Daily", value: "daily" },
        { label: "Monthly", value: "monthly" },
        { label: "Yearly", value: "yearly" },
    ];

    function handleOnConfirm() {
        onConfirm(formData);
        setFormData(clearData());

        if (!reuseForm) {
            onOpenChange(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <form>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>
                            {mode === "add" ? "Add Expense" : "Edit Expense"}
                        </DialogTitle>
                        <DialogDescription>
                            {mode === "add"
                                ? "Add a new expense to your list."
                                : "Edit the details of your expense."}
                        </DialogDescription>
                    </DialogHeader>
                    <FieldGroup>
                        <Field>
                            <Label htmlFor="expense-name">Name</Label>
                            <Input
                                id="expense-name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                            />
                        </Field>
                        <Field>
                            <Label htmlFor="expense-type">Type</Label>
                            <Select
                                items={expenseTypesItems}
                                value={formData.type}
                                onValueChange={handleInputCustomChange("type")}
                            >
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Select expense type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {expenseTypesItems.map((item) => (
                                            <SelectItem
                                                key={item.value}
                                                value={item.value}
                                            >
                                                {item.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                        <Field>
                            <Label htmlFor="expense-amount">Amount</Label>
                            <MoneyInput
                                id="expense-amount"
                                name="amount"
                                value={formData.amount}
                                currency="BRL"
                                onChange={handleInputNumberChange("amount")}
                            />
                        </Field>
                    </FieldGroup>
                    <DialogFooter className="expenses-dialog-footer">
                        {mode === "add" && (
                            <FieldLabel>
                                <Field orientation="horizontal">
                                    <Checkbox
                                        id="reuse-form"
                                        checked={reuseForm}
                                        onCheckedChange={setReuseForm}
                                    />
                                    <FieldContent>
                                        <FieldTitle>Reuse form</FieldTitle>
                                    </FieldContent>
                                </Field>
                            </FieldLabel>
                        )}

                        <DialogClose
                            render={<Button variant="outline">Cancel</Button>}
                        />
                        <Button type="submit" onClick={handleOnConfirm}>
                            Confirm
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
}
