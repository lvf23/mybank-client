"use client";
import { Link } from "react-router";

import { IconPlus } from "@tabler/icons-react";
import { IconChevronDown } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AppHeaderCreateDropdown() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <Button variant="outline" size="sm">
                        <IconPlus className="h-4 w-4" />
                        <span className="ml-2">Create</span>
                        <IconChevronDown stroke={2} />
                    </Button>
                }
            />
            <DropdownMenuContent>
                <DropdownMenuItem>
                    <Link to="/expenses">Expenses</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    {/* <Link to="/income">Income</Link> */}
                    Income
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
