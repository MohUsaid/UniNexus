
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CalendarDays, Search, RefreshCcw, Loader2, Bus, CheckCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function TransportAbsencesPage() {
  const { toast } = useToast();
  const [absences, setAbsences] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState('');

  const fetchAbsences = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/transport_absences?t=' + Date.now());
      const data = await response.json();
      setAbsences(Array.isArray(data) ? data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()) : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch absence records." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchAbsences();
  }, []);

  const handleAcknowledge = async (record: any) => {
    try {
      const updated = { ...record, status: 'Acknowledged' };
      const response = await fetch('/api/data/transport_absences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      if (response.ok) {
        toast({ title: "Acknowledge Successful", description: "Absence noted for fleet optimization." });
        fetchAbsences();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Action failed." });
    }
  };

  const filteredAbsences = absences.filter(a => 
    a.studentName?.toLowerCase().includes(search.toLowerCase()) || 
    a.studentId?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase flex items-center gap-2">
              <CalendarDays className="h-8 w-8" /> Fleet Absence Tracking
            </h1>
            <p className="text-muted-foreground font-medium">Monitor student notifications for transit seat optimization.</p>
          </div>
          <Button variant="outline" size="icon" onClick={fetchAbsences} disabled={loading}>
            <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
          </Button>
        </div>

        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by student ID or name..." 
            className="pl-9 h-10 border-slate-200 focus:ring-primary/20" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Passenger Details</TableHead>
                  <TableHead>Planned Date</TableHead>
                  <TableHead>Notification Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={4} className="h-32 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">Syncing Fleet Registry...</TableCell></TableRow>
                ) : filteredAbsences.length > 0 ? filteredAbsences.map((a) => (
                  <TableRow key={a.id} className="hover:bg-slate-50 transition-colors group">
                    <TableCell className="pl-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-sm">{a.studentName}</span>
                        <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-tighter">ID: {a.studentId}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-3 w-3 text-primary" />
                        <span className="text-xs font-black">{new Date(a.date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn(
                        "border-none text-[9px] font-black px-3 py-1 uppercase tracking-widest",
                        a.status === 'Acknowledged' ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                      )}>
                        {a.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      {a.status !== 'Acknowledged' ? (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="font-black text-[10px] uppercase text-primary hover:bg-primary/5"
                          onClick={() => handleAcknowledge(a)}
                        >
                          <CheckCircle2 className="mr-1 h-3 w-3" /> Acknowledge
                        </Button>
                      ) : (
                        <span className="text-[10px] font-black text-muted-foreground uppercase opacity-50 px-3">Processed</span>
                      )}
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={4} className="h-32 text-center text-muted-foreground italic">No absence notifications reported in registry.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
