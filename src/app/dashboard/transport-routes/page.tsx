
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Plus, Loader2, RefreshCcw, Bus, Trash2, Edit, Clock, Users, ArrowRight } from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function TransportRoutesPage() {
  const { toast } = useToast();
  const [routes, setRoutes] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  
  const [newRoute, setNewRoute] = React.useState({
    name: '',
    busNo: '',
    capacity: 40,
    status: 'Active',
    stops: [{ name: '', time: '', capacity: 10 }]
  });

  const fetchRoutes = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/transport_routes?t=' + Date.now());
      const data = await response.json();
      setRoutes(Array.isArray(data) ? data : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Could not fetch routes." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchRoutes();
  }, []);

  const addStop = () => {
    setNewRoute({
      ...newRoute,
      stops: [...newRoute.stops, { name: '', time: '', capacity: 10 }]
    });
  };

  const updateStop = (index: number, field: string, value: string | number) => {
    const updatedStops = [...newRoute.stops];
    updatedStops[index] = { ...updatedStops[index], [field]: value };
    setNewRoute({ ...newRoute, stops: updatedStops });
  };

  const handleCreateRoute = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const routeData = {
        id: 'R-' + Date.now(),
        ...newRoute
      };
      
      const response = await fetch('/api/data/transport_routes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(routeData)
      });

      if (response.ok) {
        toast({ title: "Route Optimized", description: `Route ${newRoute.name} deployed to fleet.` });
        setIsDialogOpen(false);
        setNewRoute({ name: '', busNo: '', capacity: 40, status: 'Active', stops: [{ name: '', time: '', capacity: 10 }] });
        fetchRoutes();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to persist route." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteRoute = async (id: string) => {
    if (!confirm("Permanently remove this route?")) return;
    try {
      const response = await fetch(`/api/data/transport_routes?id=${id}`, { method: 'DELETE' });
      if (response.ok) {
        toast({ title: "Route Removed", description: "Fleet registry updated." });
        fetchRoutes();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Delete failed." });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase flex items-center gap-2">
              <Bus className="h-8 w-8" /> Smart Route Manager
            </h1>
            <p className="text-muted-foreground font-medium">Data-driven routing with stop-wise capacity planning.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={fetchRoutes} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="shadow-lg shadow-primary/20 font-bold h-11">
                  <Plus className="mr-2 h-4 w-4" /> Create New Route
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Configure Transport Route</DialogTitle>
                  <DialogDescription>Define geographical corridors and specific stop capacities.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateRoute} className="space-y-6 pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Route Identity</Label>
                      <Input placeholder="e.g. Vellore Express" value={newRoute.name} onChange={e => setNewRoute({...newRoute, name: e.target.value})} required />
                    </div>
                    <div className="space-y-2">
                      <Label>Bus Identifier</Label>
                      <Input placeholder="e.g. BUS-VLR-09" value={newRoute.busNo} onChange={e => setNewRoute({...newRoute, busNo: e.target.value})} required />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Label className="text-xs font-black uppercase tracking-widest text-primary">Stop Configuration</Label>
                      <Button type="button" variant="outline" size="sm" onClick={addStop} className="h-7 text-[10px] font-bold">
                        <Plus className="mr-1 h-3 w-3" /> Add Stop
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {newRoute.stops.map((stop, index) => (
                        <div key={index} className="grid grid-cols-12 gap-2 items-end p-3 rounded-xl bg-slate-50 border">
                          <div className="col-span-5 space-y-1">
                            <Label className="text-[9px] uppercase font-bold">Stop Name</Label>
                            <Input placeholder="Stop name" value={stop.name} onChange={e => updateStop(index, 'name', e.target.value)} required />
                          </div>
                          <div className="col-span-4 space-y-1">
                            <Label className="text-[9px] uppercase font-bold">Est. Time</Label>
                            <Input type="time" value={stop.time} onChange={e => updateStop(index, 'time', e.target.value)} required />
                          </div>
                          <div className="col-span-3 space-y-1">
                            <Label className="text-[9px] uppercase font-bold">Capacity</Label>
                            <Input type="number" value={stop.capacity} onChange={e => updateStop(index, 'capacity', parseInt(e.target.value) || 0)} required />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button type="submit" className="w-full h-12 shadow-xl shadow-primary/20 font-black uppercase tracking-widest" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                    Deploy optimized Route
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {routes.map((route) => (
            <Card key={route.id} className="border-none shadow-sm group hover:shadow-md transition-all overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b pb-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <Badge variant="outline" className="text-[9px] font-black tracking-widest bg-white">{route.busNo}</Badge>
                    <CardTitle className="text-xl font-headline text-primary">{route.name}</CardTitle>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-primary"><Edit className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDeleteRoute(route.id)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground tracking-wider">
                  <div className="flex items-center gap-2"><MapPin className="h-3 w-3 text-primary" /> {route.stops?.length || 0} Scheduled Stops</div>
                  <div className="flex items-center gap-2"><Users className="h-3 w-3 text-primary" /> Capacity: {route.capacity}</div>
                </div>
                
                <div className="relative pl-6 space-y-4">
                  <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-primary/10" />
                  {route.stops?.slice(0, 3).map((stop: any, idx: number) => (
                    <div key={idx} className="relative flex justify-between items-center text-xs">
                      <div className="absolute -left-5 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full border-2 border-primary bg-white" />
                      <span className="font-bold">{stop.name}</span>
                      <span className="font-mono text-primary font-black">{stop.time}</span>
                    </div>
                  ))}
                  {route.stops?.length > 3 && (
                    <p className="text-[10px] text-muted-foreground italic pl-2">+ {route.stops.length - 3} more stops</p>
                  )}
                </div>
              </CardContent>
              <div className="px-6 pb-6 mt-auto">
                <Button variant="outline" className="w-full text-[10px] font-bold uppercase h-9 group-hover:bg-primary group-hover:text-white transition-colors">
                  View Full Schedule <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
