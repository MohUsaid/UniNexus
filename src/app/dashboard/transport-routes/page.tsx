
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Plus, Loader2, RefreshCcw, Bus, Trash2, Edit } from 'lucide-react';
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
    coverage: '',
    busNo: '',
    status: 'Active'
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
        toast({ title: "Route Created", description: `Route ${newRoute.name} added to fleet.` });
        setIsDialogOpen(false);
        setNewRoute({ name: '', coverage: '', busNo: '', status: 'Active' });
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
              <Bus className="h-8 w-8" /> Regional Fleet Management
            </h1>
            <p className="text-muted-foreground font-medium">Monitoring Vellore-Ranipet transport corridors via persistent API.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={fetchRoutes} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="shadow-lg shadow-primary/20 font-bold">
                  <Plus className="mr-2 h-4 w-4" /> Register Route
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Transport Corridor</DialogTitle>
                  <DialogDescription>Add a new geographical route to the institutional fleet.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateRoute} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Route Name</Label>
                    <Input 
                      placeholder="e.g. Route 4 (Katpadi Express)" 
                      value={newRoute.name}
                      onChange={e => setNewRoute({...newRoute, name: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Coverage Area</Label>
                    <Input 
                      placeholder="e.g. Vellore - Katpadi - VIT" 
                      value={newRoute.coverage}
                      onChange={e => setNewRoute({...newRoute, coverage: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Bus Number</Label>
                    <Input 
                      placeholder="e.g. BUS-VLR-09" 
                      value={newRoute.busNo}
                      onChange={e => setNewRoute({...newRoute, busNo: e.target.value})}
                      required 
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                    Save Route to Fleet
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Route & Coverage</TableHead>
                  <TableHead>Bus Identification</TableHead>
                  <TableHead>Operational Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={4} className="h-32 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Fetching Fleet Telemetry...</TableCell></TableRow>
                ) : routes.length > 0 ? routes.map((route) => (
                  <TableRow key={route.id} className="group hover:bg-slate-50 transition-colors">
                    <TableCell className="pl-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-sm text-foreground">{route.name}</span>
                          <span className="text-[10px] text-muted-foreground uppercase font-medium">{route.coverage}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono text-[10px] bg-slate-50 border-slate-200 px-3 py-1 font-bold">
                        {route.busNo}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-[10px] font-black uppercase border-none px-3 py-1 tracking-widest">
                        {route.status || 'Active'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" onClick={() => toast({ title: "Optimize Route", description: "Opening API designer..." })}><Edit className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDeleteRoute(route.id)}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={4} className="h-32 text-center text-muted-foreground italic">No routes registered in fleet registry.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
