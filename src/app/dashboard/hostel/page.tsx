
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Home as HomeIcon, User, MapPin, Calendar, ShieldCheck } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';

export default function HostelPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Hostel Allocation</h1>
          <p className="text-muted-foreground">Manage your accommodation and room services.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Room No" value="B-201" icon={HomeIcon} />
          <StatCard label="Building" value="Boys Hostel A" icon={MapPin} />
          <StatCard label="Floor" value="2nd Floor" icon={ShieldCheck} />
          <StatCard label="Allocated" value="July 2024" icon={Calendar} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Roommates</CardTitle>
              <CardDescription>Students sharing your current room.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 p-3 rounded-lg border">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Robert Wilson</p>
                  <p className="text-xs text-muted-foreground">B.Tech Computer Science</p>
                </div>
                <Badge variant="secondary" className="ml-auto">Active</Badge>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-lg border">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">David Clerk</p>
                  <p className="text-xs text-muted-foreground">B.Sc Physics</p>
                </div>
                <Badge variant="secondary" className="ml-auto">Active</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Hostel Rules & Policies</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2 text-muted-foreground">
              <p>• Curfew time: 10:00 PM</p>
              <p>• Maintain silence during study hours (8:00 PM - 10:00 PM)</p>
              <p>• Guests are not allowed after 6:00 PM</p>
              <p>• Electrical appliances like heaters are strictly prohibited</p>
              <p>• Weekly cleaning takes place every Saturday morning</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
