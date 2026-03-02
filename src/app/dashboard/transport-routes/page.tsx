
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Plus, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function TransportRoutesPage() {
  const { toast } = useToast();
  const [routes, setRoutes] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  const fetchRoutes = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/transport_routes');
      const data = await response.json();
      setRoutes(data);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Could not fetch routes." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchRoutes();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Regional Fleet Management</h1>
            <p className="text-muted-foreground font-medium">Monitoring Vellore-Ranipet transport corridors via API.</p>
          </div>
          <Button onClick={() => toast({ title: "New Route", description: "Opening API-linked designer..." })}>
            <Plus className="mr-2 h-4 w-4" /> Create Route
          </Button>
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
                ) : routes.map((route) => (
                  <TableRow key={route.id} className="group hover:bg-slate-50">
                    <TableCell className="pl-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          <MapPin className="h-4 w-4" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-sm">{route.name}</span>
                          <span className="text-[10px] text-muted-foreground uppercase">{route.coverage}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono text-[10px] bg-slate-50">{route.busNo}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-[10px] font-black uppercase border-none px-3">
                        {route.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button variant="ghost" size="sm" className="font-bold text-[10px] uppercase" onClick={() => toast({ title: "Manage Route", description: `API fetch for ${route.id} details...` })}>
                        Optimize
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
