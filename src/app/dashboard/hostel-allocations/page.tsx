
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
  CheckCircle2,
  ShieldCheck,
  Filter,
  Users
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from '@/lib/utils';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Mock data representing bed-level occupancy
const initialRooms = [
  { id: '101', type: 'Single', status: 'Occupied', student: 'John Doe', floor: 1, beds: 1, availableBeds: 0 },
  { id: '102', type: 'Single', status: 'Available', student: null, floor: 1, beds: 1, availableBeds: 1 },
  { id: '103', type: 'Shared', status: 'Partial', student: 'Alice G.', floor: 1, beds: 2, availableBeds: 1 },
  { id: '104', type: 'Shared', status: 'Occupied', student: 'Bob S. & Mike R.', floor: 1, beds: 2, availableBeds: 0 },
  { id: '105', type: 'Single', status: 'Available', student: null, floor: 1, beds: 1, availableBeds: 1 },
  { id: '106', type: 'Mixed', status: 'Available', student: null, floor: 1, beds: 4, availableBeds: 4 },
  { id: '201', type: 'Single', status: 'Occupied', student: 'Sarah C.', floor: 2, beds: 1, availableBeds: 0 },
  { id: '202', type: 'Shared', status: 'Available', student: null, floor: 2, beds: 2, availableBeds: 2 },
  { id: '203', type: 'Shared', status: 'Occupied', student: 'David K. & Leo P.', floor: 2, beds: 2, availableBeds: 0 },
  { id: '204', type: 'Single', status: 'Available', student: null, floor: 2, beds: 1, availableBeds: 1 },
  { id: '205', type: 'Mixed', status: 'Occupied', student: 'Emily W.', floor: 2, beds: 4, availableBeds: 3 },
  { id: '206', type: 'Single', status: 'Available', student: null, floor: 2, beds: 1, availableBeds: 1 },
];

