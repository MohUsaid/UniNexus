"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const data = [
  { name: 'Jan', collection: 400000 },
  { name: 'Feb', collection: 300000 },
  { name: 'Mar', collection: 200000 },
  { name: 'Apr', collection: 278000 },
  { name: 'May', collection: 189000 },
  { name: 'Jun', collection: 239000 },
];

export default function ReportsPage() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <DashboardLayout>
        <div className="h-64 flex flex-col items-center justify-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Loading Analytics Engine...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Analytics & Reports</h1>
            <p className="text-muted-foreground">Visual data representation of ERP modules.</p>
          </div>
          <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Download All</Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Fee Collection Trends</CardTitle>
              <CardDescription>Monthly revenue (in ₹)</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: '#f3f4f6'}} 
                    formatter={(value) => [`₹${(Number(value) / 1000).toFixed(0)}k`, 'Collection']}
                  />
                  <Bar dataKey="collection" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Application Statistics</CardTitle>
              <CardDescription>Admission department performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { label: 'Total Applications', value: 2450, color: 'bg-primary' },
                  { label: 'Approved', value: 1890, color: 'bg-green-500' },
                  { label: 'Pending', value: 430, color: 'bg-amber-500' },
                  { label: 'Rejected', value: 130, color: 'bg-red-500' },
                ].map((stat) => (
                  <div key={stat.label} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{stat.label}</span>
                      <span className="font-bold">{stat.value}</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className={`h-full ${stat.color}`} style={{ width: `${(stat.value / 2450) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
