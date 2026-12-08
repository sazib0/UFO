"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Home, Info, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export interface FormField {
  name: string;
  label: string;
  type?: "text" | "number" | "date" | "textarea" | "select";
  options?: string[];
  placeholder?: string;
  defaultValue?: string;
}

export interface FormSection {
  title: string;
  description?: string;
  fields: FormField[];
}

export interface ReferenceLink {
  label: string;
  description: string;
  href: string;
}

interface FormPageProps {
  breadcrumbs: { label: string; href?: string }[];
  title: string;
  description?: string;
  sections: FormSection[];
  submitLabel?: string;
  guidelines?: string[];
  relatedLinks?: ReferenceLink[];
}

export function FormPage({
  breadcrumbs,
  title,
  description,
  sections,
  submitLabel = "Save",
  guidelines,
  relatedLinks,
}: FormPageProps) {
  const [submitted, setSubmitted] = useState(false);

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

      <div>
        <h1 className="text-3xl font-bold">{title}</h1>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>

      {submitted && (
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Saved successfully</AlertTitle>
          <AlertDescription>
            Your entry has been recorded. You can continue editing or start a new entry.
          </AlertDescription>
        </Alert>
      )}

      <div className={relatedLinks ? "grid gap-6 lg:grid-cols-3" : ""}>
        <div className={relatedLinks ? "space-y-6 lg:col-span-2" : "space-y-6"}>
          {sections.map((section) => (
            <Card key={section.title}>
              <CardHeader>
                <CardTitle>{section.title}</CardTitle>
                {section.description && (
                  <CardDescription>{section.description}</CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  {section.fields.map((field) => (
                    <div
                      key={field.name}
                      className={field.type === "textarea" ? "space-y-2 sm:col-span-2" : "space-y-2"}
                    >
                      <Label htmlFor={field.name}>{field.label}</Label>
                      {field.type === "select" ? (
                        <Select defaultValue={field.defaultValue}>
                          <SelectTrigger id={field.name}>
                            <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                          </SelectTrigger>
                          <SelectContent>
                            {(field.options ?? []).map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : field.type === "textarea" ? (
                        <Textarea
                          id={field.name}
                          rows={4}
                          placeholder={field.placeholder}
                          defaultValue={field.defaultValue}
                        />
                      ) : (
                        <Input
                          id={field.name}
                          type={field.type ?? "text"}
                          placeholder={field.placeholder}
                          defaultValue={field.defaultValue}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}

          <div className="flex justify-end gap-2">
            <Button variant="outline">Clear</Button>
            <Button onClick={() => setSubmitted(true)}>
              <Save className="mr-2 h-4 w-4" />
              {submitLabel}
            </Button>
          </div>
        </div>

        {relatedLinks && (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Related Pages</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {relatedLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <div className="rounded-md border p-3 transition-colors hover:border-primary/50 hover:bg-accent/40">
                      <p className="text-sm font-medium">{link.label}</p>
                      <p className="text-xs text-muted-foreground">{link.description}</p>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
            {guidelines && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Guidelines</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc space-y-2 pl-4 text-sm text-muted-foreground">
                    {guidelines.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