export default function HostelAllocationsPage() {
  const { toast } = useToast();
  const [view, setView] = React.useState<'grid' | 'table'>('grid');
  const [rooms, setRooms] = React.useState(initialRooms);
  const [search, setSearch] = React.useState('');
  const [selectedFloor, setSelectedFloor] = React.useState('all');

  const handleRoomAction = (room: any) => {
    if (room.availableBeds > 0) {
      toast({
        title: `Bed Allocation Initiated`,
        description: `Room ${room.id} (${room.type}) has ${room.availableBeds} beds available.`,
      });
    } else {
      toast({
        variant: "destructive",
        title: `Room ${room.id} Full`,
        description: `All ${room.beds} beds are currently occupied.`,
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-green-500 hover:bg-green-600 shadow-green-100';
      case 'Occupied': return 'bg-destructive hover:bg-destructive/90 shadow-red-100';
      case 'Partial': return 'bg-amber-500 hover:bg-amber-600 shadow-amber-100';
      default: return 'bg-muted';
    }
  };

  const floors = Array.from(new Set(rooms.map(r => r.floor))).sort();
  
  const filteredRooms = rooms.filter(r => {
    const matchesSearch = r.id.includes(search) || (r.student && r.student.toLowerCase().includes(search.toLowerCase()));
    const matchesFloor = selectedFloor === 'all' || r.floor === parseInt(selectedFloor);
    return matchesSearch && matchesFloor;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Smart Room Management</h1>
            <p className="text-muted-foreground font-medium">Visual occupancy tracking and bed-level allocation.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setView(view === 'grid' ? 'table' : 'grid')} className="h-9">
              {view === 'grid' ? <List className="mr-2 h-4 w-4" /> : <Grid className="mr-2 h-4 w-4" />}
              {view === 'grid' ? 'Table View' : 'Visual Grid'}
            </Button>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" className="font-bold h-9">
                  <UserPlus className="mr-2 h-4 w-4" /> New Allocation
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Allocate New Resident</DialogTitle>
                  <DialogDescription>Assign a verified student to an available bed in Wing A.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="student">Student Selection</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Search verified students..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="s1">Robert Wilson (B.Tech CS)</SelectItem>
                        <SelectItem value="s2">David Clerk (B.Sc Physics)</SelectItem>
                        <SelectItem value="s3">Emma Watson (MBA)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="room">Target Room</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select available room..." />
                      </SelectTrigger>
                      <SelectContent>
                        {rooms.filter(r => r.availableBeds > 0).map(r => (
                          <SelectItem key={r.id} value={r.id}>Room {r.id} ({r.type} - {r.availableBeds} free)</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full" onClick={() => toast({ title: "Allocation Successful", description: "Bed assigned and student notified." })}>
                    Complete Allocation
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border shadow-sm">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search room or student..." 
              className="pl-9 h-10" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={selectedFloor} onValueChange={setSelectedFloor}>
            <SelectTrigger className="w-[180px] h-10">
              <SelectValue placeholder="Select Floor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Floors</SelectItem>
              <SelectItem value="1">1st Floor</SelectItem>
              <SelectItem value="2">2nd Floor</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-auto hidden lg:flex">
            <div className="flex items-center gap-1.5"><div className="h-3 w-3 rounded-full bg-green-500" /> Vacant</div>
            <div className="flex items-center gap-1.5"><div className="h-3 w-3 rounded-full bg-destructive" /> Full</div>
            <div className="flex items-center gap-1.5"><div className="h-3 w-3 rounded-full bg-amber-500" /> Partial</div>
          </div>
        </div>

        {view === 'grid' ? (
          <div className="space-y-8">
            {floors.filter(f => selectedFloor === 'all' || f === parseInt(selectedFloor)).map(floor => (
              <Card key={floor} className="border-none shadow-sm overflow-hidden">
                <CardHeader className="bg-muted/30 py-3 border-b flex flex-row justify-between items-center">
                  <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <HomeIcon className="h-3 w-3" /> Floor {floor} - Wing A
                  </CardTitle>
                  <Badge variant="outline" className="text-[9px] bg-white">
                    {filteredRooms.filter(r => r.floor === floor && r.status === 'Available').length} Rooms Vacant
                  </Badge>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {filteredRooms.filter(r => r.floor === floor).map(room => (
                      <TooltipProvider key={room.id}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              onClick={() => handleRoomAction(room)}
                              className={cn(
                                "relative h-28 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all hover:scale-105 shadow-sm text-white border-2 border-transparent",
                                getStatusColor(room.status)
                              )}
                            >
                              <span className="text-xl font-black">{room.id}</span>
                              <div className="h-px w-8 bg-white/30 my-1" />
                              <span className="text-[9px] opacity-80 uppercase font-black tracking-widest">{room.type}</span>
                              <Badge variant="outline" className="mt-1 border-white/30 text-white bg-white/10 text-[8px] px-1 h-4">
                                {room.beds - room.availableBeds}/{room.beds} Beds
                              </Badge>
                              {room.status === 'Occupied' && <ShieldCheck className="h-3 w-3 absolute top-2 right-2 text-white/50" />}
                              {room.status === 'Available' && <CheckCircle2 className="h-3 w-3 absolute top-2 right-2 opacity-50" />}
                            </button>
                          </TooltipTrigger>
                          <TooltipContent className="bg-popover text-popover-foreground border shadow-2xl p-4 min-w-[200px] rounded-xl">
                            <div className="space-y-2">
                              <p className="font-black text-sm uppercase tracking-tight">Room {room.id} Detail</p>
                              <div className="space-y-1 text-xs font-medium">
                                <p className="flex justify-between"><span>Category:</span> <span className="font-bold">{room.type}</span></p>
                                <p className="flex justify-between"><span>Status:</span> <span className={cn("font-bold", room.status === 'Available' ? 'text-green-600' : 'text-destructive')}>{room.status}</span></p>
                                <p className="flex justify-between"><span>Availability:</span> <span className="font-bold">{room.availableBeds} beds free</span></p>
                              </div>
                              {room.student && (
                                <div className="border-t pt-2 mt-2">
                                  <p className="text-[10px] font-black uppercase text-muted-foreground mb-1">Occupants</p>
                                  <p className="text-xs italic font-medium">{room.student}</p>
                                </div>
                              )}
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
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="pl-6">Room</TableHead>
                    <TableHead>Floor</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Occupants</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right pr-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRooms.map((room) => (
                    <TableRow key={room.id} className="group hover:bg-slate-50">
                      <TableCell className="pl-6 font-black text-primary">{room.id}</TableCell>
                      <TableCell className="font-medium">{room.floor}</TableCell>
                      <TableCell className="font-medium">{room.type}</TableCell>
                      <TableCell className="text-xs text-muted-foreground font-medium">{room.student || 'None'}</TableCell>
                      <TableCell>
                        <Badge 
                          variant="outline"
                          className={cn(
                            "px-3 py-1 border-none shadow-sm font-bold text-[10px] uppercase",
                            room.status === 'Available' ? 'bg-green-100 text-green-700' : 
                            room.status === 'Partial' ? 'bg-amber-100 text-amber-700' : 
                            'bg-red-100 text-red-700'
                          )}
                        >
                          {room.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="font-bold uppercase text-[10px] hover:text-primary" 
                          onClick={() => handleRoomAction(room)}
                        >
                          {room.status === 'Available' ? 'Allocate Bed' : 'View Stats'}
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
              <CardTitle className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                <Info className="h-4 w-4 text-primary" /> Capacity Planning
              </CardTitle>
            </CardHeader>
            <CardContent className="text-[11px] font-medium space-y-3">
              <div className="flex justify-between items-center"><span>Total Beds:</span> <span className="font-bold">500</span></div>
              <div className="flex justify-between items-center"><span>Allocated:</span> <span className="font-bold text-primary">458</span></div>
              <div className="flex justify-between items-center"><span>Buffer Beds:</span> <span className="font-bold text-amber-600">42</span></div>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-sm md:col-span-2">
            <CardHeader className="pb-2 flex flex-row justify-between items-center">
              <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Allocation Efficiency</CardTitle>
              <Badge variant="outline" className="text-[9px] font-bold">91.6% Total</Badge>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-8">
                <div className="flex-1 space-y-3">
                  <div className="flex justify-between text-[11px] font-black text-muted-foreground uppercase">
                    <span>Overall Occupancy</span>
                    <span className="text-primary">91.6%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary shadow-sm" style={{ width: '91.6%' }} />
                  </div>
                </div>
                <div className="text-center px-6 border-l py-2">
                  <p className="text-3xl font-black text-primary">42</p>
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Vacant Beds</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
