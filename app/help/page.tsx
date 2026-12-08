"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  ChevronRight,
  Home,
  Search,
  Mail,
  Phone,
  MessageCircle,
  FileText,
  Video,
  Bookmark,
  Send,
} from "lucide-react";
import Link from "next/link";

const guides = [
  {
    icon: BookOpen,
    title: "Getting Started",
    description: "Learn the basics of using the financial management system",
    href: "/help/guides/getting-started",
  },
  {
    icon: FileText,
    title: "Documentation",
    description: "Detailed documentation for all features and modules",
    href: "/help/documentation",
  },
  {
    icon: Video,
    title: "Video Tutorials",
    description: "Step-by-step video guides for common tasks",
    href: "/help/tutorials",
  },
  {
    icon: Bookmark,
    title: "Best Practices",
    description: "Recommended workflows and system usage guidelines",
    href: "/help/best-practices",
  },
];

const faqs = [
  {
    question: "How do I create a new transaction?",
    answer: "To create a new transaction, navigate to Accounting > Forms > New Transaction. Fill in the required fields and click 'Save' to complete the process.",
  },
  {
    question: "How can I generate financial reports?",
    answer: "Financial reports can be generated from the Reports section. Select the desired report type, specify the date range and other parameters, then click 'Generate Report'.",
  },
  {
    question: "What should I do if I find an error in a posted transaction?",
    answer: "If you discover an error in a posted transaction, create a reversal entry and then post a new corrected transaction. Contact your supervisor if you need assistance.",
  },
  {
    question: "How do I reconcile bank statements?",
    answer: "Go to Accounting > Bank Reconciliation, select the bank account and statement period. Match the transactions and verify the ending balance matches your bank statement.",
  },
];

type ChatMessage = {
  id: string;
  content: string;
  sender: 'user' | 'support';
  timestamp: Date;
};

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [phoneModalOpen, setPhoneModalOpen] = useState(false);
  const [chatModalOpen, setChatModalOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: 'Hello! How can I help you today?',
      sender: 'support',
      timestamp: new Date(),
    },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle contact form submission
    console.log('Contact form submitted:', contactForm);
    setContactModalOpen(false);
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: newMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setChatMessages([...chatMessages, userMessage]);
    setNewMessage('');

    // Simulate support response
    setTimeout(() => {
      const supportMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: "Thank you for your message. A support representative will respond shortly.",
        sender: 'support',
        timestamp: new Date(),
      };
      setChatMessages(prev => [...prev, supportMessage]);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="flex items-center gap-1 hover:text-foreground">
          <Home className="h-4 w-4" />
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Help Center</span>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Help Center</h1>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search help articles..."
          className="pl-8 max-w-xl"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {guides.map((guide) => {
          const Icon = guide.icon;
          return (
            <Link key={guide.href} href={guide.href}>
              <Card className="h-full hover:bg-accent transition-colors">
                <CardHeader>
                  <div className="rounded-full w-10 h-10 flex items-center justify-center bg-primary/10 mb-2">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{guide.title}</CardTitle>
                  <CardDescription>{guide.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* FAQs */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Frequently Asked Questions</h2>
        <Card>
          <CardContent className="pt-6">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>

      {/* Contact Support */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Need More Help?</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <div className="rounded-full w-10 h-10 flex items-center justify-center bg-primary/10 mb-2">
                <Mail className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">Email Support</CardTitle>
              <CardDescription>
                Send us an email and we'll respond within 24 hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" onClick={() => setContactModalOpen(true)}>
                Contact Support
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="rounded-full w-10 h-10 flex items-center justify-center bg-primary/10 mb-2">
                <Phone className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">Phone Support</CardTitle>
              <CardDescription>
                Available Monday to Friday, 9 AM to 5 PM
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" onClick={() => setPhoneModalOpen(true)}>
                Call Support
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="rounded-full w-10 h-10 flex items-center justify-center bg-primary/10 mb-2">
                <MessageCircle className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">Live Chat</CardTitle>
              <CardDescription>
                Chat with our support team in real-time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" onClick={() => setChatModalOpen(true)}>
                Start Chat
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Contact Form Modal */}
      <Dialog open={contactModalOpen} onOpenChange={setContactModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Contact Support</DialogTitle>
            <DialogDescription>
              Fill out the form below and we'll get back to you within 24 hours.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleContactSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Send Message</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Phone Support Modal */}
      <Dialog open={phoneModalOpen} onOpenChange={setPhoneModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Phone Support</DialogTitle>
            <DialogDescription>
              Call us during business hours (Monday to Friday, 9 AM to 5 PM)
            </DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <div className="flex items-center justify-center gap-4 text-2xl font-semibold">
              <Phone className="h-6 w-6" />
              <span>1-800-123-4567</span>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Our support team is ready to assist you with any questions or concerns.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Live Chat Modal */}
      <Dialog open={chatModalOpen} onOpenChange={setChatModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Live Chat Support</DialogTitle>
            <DialogDescription>
              Chat with our support team in real-time
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col h-[400px]">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    <p>{message.content}</p>
                    <p className="text-xs mt-1 opacity-70">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendMessage} className="border-t p-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
                <Button type="submit" size="icon">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}