
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MessageSquare, Send, BellRing, Users, Mail, Clock, Search, FileText, Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function OfficeCommunicationsPage() {
  const { toast } = useToast();
  const [content, setContent] = React.useState('');
  const [isEnhancing, setIsEnhancing] = React.useState(false);

  const handleSendCircular = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Circular Sent",
      description: "Broadcast successfully delivered to selected student groups.",
    });
  };

  const handleAiEnhance = () => {
    if (!content.trim()) {
      toast({ variant: "destructive", title: "Content Required", description: "Please type something to enhance." });
      return;
    }
    setIsEnhancing(true);
    setTimeout(() => {
      setContent(prev => "OFFICIAL NOTICE:\n\n" + prev.toUpperCase() + "\n\nPlease treat this as urgent. \n\nRegards,\nUniNexus Administration");
      setIsEnhancing(false);
      toast({ title: "AI Enhancement Applied", description: "Message tone adjusted for administrative clarity." });
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Smart Communication Console</h1>
          <p className="text-muted-foreground font-medium">Manage student outreach and circulars with enterprise templates.</p>
        </div>

        <Tabs defaultValue="circulars" className="space-y-6">
          <TabsList className="bg-white border p-1 h-auto rounded-xl">
            <TabsTrigger value="circulars" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white py-2 px-6">
              <BellRing className="mr-2 h-4 w-4" /> Send Circular
            </TabsTrigger>
            <TabsTrigger value="queries" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white py-2 px-6">
              <MessageSquare className="mr-2 h-4 w-4" /> Student Queries
            </TabsTrigger>
            <TabsTrigger value="templates" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white py-2 px-6">
              <FileText className="mr-2 h-4 w-4" /> Templates
            </TabsTrigger>
          </TabsList>

          <TabsContent value="circulars">
            <Card className="border-none shadow-sm max-w-2xl">
              <CardHeader>
                <CardTitle>Broadcast Circular</CardTitle>
                <CardDescription>Send official notices to specific courses or semesters.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSendCircular} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Target Course</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="All Courses" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Courses</SelectItem>
                          <SelectItem value="btech">B.Tech CS</SelectItem>
                          <SelectItem value="bsc">B.Sc Physics</SelectItem>
                          <SelectItem value="mba">MBA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Semester</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="All Semesters" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Semesters</SelectItem>
                          <SelectItem value="1">1st Sem</SelectItem>
                          <SelectItem value="3">3rd Sem</SelectItem>
                          <SelectItem value="5">5th Sem</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Input placeholder="Enter circular subject..." required />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label>Notice Content</Label>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        className="text-[10px] font-bold text-primary hover:bg-primary/5 flex items-center gap-1"
                        onClick={handleAiEnhance}
                        disabled={isEnhancing}
                      >
                        {isEnhancing ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                        Use AI Enhancer
                      </Button>
                    </div>
                    <Textarea 
                      placeholder="Compose your message here..." 
                      className="min-h-[150px]" 
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      required 
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    <Send className="mr-2 h-4 w-4" /> Broadcast Notice
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="queries">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="border-none shadow-sm lg:col-span-1">
                <CardHeader className="pb-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search queries..." className="pl-9" />
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {[
                      { student: 'Bobby', subject: 'Fee Receipt Error', time: '10m ago', unread: true },
                      { student: 'Mike', subject: 'ID Card Delay', time: '1h ago', unread: false },
                      { student: 'Sarah', subject: 'TC Correction', time: '3h ago', unread: false },
                    ].map((q, i) => (
                      <div key={i} className={cn("p-4 hover:bg-slate-50 cursor-pointer transition-colors", q.unread && "bg-primary/5")}>
                        <div className="flex justify-between items-start mb-1">
                          <p className="text-sm font-bold">{q.student}</p>
                          <span className="text-[10px] text-muted-foreground">{q.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{q.subject}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm lg:col-span-2 min-h-[500px] flex flex-col">
                <CardHeader className="border-b bg-muted/5">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">B</div>
                      <div>
                        <CardTitle className="text-sm">Bobby (student-123)</CardTitle>
                        <CardDescription className="text-[10px]">B.Tech Computer Science • 5th Sem</CardDescription>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs font-bold text-primary">View Student Profile</Button>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 p-6 space-y-4">
                  <div className="bg-slate-50 p-4 rounded-xl max-w-[80%]">
                    <p className="text-xs">Hi, my fee receipt for the hostel payment is showing 'Pending' even though I paid it yesterday. Can you please check?</p>
                    <p className="text-[10px] text-muted-foreground mt-2">10:45 AM</p>
                  </div>
                </CardContent>
                <div className="p-4 border-t bg-white space-y-3">
                  <div className="flex gap-2">
                    <Badge variant="outline" className="cursor-pointer hover:bg-slate-50 text-[10px]" onClick={() => toast({ title: "Template Applied", description: "Standard response loaded." })}>Template: Payment Verification</Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-slate-50 text-[10px]" onClick={() => toast({ title: "Template Applied", description: "Standard response loaded." })}>Template: Document Ready</Badge>
                  </div>
                  <div className="flex gap-2">
                    <Input placeholder="Type your reply..." />
                    <Button size="icon" onClick={() => toast({ title: "Reply Sent", description: "Message delivered to Bobby." })}><Send className="h-4 w-4" /></Button>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
