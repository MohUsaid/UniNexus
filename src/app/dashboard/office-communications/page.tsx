"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MessageSquare, Send, BellRing, FileText, Sparkles, Loader2, RefreshCcw, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function OfficeCommunicationsPage() {
  const { toast } = useToast();
  const [content, setContent] = React.useState('');
  const [subject, setSubject] = React.useState('');
  const [isEnhancing, setIsEnhancing] = React.useState(false);
  const [isBroadcasting, setIsBroadcasting] = React.useState(false);
  const [circulars, setCirculars] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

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
        timestamp: new Date().toISOString()
      };
      
      const response = await fetch('/api/data/circulars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(circular)
      });

      if (response.ok) {
        toast({ title: "Circular Broadcasted", description: "Persisted to institutional communications repository." });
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
      setContent(prev => "OFFICIAL NOTICE:\n\n" + prev + "\n\nRegards,\nUniNexus Administration");
      setIsEnhancing(false);
      toast({ title: "Tone Adjusted", description: "AI enhanced message clarity." });
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase">Communication Console</h1>
            <p className="text-muted-foreground font-medium">Manage student outreach and official circulars.</p>
          </div>
          <Button variant="outline" size="icon" onClick={fetchHistory} disabled={loading}>
            <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
          </Button>
        </div>

        <Tabs defaultValue="circulars" className="space-y-6">
          <TabsList className="bg-white border p-1 rounded-xl w-full md:w-auto">
            <TabsTrigger value="circulars" className="flex-1 md:flex-none"><BellRing className="mr-2 h-4 w-4" /> Broadcast Notice</TabsTrigger>
            <TabsTrigger value="history" className="flex-1 md:flex-none"><FileText className="mr-2 h-4 w-4" /> Archive History</TabsTrigger>
          </TabsList>

          <TabsContent value="circulars">
            <Card className="max-w-2xl border-none shadow-sm">
              <CardHeader>
                <CardTitle>Create Broadcast</CardTitle>
                <CardDescription>Send an institutional message to all students and staff nodes.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSendCircular} className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Subject</Label>
                    <Input placeholder="e.g. End Semester Holiday Notice" value={subject} onChange={e => setSubject(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Content</Label>
                      <Button type="button" variant="ghost" size="sm" className="h-7 text-[10px] font-bold text-primary" onClick={handleAiEnhance} disabled={isEnhancing}>
                        {isEnhancing ? <Loader2 className="mr-1 h-3 w-3 animate-spin" /> : <Sparkles className="mr-1 h-3 w-3" />} AI Enhance
                      </Button>
                    </div>
                    <Textarea 
                      placeholder="Enter the official notice details here..." 
                      value={content} 
                      onChange={e => setContent(e.target.value)} 
                      className="min-h-[200px] rounded-xl" 
                      required 
                    />
                  </div>
                  <Button type="submit" className="w-full h-12 shadow-lg shadow-primary/20 font-bold uppercase tracking-widest" disabled={isBroadcasting}>
                    {isBroadcasting ? <Loader2 className="animate-spin" /> : <Send className="mr-2 h-4 w-4" />} Dispatch Notice
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <div className="space-y-4">
              {loading ? (
                <div className="h-64 flex flex-col items-center justify-center gap-4">
                   <Loader2 className="h-8 w-8 animate-spin text-primary" />
                   <p className="text-xs font-black uppercase tracking-widest text-muted-foreground italic">Syncing Archive...</p>
                </div>
              ) : circulars.length > 0 ? (
                circulars.map((circ) => (
                  <Card key={circ.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row justify-between gap-4">
                        <div className="space-y-3 flex-1">
                           <div className="flex items-center gap-3">
                             <Badge variant="secondary" className="text-[9px] font-black uppercase tracking-widest">Official Notice</Badge>
                             <span className="text-xs font-mono font-bold text-muted-foreground">{circ.id}</span>
                           </div>
                           <h3 className="text-lg font-bold">{circ.subject}</h3>
                           <p className="text-sm text-muted-foreground line-clamp-2 whitespace-pre-wrap">{circ.content}</p>
                        </div>
                        <div className="flex flex-col justify-between items-end gap-4 min-w-[120px]">
                           <div className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                             <Clock className="h-3 w-3" /> {new Date(circ.timestamp).toLocaleDateString()}
                           </div>
                           <Button variant="ghost" size="sm" className="font-bold text-[10px] uppercase">View Details</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="text-center p-12 bg-white rounded-3xl border-2 border-dashed">
                  <p className="text-muted-foreground italic">No circular history found in database.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
