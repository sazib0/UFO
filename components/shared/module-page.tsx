"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ChevronRight, Download, Home, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export interface StatItem {
  icon: LucideIcon;
  label: string;
  value: string;
  subValue?: string;
  trend?: { value: string; isPositive: boolean };
}

export interface PageTab {
  name: string;
  description?: string;
  columns: string[];
  rows: string[][];
}

export interface QuickLink {
  label: string;
  description: string;
  href: string;
}

export interface PageAlert {
  title: string;
  description: string;
}

export interface Crumb {
  label: string;
  href?: string;
}

interface ModulePageProps {
  breadcrumbs: Crumb[];
  title: string;
  description?: string;
  stats?: StatItem[];
  alert?: PageAlert;
  tabs?: PageTab[];
  links?: QuickLink[];
  children?: ReactNode;
}

export function ModulePage({
  breadcrumbs,
  title,
  description,
  stats,
  alert,
  tabs,
  links,
  children,
}: ModulePageProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filterRows = (rows: string[][]) =>
    rows.filter((row) =>
      row.some((cell) => cell.toLowerCase().includes(searchTerm.toLowerCase()))
    );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="flex items-center gap-1 hover:text-foreground">
          <Home className="h-4 w-4" />
          Home
        </Link>
        {breadcrumbs.map((crumb, index) => (
          <span key={index} className="flex items-center gap-1">
            <ChevronRight className="h-4 w-4" />
            {crumb.href ? (
              <Link href={crumb.href} className="hover:text-foreground">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-foreground">{crumb.label}</span>
            )}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">{title}</h1>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            New
          </Button>
        </div>
      </div>

      {alert && (
        <Alert>
          <AlertTitle>{alert.title}</AlertTitle>
          <AlertDescription>{alert.description}</AlertDescription>
        </Alert>
      )}

      {stats && stats.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  {stat.subValue && (
                    <p className="text-xs text-muted-foreground">{stat.subValue}</p>
                  )}
                  {stat.trend && (
                    <p
                      className={`text-xs ${
                        stat.trend.isPositive ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {stat.trend.value} vs. last period
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {links && links.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <Card className="h-full transition-colors hover:border-primary/50 hover:bg-accent/40">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-medium">{link.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{link.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {tabs && tabs.length > 0 && (
        <Tabs defaultValue={tabs[0].name} className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <TabsList>
              {tabs.map((tab) => (
                <TabsTrigger key={tab.name} value={tab.name}>
                  {tab.name}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="relative sm:w-72">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          {tabs.map((tab) => {
            const rows = filterRows(tab.rows);
            return (
              <TabsContent key={tab.name} value={tab.name} className="space-y-4">
                {tab.description && (
                  <p className="text-sm text-muted-foreground">{tab.description}</p>
                )}
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        {tab.columns.map((column) => (
                          <TableHead key={column}>{column}</TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {rows.length === 0 ? (
                        <TableRow>
                          <TableCell
                            colSpan={tab.columns.length}
                            className="h-24 text-center text-muted-foreground"
                          >
                            No results found.
                          </TableCell>
                        </TableRow>
                      ) : (
                        rows.map((row, rowIndex) => (
                          <TableRow key={rowIndex}>
                            {row.map((cell, cellIndex) => (
                              <TableCell key={cellIndex}>{cell}</TableCell>
                            ))}
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      )}

      {children}
    </div>
  );
}
