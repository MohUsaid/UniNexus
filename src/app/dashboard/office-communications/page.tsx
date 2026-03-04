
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
import { MessageSquare, Send, BellRing, FileText, Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function OfficeCommunicationsPage() {
  const { toast } = useToast();
  const [content, setContent] = React.useState('');
  const [subject, setSubject] = React.useState('');
  const [isEnhancing, setIsEnhancing] = React.useState(false);
  const [isBroadcasting, setIsBroadcasting] = React.useState(false);

  const handleSendCircular = async (e: React.FormEvent) => {
    e.preventDefault();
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
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Communication Console</h1>
          <p className="text-muted-foreground">Manage student outreach and official circulars.</p>
        </div>

        <Tabs defaultValue="circulars" className="space-y-6">
          <TabsList className="bg-white border p-1 rounded-xl">
            <TabsTrigger value="circulars"><BellRing className="mr-2 h-4 w-4" /> Broadcast</TabsTrigger>
            <TabsTrigger value="history"><FileText className="mr-2 h-4 w-4" /> History</TabsTrigger>
          </TabsList>

          <TabsContent value="circulars">
            <Card className="max-w-2xl">
              <CardContent className="pt-6">
                <form onSubmit={handleSendCircular} className="space-y-6">
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Input value={subject} onChange={e => setSubject(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label>Content</Label>
                      <Button type="button" variant="ghost" size="sm" onClick={handleAiEnhance}>
                        <Sparkles className="mr-1 h-3 w-3" /> AI Enhance
                      </Button>
                    </div>
                    <Textarea value={content} onChange={e => setContent(e.target.value)} className="min-h-[150px]" required />
                  </div>
                  <Button type="submit" className="w-full" disabled={isBroadcasting}>
                    {isBroadcasting ? <Loader2 className="animate-spin" /> : <Send className="mr-2 h-4 w-4" />} Broadcast Notice
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
