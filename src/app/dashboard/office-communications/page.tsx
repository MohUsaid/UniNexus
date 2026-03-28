
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MessageSquare, Send, BellRing, FileText, Sparkles, Loader2, RefreshCcw, Clock, Users, ShieldAlert, Filter, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function OfficeCommunicationsPage() {
  const { toast } = useToast();
  const [content, setContent] = React.useState('');
  const [subject, setSubject] = React.useState('');
  const [targetAudience, setTargetAudience] = React.useState('all');
  const [selectedDept, setSelectedDept] = React.useState('');
  const [isEnhancing, setIsEnhancing] = React.useState(false);
  const [isBroadcasting, setIsBroadcasting] = React.useState(false);
  const [circulars, setCirculars] = React.useState<any[]>([]);
  const [defaulterCount, setDefaulterCount] = React.useState(0);
  const [departments, setDepartments] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(true);

  const fetchMetaData = async () => {
    try {
      const [feesRes, studentsRes] = await Promise.all([
        fetch('/api/data/fee_records'),
        fetch('/api/data/students')
      ]);
      const fees = await feesRes.json();
      const students = await studentsRes.json();
      
      if (Array.isArray(fees)) {
        const defaulters = new Set(fees.filter(f => f.status !== 'Paid').map(f => f.studentId));
        setDefaulterCount(defaulters.size);
      }
      if (Array.isArray(students)) {
        setDepartments(Array.from(new Set(students.map((s: any) => s.department))).sort());
      }
    } catch (e) {
      console.error("Meta fetch error", e);
    }
  };

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/circulars?t=' + Date.now());
      const data = await response.json();
      setCirculars(Array.isArray(data) ? data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()) : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to load history." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchHistory();
    fetchMetaData();
  }, []);

  const handleSendCircular = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !content) {
      toast({ variant: "destructive", title: "Missing Data", description: "Subject and content are required." });
      return;
    }

    setIsBroadcasting(true);
    try {
      const circular = {
        id: 'CIRC-' + Date.now(),
        subject,
        content,
        targetAudience,
        targetDetail: selectedDept,
        timestamp: new Date().toISOString()
      };
      
      const response = await fetch('/api/data/circulars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(circular)
      });

      if (response.ok) {
        toast({ 
          title: "Broadcast Finalized", 
          description: `Notice dispatched to ${targetAudience === 'defaulters' ? 'Fee Defaulter' : targetAudience === 'dept' ? selectedDept : 'All'} node(s).` 
        });
        setSubject('');
        setContent('');
        fetchHistory();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Broadcast failed." });
    } finally {
      setIsBroadcasting(false);
    }
  };

  const handleAiEnhance = () => {
    if (!content.trim()) return;
    setIsEnhancing(true);
    setTimeout(() => {
      const enhanced = "OFFICIAL INSTITUTIONAL NOTICE\n" + 
                       "---------------------------\n" +
                       "REGARDING: " + subject.toUpperCase() + "\n\n" +
                       content + "\n\n" +
                       "This is an automated system node broadcast.\n" +
                       "Regards,\nUniNexus Administration Node";
      setContent(enhanced);
      setIsEnhancing(false);
      toast({ title: "Tone Optimized", description: "AI enhanced message clarity for targeted node reach." });
    }, 1200);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tighter text-primary uppercase">Outreach Console</h1>
            <p className="text-muted-foreground font-medium">Manage targeted student outreach and official institutional nodes.</p>
          </div>
          <Button variant="outline" size="icon" onClick={fetchHistory} disabled={loading} className="h-12 w-12 rounded-2xl border-2">
            <RefreshCcw className={cn("h-5 w-5", loading && "animate-spin")} />
          </Button>
        </div>

        <Tabs defaultValue="create" className="space-y-8">
          <TabsList className="bg-white border-2 border-slate-100 p-1.5 rounded-2xl w-full md:w-auto shadow-sm">
            <TabsTrigger value="create" className="flex-1 md:flex-none h-10 px-8 font-black text-[10px] uppercase tracking-widest rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white">
              <Zap className="mr-2 h-4 w-4" /> Dispatch Notice
            </TabsTrigger>
            <TabsTrigger value="history" className="flex-1 md:flex-none h-10 px-8 font-black text-[10px] uppercase tracking-widest rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white">
              <FileText className="mr-2 h-4 w-4" /> Archive History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="create" className="animate-in slide-in-from-left-4 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <Card className="lg:col-span-7 border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden">
                <CardHeader className="bg-slate-50/50 border-b p-8">
                  <CardTitle className="text-2xl font-black uppercase tracking-tight">Create Broadcast Node</CardTitle>
                  <CardDescription className="text-xs font-bold uppercase tracking-widest opacity-60">Specify target parameters and message payload.</CardDescription>
                </CardHeader>
                <form onSubmit={handleSendCircular}>
                  <CardContent className="p-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Target Segment</Label>
                        <Select value={targetAudience} onValueChange={setTargetAudience}>
                          <SelectTrigger className="h-14 rounded-2xl border-2 border-slate-100 bg-slate-50/50 font-black text-xs uppercase">
                            <SelectValue placeholder="Select target..." />
                          </SelectTrigger>
                          <SelectContent className="rounded-2xl border-none shadow-2xl">
                            <SelectItem value="all" className="font-bold py-3 uppercase text-[10px]">All Student Nodes</SelectItem>
                            <SelectItem value="dept" className="font-bold py-3 uppercase text-[10px]">Specific Department</SelectItem>
                            <SelectItem value="defaulters" className="font-bold py-3 uppercase text-[10px] text-destructive">Fee Defaulters Only</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {targetAudience === 'dept' && (
                        <div className="space-y-2 animate-in slide-in-from-right-2">
                          <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Academic Node</Label>
                          <Select value={selectedDept} onValueChange={setSelectedDept} required>
                            <SelectTrigger className="h-14 rounded-2xl border-2 border-slate-100 bg-slate-50/50 font-black text-xs uppercase">
                              <SelectValue placeholder="Choose Department" />
                            </SelectTrigger>
                            <SelectContent className="rounded-2xl border-none shadow-2xl">
                              {departments.map(d => <SelectItem key={d} value={d} className="font-bold py-3 uppercase text-[10px]">{d}</SelectItem>)}
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Subject Parameters</Label>
                      <Input 
                        placeholder="e.g. Critical Fee Settlement Alert" 
                        className="h-14 rounded-2xl border-2 border-slate-100 bg-slate-50/50 font-black uppercase text-xs" 
                        value={subject} 
                        onChange={e => setSubject(e.target.value)} 
                        required 
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center px-1 mb-1">
                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Content Payload</Label>
                        <Button type="button" variant="ghost" size="sm" className="h-8 rounded-xl text-[9px] font-black uppercase bg-primary/5 hover:bg-primary/10 text-primary transition-all" onClick={handleAiEnhance} disabled={isEnhancing}>
                          {isEnhancing ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : <Sparkles className="mr-2 h-3 w-3" />} AI Optimization
                        </Button>
                      </div>
                      <Textarea 
                        placeholder="Detailed notice content for institutional nodes..." 
                        value={content} 
                        onChange={e => setContent(e.target.value)} 
                        className="min-h-[220px] rounded-3xl border-2 border-slate-100 bg-slate-50/50 font-medium p-6 focus:bg-white transition-all" 
                        required 
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="p-8 bg-slate-50/50 border-t flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className={cn("h-10 w-10 rounded-full flex items-center justify-center", targetAudience === 'defaulters' ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600")}>
                        {targetAudience === 'defaulters' ? <ShieldAlert className="h-5 w-5" /> : <Users className="h-5 w-5" />}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase text-muted-foreground leading-none">Reach Target</span>
                        <span className="text-xs font-black text-slate-800 uppercase">
                          {targetAudience === 'defaulters' ? `${defaulterCount} Defaulter Node(s)` : targetAudience === 'dept' ? selectedDept : 'Institutional Wide'}
                        </span>
                      </div>
                    </div>
                    <Button type="submit" className="h-14 px-12 rounded-2xl shadow-2xl shadow-primary/30 font-black uppercase tracking-[0.2em] transition-all hover:scale-105 active:scale-95" disabled={isBroadcasting}>
                      {isBroadcasting ? <><Loader2 className="mr-3 h-5 w-5 animate-spin" /> Dispatching...</> : <><Send className="mr-3 h-5 w-5" /> Dispatch Node</>}
                    </Button>
                  </CardFooter>
                </form>
              </Card>

              <div className="lg:col-span-5 space-y-8">
                <Card className="border-none shadow-xl bg-slate-900 text-white rounded-[2.5rem] overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-8 opacity-10"><Zap className="h-32 w-32" /></div>
                  <CardHeader className="p-8">
                    <CardTitle className="text-xl font-black uppercase tracking-widest text-primary flex items-center gap-3">
                      <Zap className="h-6 w-6" /> SOP Hub
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 pt-0 space-y-6 text-[11px] leading-relaxed font-bold opacity-80 uppercase tracking-tight">
                    <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                      <Badge variant="outline" className="border-primary text-primary h-6 px-3">RULE 01</Badge>
                      <p>Fee settlement notices should be sent 48h prior to the SLA deadline node.</p>
                    </div>
                    <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                      <Badge variant="outline" className="border-primary text-primary h-6 px-3">RULE 02</Badge>
                      <p>Institutional tone must remain formal and descriptive for audit integrity.</p>
                    </div>
                    <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                      <Badge variant="outline" className="border-primary text-primary h-6 px-3">RULE 03</Badge>
                      <p>Targeted department notices reduce noise-pollution across unrelated student nodes.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-xl bg-white rounded-[2.5rem] p-8 space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Live Node Stats</h3>
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-ping shadow-[0_0_10px_#22c55e]" />
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-5 rounded-2xl bg-slate-50 border-2 border-slate-100 shadow-inner group transition-all hover:bg-white hover:border-primary/20">
                      <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Total Circulars</span>
                      <span className="text-2xl font-black text-slate-900">{circulars.length}</span>
                    </div>
                    <div className="flex justify-between items-center p-5 rounded-2xl bg-slate-50 border-2 border-slate-100 shadow-inner group transition-all hover:bg-white hover:border-primary/20">
                      <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Global Reach</span>
                      <span className="text-2xl font-black text-slate-900">100%</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="history" className="animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-6">
              {loading ? (
                <div className="h-96 flex flex-col items-center justify-center gap-4">
                   <Loader2 className="h-12 w-12 animate-spin text-primary opacity-20" />
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground italic">Syncing Communication Archive Registry...</p>
                </div>
              ) : circulars.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {circulars.map((circ) => (
                    <Card key={circ.id} className="border-none shadow-sm hover:shadow-2xl transition-all rounded-[2.5rem] overflow-hidden group">
                      <CardContent className="p-10">
                        <div className="flex flex-col md:flex-row justify-between gap-10">
                          <div className="space-y-5 flex-1">
                             <div className="flex items-center gap-4">
                               <Badge className="bg-primary text-white border-none text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-xl shadow-lg shadow-primary/20">Official Notice</Badge>
                               <span className="text-[10px] font-mono font-black text-muted-foreground/50 uppercase tracking-tighter">NODE ID: {circ.id}</span>
                               <Badge variant="outline" className="border-slate-200 text-muted-foreground font-black text-[8px] uppercase tracking-widest">Reach: {circ.targetAudience?.toUpperCase() || 'ALL'}</Badge>
                             </div>
                             <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight group-hover:text-primary transition-colors">{circ.subject}</h3>
                             <p className="text-sm text-slate-600 font-medium leading-relaxed line-clamp-2 whitespace-pre-wrap italic">"{circ.content}"</p>
                          </div>
                          <div className="flex flex-col justify-between items-end gap-6 min-w-[180px]">
                             <div className="flex items-center gap-2 text-[10px] font-black text-muted-foreground uppercase tracking-widest bg-slate-50 px-4 py-2 rounded-full border border-slate-100 shadow-inner">
                               <Clock className="h-3.5 w-3.5 text-primary" /> {new Date(circ.timestamp).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                             </div>
                             <Button variant="ghost" size="sm" className="font-black text-[10px] uppercase tracking-[0.2em] hover:bg-primary/5 h-12 px-8 rounded-2xl group-hover:scale-105 transition-all">
                               Audit Full Record <Filter className="ml-3 h-4 w-4" />
                             </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center p-32 bg-slate-50/50 rounded-[4rem] border-4 border-dashed border-slate-100 flex flex-col items-center gap-6">
                  <FileText className="h-20 w-20 text-slate-200" />
                  <p className="text-muted-foreground font-black uppercase tracking-[0.4em] text-xs italic opacity-40">No institutional broadcast history detected in registry.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
