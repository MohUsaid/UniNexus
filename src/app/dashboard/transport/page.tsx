
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bus, Clock, MapPin, Phone, User, MessageSquare } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function TransportPage() {
  const { toast } = useToast();

  const handleCallDriver = () => {
    toast({
      title: "Calling Driver",
      description: "Dialing +1 (555) 123-4567... (Demo)",
    });
  };

  const handleMessageDriver = () => {
    toast({
      title: "Chat Unavailable",
      description: "The transport messaging feature is currently in maintenance.",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Transport Route</h1>
          <p className="text-muted-foreground">Details about your daily commute and bus schedule.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Route" value="Route 3" icon={MapPin} />
          <StatCard label="Bus No" value="BUS-007" icon={Bus} />
          <StatCard label="Pick-up" value="07:30 AM" icon={Clock} />
          <StatCard label="Drop-off" value="05:30 PM" icon={Clock} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 border-none shadow-sm">
            <CardHeader>
              <CardTitle>Route Map & Stops</CardTitle>
              <CardDescription>Major stops for Route 3 (Downtown)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative pl-6 space-y-6 border-l-2 border-primary/20 ml-2">
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full bg-primary" />
                  <p className="text-sm font-semibold">City Terminal (Start)</p>
                  <p className="text-xs text-muted-foreground">Departure: 07:00 AM</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full bg-primary" />
                  <p className="text-sm font-semibold">Main Street Mall</p>
                  <p className="text-xs text-muted-foreground">Arrival: 07:15 AM</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 h-5 w-5 rounded-full bg-white border-4 border-primary" />
                  <p className="text-sm font-bold text-primary">Your Stop: Green Valley</p>
                  <p className="text-xs text-muted-foreground">Arrival: 07:30 AM</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full bg-primary" />
                  <p className="text-sm font-semibold">UniNexus Campus (End)</p>
                  <p className="text-xs text-muted-foreground">Arrival: 08:00 AM</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Driver Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center gap-2 mb-4">
                <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
                  <User className="h-10 w-10 text-muted-foreground" />
                </div>
                <p className="font-bold">Robert Smith</p>
                <Badge variant="outline">License Verified</Badge>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Bus className="h-4 w-4 text-primary" />
                  <span>BUS-007 (Mercedes Benz)</span>
                </div>
              </div>
              <div className="pt-4 flex gap-2">
                <Button variant="outline" className="flex-1" onClick={handleCallDriver}>
                  <Phone className="mr-2 h-4 w-4" /> Call
                </Button>
                <Button variant="outline" className="flex-1" onClick={handleMessageDriver}>
                  <MessageSquare className="mr-2 h-4 w-4" /> Msg
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
