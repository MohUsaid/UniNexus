"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function TransportRoutesPage() {
  const { toast } = useToast();

  const handleCreateRoute = () => {
    toast({
      title: "Create Route",
      description: "Opening Vellore/Ranipet route creation form...",
    });
  };

  const handleManage = (route: string) => {
    toast({
      title: "Manage Route",
      description: `Viewing details for ${route}.`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Transport Routes</h1>
            <p className="text-muted-foreground">Manage Vellore and Ranipet fleet schedules.</p>
          </div>
          <Button onClick={handleCreateRoute}><Plus className="mr-2 h-4 w-4" /> Create Route</Button>
        </div>

        <Card className="border-none shadow-sm">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Route Name</TableHead>
                  <TableHead>Bus No</TableHead>
                  <TableHead>Coverage</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="pl-6 font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" /> Route 1 (Vellore Local)
                  </TableCell>
                  <TableCell>BUS-VLR-01</TableCell>
                  <TableCell>CMC, Fort, Katpadi</TableCell>
                  <TableCell><Badge className="bg-green-100 text-green-700">Active</Badge></TableCell>
                  <TableCell className="text-right pr-6">
                    <Button variant="ghost" size="sm" onClick={() => handleManage('Route 1')}>Manage</Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="pl-6 font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" /> Route 2 (Ranipet)
                  </TableCell>
                  <TableCell>BUS-VLR-07</TableCell>
                  <TableCell>Ranipet, Walajah, Arcot</TableCell>
                  <TableCell><Badge className="bg-green-100 text-green-700">Active</Badge></TableCell>
                  <TableCell className="text-right pr-6">
                    <Button variant="ghost" size="sm" onClick={() => handleManage('Route 2')}>Manage</Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="pl-6 font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" /> Route 3 (Gudiyatham)
                  </TableCell>
                  <TableCell>BUS-VLR-03</TableCell>
                  <TableCell>Gudiyatham, Pallikonda</TableCell>
                  <TableCell><Badge className="bg-green-100 text-green-700">Active</Badge></TableCell>
                  <TableCell className="text-right pr-6">
                    <Button variant="ghost" size="sm" onClick={() => handleManage('Route 3')}>Manage</Button>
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