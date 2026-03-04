"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserPlus, Search, RefreshCcw, Loader2, Trash2, Bus, MapPin, ShieldCheck, UserCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export default function TransportAllocationsPage() {
  const { toast } = useToast();
  const [allocations, setAllocations] = React.useState<any[]>([]);
  const [students, setStudents] = React.useState<any[]>([]);
  const [routes, setRoutes] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');

  const [formData, setFormData] = React.useState({
    studentId: '',
    routeId: '',
    stopName: '',
    seatNo: ''
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [allRes, stuRes, rteRes] = await Promise.all([
        fetch('/api/data/transport_allocations?t=' + Date.now()),
        fetch('/api/data/students?t=' + Date.now()),
        fetch('/api/data/transport_routes?t=' + Date.now())
      ]);
      const allocationsData = await allRes.json();
      const studentsData = await stuRes.json();
      const routesData = await rteRes.json();

      setAllocations(Array.isArray(allocationsData) ? allocationsData : []);
      setStudents(Array.isArray(studentsData) ? studentsData : []);
      setRoutes(Array.isArray(routesData) ? routesData : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to load data." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleAllocate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const allocationData = { id: 'AL-' + Date.now(), ...formData };
      const response = await fetch('/api/data/transport_allocations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(allocationData)
      });
      if (response.ok) {
        toast({ title: "Seat Assigned", description: "Student allocation persists to ledger." });
        setIsDialogOpen(false);
        setFormData({ studentId: '', routeId: '', stopName: '', seatNo: '' });
        fetchData();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Allocation failed." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this allocation?")) return;
    try {
      const res = await fetch(`/api/data/transport_allocations?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast({ title: "Allocation Revoked", description: "Seat is now available." });
        fetchData();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Action failed." });
    }
  };

  const selectedRoute = routes.find(r => r.id === formData.routeId);
  const filteredAllocations = allocations.filter(a => {
    const searchLower = search.toLowerCase();
    const student = students.find(s => s.id === a.studentId);
    return (
      a.studentId?.toLowerCase().includes(searchLower) || 
      student?.name?.toLowerCase().includes(searchLower)
    );
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase">Seat Intel Hub</h1>
            <p className="text-muted-foreground font-medium">Unified student-to-bus mapping and capacity enforcement.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={fetchData} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="shadow-lg shadow-primary/20 font-bold">
                  <UserPlus className="mr-2 h-4 w-4" /> New Allocation
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Assign Transit Seat</DialogTitle>
                  <DialogDescription>Map a registered student to an optimized route and stop.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAllocate} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Select Student</Label>
                    <Select value={formData.studentId} onValueChange={v => setFormData({...formData, studentId: v})}>
                      <SelectTrigger><SelectValue placeholder="Choose student..." /></SelectTrigger>
                      <SelectContent>
                        {students.filter(s => s.services?.transport).map(s => (
                          <SelectItem key={s.id} value={s.id}>{s.name} ({s.id})</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Target Route</Label>
                    <Select value={formData.routeId} onValueChange={v => setFormData({...formData, routeId: v, stopName: ''})}>
                      <SelectTrigger><SelectValue placeholder="Choose route..." /></SelectTrigger>
                      <SelectContent>
                        {routes.map(r => (
                          <SelectItem key={r.id} value={r.id}>{r.name} ({r.busNo})</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {selectedRoute && (
                    <div className="space-y-2">
                      <Label>Pick-up Stop</Label>
                      <Select value={formData.stopName} onValueChange={v => setFormData({...formData, stopName: v})}>
                        <SelectTrigger><SelectValue placeholder="Select stop..." /></SelectTrigger>
                        <SelectContent>
                          {selectedRoute.stops?.map((stop: any) => (
                            <SelectItem key={stop.name} value={stop.name}>{stop.name} ({stop.time})</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label>Seat Number (Optional)</Label>
                    <Input placeholder="e.g. 12A" value={formData.seatNo} onChange={e => setFormData({...formData, seatNo: e.target.value})} />
                  </div>
                  <Button type="submit" className="w-full h-12 font-black uppercase tracking-widest shadow-lg shadow-primary/20" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                    Complete Allocation
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by student or ID..." 
            className="pl-9 h-10 border-slate-200" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Passenger</TableHead>
                  <TableHead>Route Details</TableHead>
                  <TableHead>Stop Point</TableHead>
                  <TableHead>Seat</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Syncing seat records...</TableCell></TableRow>
                ) : filteredAllocations.length > 0 ? filteredAllocations.map((a) => {
                  const student = students.find(s => s.id === a.studentId);
                  const route = routes.find(r => r.id === a.routeId);
                  return (
                    <TableRow key={a.id} className="group hover:bg-slate-50 transition-colors">
                      <TableCell className="pl-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary"><UserCircle className="h-5 w-5" /></div>
                          <div className="flex flex-col">
                            <span className="font-bold text-sm">{student?.name || 'Unknown'}</span>
                            <span className="text-[10px] text-muted-foreground font-mono uppercase">ID: {a.studentId}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Bus className="h-3 w-3 text-primary" />
                          <span className="text-xs font-bold">{route?.name || 'N/A'}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3 w-3 text-primary" />
                          <span className="text-xs font-medium">{a.stopName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-mono text-[10px] bg-slate-50 border-slate-200">{a.seatNo || 'ANY'}</Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleDelete(a.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                }) : (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic">No allocations found.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
