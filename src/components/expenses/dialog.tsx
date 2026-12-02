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
    DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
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

import { type DialogMode } from "@/types/dialog-mode";
import { type ExpenseFormData } from "@/types/form-data/expense";

import {
    createInputChangeHandler,
    createSelectChangeHandler,
} from "@/utils/form-handlers";

interface ExpensesDialogProps {
    open: boolean;
    mode: DialogMode;
    onOpenChange: (open: boolean) => void;
}

export default function ExpensesDialog({
    open,
    mode,
    onOpenChange,
}: ExpensesDialogProps) {
    const [formData, setFormData] = useState<ExpenseFormData>({
        name: "",
        type: "",
    });

    const handleInputChange =
        createInputChangeHandler<ExpenseFormData>(setFormData);

    const handleSelectChange =
        createSelectChangeHandler<ExpenseFormData>(setFormData);

    const expenseTypesItems = [
        { label: "Daily", value: "daily" },
        { label: "Monthly", value: "monthly" },
        { label: "Yearly", value: "yearly" },
    ];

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
                                onValueChange={handleSelectChange("type")}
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
                    </FieldGroup>
                    <DialogFooter>
                        <DialogClose
                            render={<Button variant="outline">Cancel</Button>}
                        />
                        <Button type="submit">Save changes</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
}
