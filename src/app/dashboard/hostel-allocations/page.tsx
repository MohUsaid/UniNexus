
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Home as HomeIcon, 
  UserPlus, 
  Search, 
  Grid, 
  List, 
  Info,
  User,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from '@/lib/utils';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';

// Mock data for the visual grid
const rooms = [
  { id: '101', type: 'Single', status: 'Occupied', student: 'John Doe', floor: 1 },
  { id: '102', type: 'Single', status: 'Available', student: null, floor: 1 },
  { id: '103', type: 'Shared', status: 'Partial', student: 'Alice G.', floor: 1 },
  { id: '104', type: 'Shared', status: 'Occupied', student: 'Bob S. & Mike R.', floor: 1 },
  { id: '105', type: 'Single', status: 'Available', student: null, floor: 1 },
  { id: '106', type: 'Mixed', status: 'Available', student: null, floor: 1 },
  { id: '201', type: 'Single', status: 'Occupied', student: 'Sarah C.', floor: 2 },
  { id: '202', type: 'Shared', status: 'Available', student: null, floor: 2 },
  { id: '203', type: 'Shared', status: 'Occupied', student: 'David K. & Leo P.', floor: 2 },
  { id: '204', type: 'Single', status: 'Available', student: null, floor: 2 },
  { id: '205', type: 'Mixed', status: 'Occupied', student: 'Emily W.', floor: 2 },
  { id: '206', type: 'Single', status: 'Available', student: null, floor: 2 },
  { id: '301', type: 'Single', status: 'Occupied', student: 'Frank Z.', floor: 3 },
  { id: '302', type: 'Single', status: 'Available', student: null, floor: 3 },
  { id: '303', type: 'Shared', status: 'Available', student: null, floor: 3 },
  { id: '304', type: 'Shared', status: 'Occupied', student: 'Grace H.', floor: 3 },
  { id: '305', type: 'Single', status: 'Available', student: null, floor: 3 },
  { id: '306', type: 'Mixed', status: 'Occupied', student: 'Henry T.', floor: 3 },
];

export default function HostelAllocationsPage() {
  const { toast } = useToast();
  const [view, setView] = React.useState<'grid' | 'table'>('grid');

  const handleRoomAction = (room: any) => {
    if (room.status === 'Available') {
      toast({
        title: `Allocating Room ${room.id}`,
        description: `Selecting a student for this ${room.type} room...`,
      });
    } else {
      toast({
        title: `Room ${room.id} Details`,
        description: `Currently occupied by ${room.student || 'Staff'}.`,
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-green-500 hover:bg-green-600 shadow-green-200';
      case 'Occupied': return 'bg-destructive hover:bg-destructive/90 shadow-red-200';
      case 'Partial': return 'bg-amber-500 hover:bg-amber-600 shadow-amber-200';
      default: return 'bg-muted';
    }
  };

  const floors = Array.from(new Set(rooms.map(r => r.floor))).sort();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Room Allocations</h1>
            <p className="text-muted-foreground">Visual management of hostel accommodation.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setView(view === 'grid' ? 'table' : 'grid')}>
              {view === 'grid' ? <List className="mr-2 h-4 w-4" /> : <Grid className="mr-2 h-4 w-4" />}
              {view === 'grid' ? 'Table View' : 'Visual Grid'}
            </Button>
            <Button size="sm"><UserPlus className="mr-2 h-4 w-4" /> New Allocation</Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search room or student..." className="pl-9" />
          </div>
          <div className="flex gap-4 text-xs font-medium text-muted-foreground">
            <div className="flex items-center gap-1.5"><div className="h-3 w-3 rounded-sm bg-green-500" /> Available</div>
            <div className="flex items-center gap-1.5"><div className="h-3 w-3 rounded-sm bg-destructive" /> Full</div>
            <div className="flex items-center gap-1.5"><div className="h-3 w-3 rounded-sm bg-amber-500" /> Partially Filled</div>
          </div>
        </div>

        {view === 'grid' ? (
          <div className="space-y-8">
            {floors.map(floor => (
              <Card key={floor} className="border-none shadow-sm overflow-hidden">
                <CardHeader className="bg-muted/30 py-3">
                  <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Floor {floor}</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {rooms.filter(r => r.floor === floor).map(room => (
                      <TooltipProvider key={room.id}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              onClick={() => handleRoomAction(room)}
                              className={cn(
                                "relative h-24 rounded-xl flex flex-col items-center justify-center gap-1 transition-all hover:scale-105 shadow-sm text-white",
                                getStatusColor(room.status)
                              )}
                            >
                              <span className="text-lg font-bold">{room.id}</span>
                              <span className="text-[10px] opacity-80 uppercase font-semibold">{room.type}</span>
                              {room.status === 'Occupied' && <User className="h-3 w-3 absolute top-2 right-2" />}
                              {room.status === 'Available' && <CheckCircle2 className="h-3 w-3 absolute top-2 right-2 opacity-50" />}
                            </button>
                          </TooltipTrigger>
                          <TooltipContent className="bg-popover text-popover-foreground border shadow-xl p-3">
                            <div className="space-y-1">
                              <p className="font-bold">Room {room.id}</p>
                              <p className="text-xs">Category: {room.type}</p>
                              <p className="text-xs">Status: <span className={room.status === 'Available' ? 'text-green-600 font-bold' : 'text-destructive font-bold'}>{room.status}</span></p>
                              {room.student && <p className="text-xs italic border-t pt-1 mt-1">Occupant: {room.student}</p>}
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-none shadow-sm">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">Room</TableHead>
                    <TableHead>Floor</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Student</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right pr-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rooms.map((room) => (
                    <TableRow key={room.id}>
                      <TableCell className="pl-6 font-bold">{room.id}</TableCell>
                      <TableCell>{room.floor}</TableCell>
                      <TableCell>{room.type}</TableCell>
                      <TableCell>{room.student || '-'}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={room.status === 'Available' ? 'secondary' : 'default'}
                          className={cn(
                            room.status === 'Available' ? 'bg-green-100 text-green-700' : 
                            room.status === 'Partial' ? 'bg-amber-100 text-amber-700' : 
                            'bg-red-100 text-red-700'
                          )}
                        >
                          {room.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <Button variant="ghost" size="sm" onClick={() => handleRoomAction(room)}>
                          {room.status === 'Available' ? 'Allocate' : 'Manage'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-none shadow-sm bg-primary/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Info className="h-4 w-4 text-primary" /> Room Categories
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs space-y-2">
              <div className="flex justify-between"><span>Single Room:</span> <span className="font-bold">Private / Luxury</span></div>
              <div className="flex justify-between"><span>Shared Room:</span> <span className="font-bold">2-3 Students</span></div>
              <div className="flex justify-between"><span>Mixed Dorm:</span> <span className="font-bold">Large Groups</span></div>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-sm md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Occupancy Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between text-[10px] uppercase font-bold text-muted-foreground">
                    <span>Overall Occupancy</span>
                    <span>84%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '84%' }} />
                  </div>
                </div>
                <div className="text-center px-4 border-l">
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-[10px] text-muted-foreground uppercase">Vacant</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
