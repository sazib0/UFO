"use client";

import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface HighlightCardProps {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}

export function HighlightCard({ icon: Icon, title, children }: HighlightCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="rounded-full p-2 bg-primary/10">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <div>{children}</div>
    </Card>
  );
}