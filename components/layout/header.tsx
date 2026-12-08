"use client";

import { HelpCircle, Search, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { NotificationDropdown } from "./notifications/notification-dropdown";
import Link from "next/link";

export function Header() {
  return (
    <header className="flex h-14 items-center border-b px-4 lg:px-6">
      <div className="flex flex-1 items-center gap-4">
        <div className="w-full max-w-xl">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search transactions, reports..."
              className="w-full pl-8"
            />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <NotificationDropdown />
        <Link href="/help">
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-accent"
            aria-label="Help Center"
          >
            <HelpCircle className="h-5 w-5" />
          </Button>
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="User menu"
            >
              <User className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}