
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare, 
  AlertCircle, 
  Clock, 
  CheckCircle2, 
  ShieldAlert,
  ArrowRight,
  HelpCircle,
  Loader2,
  RefreshCcw
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { Grievance, User } from '@/lib/types';

export default function GrievancesPage() {
  const { toast } = useToast();
  const [grievances, setGrievances] = React.useState<Grievance[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [user, setUser] = React.useState<User | null>(null);

  const fetchGrievances = async () => {
    setLoading(true);
    try {
      const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
      const url = storedUser.role === 'Student' 
        ? `/api/data/grievances?studentId=${storedUser.id}` 
        : '/api/data/grievances';
      
      const response = await fetch(url + (url.includes('?') ? '&' : '?') + 't=' + Date.now());
      const data = await response.json();
      setGrievances(data);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch grievances." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
    fetchGrievances();
  }, []);

  const handleSubmitIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    toast({ title: "Submitting...", description: "Connecting to API..." });
    
    try {
      const response = await fetch('/api/data/grievances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: 'GRV-' + Math.floor(Math.random() * 1000),
          studentId: user.id,
          category: 'General',
          status: 'Open',
          description: 'New issue reported via portal.',
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        toast({ title: "Grievance Logged", description: "API successfully recorded your issue." });
        fetchGrievances();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Could not persist grievance." });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary">Support & Issues</h1>
            <p className="text-muted-foreground font-medium">Report campus service discrepancies or raise grievances.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={fetchGrievances} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" variant="destructive" className="shadow-lg shadow-destructive/20 font-bold uppercase tracking-wider">
                  <AlertCircle className="mr-2 h-5 w-5" /> Raise New Issue
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Raise Campus Grievance</DialogTitle>
                  <DialogDescription>Submit your concerns directly to the relevant department.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmitIssue} className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hostel">Hostel Maintenance</SelectItem>
                        <SelectItem value="transport">Transport / Bus</SelectItem>
                        <SelectItem value="office">Office Services</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea placeholder="Describe the issue..." className="min-h-[120px]" required />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl border bg-muted/30">
                    <div className="space-y-0.5">
                      <Label className="text-sm font-bold">Anonymous Submission</Label>
                    </div>
                    <Switch />
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full">Submit Grievance</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-none shadow-sm bg-destructive/5 text-destructive border-l-4 border-l-destructive">
             <CardHeader className="pb-2">
                <CardTitle className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4" /> Escalation Policy
                </CardTitle>
             </CardHeader>
             <CardContent className="text-[11px] font-medium leading-relaxed">
               Issues are monitored for resolution within 48h.
             </CardContent>
          </Card>
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-2">
              <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700">
                <Clock className="h-5 w-5" />
              </div>
              <p className="text-2xl font-black">{grievances.filter(g => g.status !== 'Resolved').length}</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground">Pending Issues</p>
            </div>
            <div className="p-6 rounded-2xl bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-2">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <p className="text-2xl font-black">{grievances.filter(g => g.status === 'Resolved').length}</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground">Resolved</p>
            </div>
            <div className="p-6 rounded-2xl bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-2">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                <HelpCircle className="h-5 w-5" />
              </div>
              <p className="text-2xl font-black">100%</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground">Response Rate</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" /> Ticket History
          </h2>
          {loading ? (
             <div className="h-32 flex flex-col items-center justify-center gap-2">
               <Loader2 className="h-6 w-6 animate-spin text-primary" />
               <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Syncing Support Tickets...</p>
             </div>
          ) : grievances.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {grievances.map((grv) => (
                <Card key={grv.id} className="border-none shadow-sm group hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      <div className="space-y-3 flex-1">
                        <div className="flex items-center gap-3">
                          <Badge variant="secondary" className="font-bold text-[10px] uppercase tracking-wider">{grv.category}</Badge>
                          <span className="text-xs font-mono font-bold text-muted-foreground">#{grv.id}</span>
                        </div>
                        <p className="text-sm font-medium text-foreground leading-relaxed">
                          {grv.description}
                        </p>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                          Submitted: {new Date(grv.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex flex-col justify-center items-end gap-3 min-w-[150px]">
                        <Badge 
                          className={cn(
                            "px-4 py-1.5 border-none text-[10px] font-black uppercase tracking-widest",
                            grv.status === 'Resolved' ? 'bg-green-500 text-white' : 'bg-primary text-white'
                          )}
                        >
                          {grv.status}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          Details <ArrowRight className="ml-2 h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center p-12 bg-slate-50 rounded-3xl border-2 border-dashed">
              <p className="text-muted-foreground italic">No issues reported yet.</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
