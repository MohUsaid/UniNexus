
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Home as HomeIcon, UserPlus, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export default function HostelAllocationsPage() {
  const { toast } = useToast();

  const handleNewAllocation = () => {
    toast({
      title: "New Allocation",
      description: "Opening allocation wizard...",
    });
  };

  const handleEdit = (room: string) => {
    toast({
      title: "Edit Room",
      description: `Editing details for room ${room}.`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Room Allocations</h1>
            <p className="text-muted-foreground">Manage student hostel room assignments.</p>
          </div>
          <Button onClick={handleNewAllocation}><UserPlus className="mr-2 h-4 w-4" /> New Allocation</Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by student name or room..." className="pl-9 max-w-sm" />
        </div>

        <Card className="border-none shadow-sm">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Room</TableHead>
                  <TableHead>Building</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="pl-6 font-bold">B-201</TableCell>
                  <TableCell>Boys Hostel A</TableCell>
                  <TableCell>John Doe</TableCell>
                  <TableCell><Badge>Occupied</Badge></TableCell>
                  <TableCell className="text-right pr-6">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit('B-201')}>Edit</Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="pl-6 font-bold">B-202</TableCell>
                  <TableCell>Boys Hostel A</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell><Badge variant="secondary">Vacant</Badge></TableCell>
                  <TableCell className="text-right pr-6">
                    <Button variant="outline" size="sm" onClick={() => toast({ title: "Allocating", description: "Selecting student for B-202..." })}>Allocate</Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
