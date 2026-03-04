"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Users, Bus, AlertCircle, Loader2, RefreshCcw, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function TransportAnalyticsPage() {
  const [loading, setLoading] = React.useState(true);
  const [stats, setStats] = React.useState<any>(null);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const [allRes, rteRes] = await Promise.all([
        fetch('/api/data/transport_allocations?t=' + Date.now()),
        fetch('/api/data/transport_routes?t=' + Date.now())
      ]);
      const allocations = allRes.ok ? await allRes.json() : [];
      const routes = rteRes.ok ? await rteRes.json() : [];

      const validRoutes = Array.isArray(routes) ? routes : [];
      const validAllocations = Array.isArray(allocations) ? allocations : [];

      const utilizationData = validRoutes.map((r: any) => ({
        name: r.name ? (String(r.name).split(' ')[0] + ' ' + (String(r.name).split(' ')[1] || '')) : 'Route',
        load: validAllocations.filter((a: any) => a.routeId === r.id).length,
        capacity: r.capacity || 40
      }));

      setStats({
        utilizationData,
        totalPassengers: validAllocations.length,
        fleetSize: validRoutes.length,
        avgUtilization: validRoutes.length > 0 ? Math.round((validAllocations.length / (validRoutes.length * 40)) * 100) : 0
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading || !stats) {
    return (
      <DashboardLayout>
        <div className="h-64 flex flex-col items-center justify-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Synthesizing Fleet Intelligence...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase">Fleet Intelligence</h1>
            <p className="text-muted-foreground font-medium">Predictive modeling and real-time usage heatmaps.</p>
          </div>
          <Button variant="outline" size="icon" onClick={fetchAnalytics}><RefreshCcw className="h-4 w-4" /></Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-none shadow-sm bg-primary/5">
            <CardContent className="p-6 space-y-1">
              <p className="text-[10px] font-black uppercase text-primary/70 tracking-widest">Fleet Utilization</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-black">{stats.avgUtilization || 0}%</h3>
                <TrendingUp className="h-4 w-4 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="p-6 space-y-1">
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Daily Ridership</p>
              <h3 className="text-3xl font-black">{stats.totalPassengers || 0}</h3>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="p-6 space-y-1">
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Active Corridors</p>
              <h3 className="text-3xl font-black">{stats.fleetSize || 0}</h3>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="p-6 space-y-1">
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">No-Show Pattern</p>
              <h3 className="text-3xl font-black">4.2%</h3>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 uppercase font-black"><Map className="h-5 w-5 text-primary" /> Route Load Distribution</CardTitle>
              <CardDescription>Passenger load per geographical corridor.</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px] pt-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.utilizationData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} />
                  <YAxis axisLine={false} tickLine={false} fontSize={10} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0]?.payload;
                        if (!data) return null;
                        return (
                          <div className="bg-white p-3 border rounded-xl shadow-xl text-[10px] font-bold">
                            <p className="uppercase text-primary">{data.name}</p>
                            <p className="mt-1">Load: {payload[0].value} / {data.capacity}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="load" radius={[6, 6, 0, 0]}>
                    {stats.utilizationData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.load / (entry.capacity || 40) > 0.8 ? 'hsl(var(--destructive))' : 'hsl(var(--primary))'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-none shadow-sm bg-destructive/5 border-l-4 border-l-destructive">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-black uppercase tracking-widest flex items-center gap-2 text-destructive">
                  <AlertCircle className="h-4 w-4" /> Capacity Alert
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[11px] font-medium leading-relaxed">
                Some geographical corridors are trending above 80% capacity. Simulation recommends fleet resizing for peak nodes.
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-xs font-black uppercase tracking-widest text-primary">Peak usage Heatmap</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { time: '07:30 AM - 08:30 AM', usage: 'High', color: 'text-red-600 bg-red-50' },
                  { time: '12:30 PM - 01:30 PM', usage: 'Medium', color: 'text-amber-600 bg-amber-50' },
                  { time: '04:30 PM - 05:30 PM', usage: 'Critical', color: 'text-red-700 bg-red-100' }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 rounded-xl border bg-slate-50/50">
                    <span className="text-[10px] font-bold">{item.time}</span>
                    <Badge variant="outline" className={cn("border-none text-[8px] font-black uppercase", item.color)}>{item.usage}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
