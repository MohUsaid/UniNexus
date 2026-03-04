
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BellRing, Send, Info, Clock, AlertTriangle, ShieldCheck, Loader2, RefreshCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function TransportNotificationsPage() {
  const { toast } = useToast();
  const [routes, setRoutes] = React.useState<any[]>([]);
  const [history, setHistory] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isSending, setIsSending] = React.useState(false);

  const [formData, setFormData] = React.useState({
    targetType: 'all',
    targetRoute: 'all',
    type: 'Update',
    message: ''
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [rteRes, histRes] = await Promise.all([
        fetch('/api/data/transport_routes?t=' + Date.now()),
        fetch('/api/data/transport_notifications?t=' + Date.now())
      ]);
      
      const routesData = await rteRes.json();
      const historyData = await histRes.json();
      
      setRoutes(Array.isArray(routesData) ? routesData : []);
      setHistory(Array.isArray(historyData) ? historyData : []);
    } catch (e) {
      console.error(e);
      setRoutes([]);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.message) return;

    setIsSending(true);
    try {
      const notification = {
        id: 'NOT-' + Date.now(),
        ...formData,
        timestamp: new Date().toISOString()
      };
      const response = await fetch('/api/data/transport_notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(notification)
      });
      if (response.ok) {
        toast({ title: "Alert Dispatched", description: "Targeted message sent to passenger nodes." });
        setFormData({ ...formData, message: '' });
        fetchData();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to dispatch alert." });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase flex items-center gap-2">
              <BellRing className="h-8 w-8" /> Transit Alert Console
            </h1>
            <p className="text-muted-foreground font-medium">Targeted institutional outreach for delays and fleet changes.</p>
          </div>
          <Button variant="outline" size="icon" onClick={fetchData}><RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} /></Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="uppercase font-black text-sm tracking-widest text-primary">Dispatch Module</CardTitle>
              <CardDescription>Select audience and alert parameters.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSend} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest opacity-70">Target Audience</Label>
                    <Select value={formData.targetType} onValueChange={v => setFormData({...formData, targetType: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Passengers</SelectItem>
                        <SelectItem value="route">Specific Route</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {formData.targetType === 'route' && (
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest opacity-70">Select Route</Label>
                      <Select value={formData.targetRoute} onValueChange={v => setFormData({...formData, targetRoute: v})}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {routes.map(r => <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest opacity-70">Alert Severity</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Update', 'Delay', 'Emergency'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({...formData, type})}
                        className={cn(
                          "p-3 rounded-xl border text-[10px] font-bold uppercase transition-all flex items-center justify-center gap-2",
                          formData.type === type ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105" : "bg-white hover:bg-slate-50"
                        )}
                      >
                        {type === 'Update' && <Info className="h-3 w-3" />}
                        {type === 'Delay' && <Clock className="h-3 w-3" />}
                        {type === 'Emergency' && <AlertTriangle className="h-3 w-3" />}
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest opacity-70">Message Payload</Label>
                  <Textarea 
                    placeholder="Describe the transit update..." 
                    className="min-h-[150px] rounded-xl"
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    required
                  />
                </div>

                <Button type="submit" className="w-full h-12 shadow-xl shadow-primary/20 font-black uppercase tracking-widest" disabled={isSending}>
                  {isSending ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Send className="mr-2 h-4 w-4" />}
                  Dispatch Fleet Alert
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase text-muted-foreground tracking-widest ml-1">Dispatch History</h3>
            {loading ? (
              <div className="h-32 flex items-center justify-center"><Loader2 className="animate-spin text-primary" /></div>
            ) : history.length > 0 ? (
              <div className="space-y-4">
                {[...history].reverse().slice(0, 5).map((hist) => (
                  <Card key={hist.id} className="border-none shadow-sm hover:shadow-md transition-shadow group">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <Badge className={cn(
                          "border-none text-[8px] font-black uppercase px-2 py-0.5",
                          hist.type === 'Emergency' ? 'bg-red-100 text-red-700' :
                          hist.type === 'Delay' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                        )}>{hist.type}</Badge>
                        <span className="text-[9px] font-bold text-muted-foreground">{new Date(hist.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <p className="text-xs font-medium text-foreground/80 line-clamp-2">{hist.message}</p>
                      <div className="mt-3 flex items-center gap-2 text-[9px] font-black text-muted-foreground uppercase">
                        <ShieldCheck className="h-3 w-3 text-green-600" /> Dispatched to {hist.targetType === 'all' ? 'All Passengers' : 'Specific Route'}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="p-12 border-2 border-dashed rounded-3xl text-center">
                <p className="text-muted-foreground italic text-xs">No notifications dispatched in current session.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
