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

import { type DialogMode } from "@/types/dialog-mode";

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
                            <Label htmlFor="name-1">Name</Label>
                            <Input
                                id="name-1"
                                name="name"
                                defaultValue="Pedro Duarte"
                            />
                        </Field>
                        <Field>
                            <Label htmlFor="username-1">Username</Label>
                            <Input
                                id="username-1"
                                name="username"
                                defaultValue="@peduarte"
                            />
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
