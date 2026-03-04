
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SteeringWheel, ShieldCheck, AlertTriangle, Plus, Loader2, RefreshCcw, MoreVertical, CheckCircle2, UserCheck, Navigation } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function TransportDriversPage() {
  const { toast } = useToast();
  const [drivers, setDrivers] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  const fetchDrivers = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/transport_drivers?t=' + Date.now());
      const data = await response.json();
      setDrivers(Array.isArray(data) ? data : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch driver records." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchDrivers();
  }, []);

  const updateStatus = async (driver: any, status: string) => {
    try {
      const updated = { ...driver, status };
      const res = await fetch('/api/data/transport_drivers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      if (res.ok) {
        toast({ title: "Status Updated", description: `${driver.name} is now ${status}.` });
        fetchDrivers();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Update Error", description: "Failed to sync status." });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase flex items-center gap-2">
              <SteeringWheel className="h-8 w-8" /> Driver Ops Console
            </h1>
            <p className="text-muted-foreground font-medium">Safety monitoring, license verification, and duty logs.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={fetchDrivers} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
            <Button className="shadow-lg shadow-primary/20 font-bold h-11">
              <Plus className="mr-2 h-4 w-4" /> Register Driver
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-none shadow-sm bg-green-50/50 border-l-4 border-green-500">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-600"><UserCheck className="h-6 w-6" /></div>
              <div>
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Active Drivers</p>
                <p className="text-2xl font-black">{drivers.filter(d => d.status === 'On Duty').length}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-blue-50/50 border-l-4 border-blue-500">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600"><ShieldCheck className="h-6 w-6" /></div>
              <div>
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Verified Licenses</p>
                <p className="text-2xl font-black">100%</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-amber-50/50 border-l-4 border-amber-500">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600"><AlertTriangle className="h-6 w-6" /></div>
              <div>
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Pending Clearances</p>
                <p className="text-2xl font-black">0</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Fleet Captain</TableHead>
                  <TableHead>License Node</TableHead>
                  <TableHead>Assigned Fleet</TableHead>
                  <TableHead>Current Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Syncing Staff Ops...</TableCell></TableRow>
                ) : drivers.length > 0 ? drivers.map((d) => (
                  <TableRow key={d.id} className="group hover:bg-slate-50 transition-colors">
                    <TableCell className="pl-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-primary/10">
                          <AvatarImage src={`https://picsum.photos/seed/${d.id}/100/100`} />
                          <AvatarFallback>{d.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-bold text-sm">{d.name}</span>
                          <span className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter">ID: {d.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs font-bold text-muted-foreground">{d.license}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-white border-slate-200 font-bold flex items-center gap-1 w-fit">
                        <Bus className="h-3 w-3 text-primary" /> {d.assignedBus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn(
                        "border-none text-[9px] font-black px-3 py-1 uppercase tracking-widest",
                        d.status === 'On Duty' ? "bg-green-100 text-green-700" :
                        d.status === 'Off Duty' ? "bg-slate-100 text-slate-700" : "bg-amber-100 text-amber-700"
                      )}>
                        {d.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => updateStatus(d, 'On Duty')} className="text-green-600 font-bold"><CheckCircle2 className="mr-2 h-4 w-4" /> Set On Duty</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => updateStatus(d, 'Resting')} className="text-amber-600 font-bold"><Clock className="mr-2 h-4 w-4" /> Mark for Rest</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => updateStatus(d, 'Off Duty')} className="text-muted-foreground font-bold"><Navigation className="mr-2 h-4 w-4" /> Set Off Duty</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic">No driver records in registry.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
