
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Home as HomeIcon, 
  UserPlus, 
  Search, 
  Grid, 
  List, 
  ShieldCheck,
  Loader2,
  RefreshCcw,
  Plus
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

export default function HostelAllocationsPage() {
  const { toast } = useToast();
  const [view, setView] = React.useState<'grid' | 'table'>('grid');
  const [rooms, setRooms] = React.useState<any[]>([]);
  const [students, setStudents] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const [selectedFloor, setSelectedFloor] = React.useState('all');
  
  // Allocation Form State
  const [targetRoomId, setTargetRoomId] = React.useState('');
  const [targetStudentId, setTargetStudentId] = React.useState('');
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  // New Room Form State
  const [isRoomDialogOpen, setIsRoomDialogOpen] = React.useState(false);
  const [newRoom, setNewRoom] = React.useState({ id: '', type: 'Single', floor: 1, beds: 1 });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [roomsRes, studentsRes] = await Promise.all([
        fetch('/api/data/hostel_rooms?t=' + Date.now()),
        fetch('/api/data/students?t=' + Date.now())
      ]);
      
      const roomsData = await roomsRes.json();
      const studentsData = await studentsRes.json();
      
      setRooms(Array.isArray(roomsData) ? roomsData : []);
      setStudents(Array.isArray(studentsData) ? studentsData : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch allocation records." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleCreateRoom = async () => {
    if (!newRoom.id) return;
    setIsSubmitting(true);
    try {
      const roomData = {
        ...newRoom,
        status: 'Available',
        student: null,
        availableBeds: newRoom.beds
      };
      const response = await fetch('/api/data/hostel_rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(roomData)
      });
      if (response.ok) {
        toast({ title: "Room Created", description: `Room ${newRoom.id} added to wing.` });
        setIsRoomDialogOpen(false);
        setNewRoom({ id: '', type: 'Single', floor: 1, beds: 1 });
        fetchData();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to create room." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAllocate = async () => {
    if (!targetRoomId || !targetStudentId) {
      toast({ variant: "destructive", title: "Missing Data", description: "Please select both a student and a room." });
      return;
    }

    setIsSubmitting(true);
    try {
      const room = rooms.find(r => r.id === targetRoomId);
      const student = students.find(s => s.id === targetStudentId);

      if (!room || !student) throw new Error("Invalid selection");

      const updatedRoom = {
        ...room,
        student: student.name,
        status: room.beds > 1 && (room.availableBeds || room.beds) > 1 ? 'Partial' : 'Occupied',
        availableBeds: Math.max(0, (room.availableBeds ?? room.beds) - 1)
      };

      const response = await fetch('/api/data/hostel_rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedRoom)
      });

      if (response.ok) {
        toast({ title: "Allocation Successful", description: `${student.name} has been assigned to Room ${room.id}.` });
        setIsDialogOpen(false);
        setTargetRoomId('');
        setTargetStudentId('');
        fetchData();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Process Error", description: "Could not complete allocation via API." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeallocate = async (roomId: string) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room || room.status === 'Available') return;

    if (!confirm(`Check-out occupant from Room ${roomId}?`)) return;

    try {
      const updatedRoom = {
        ...room,
        student: null,
        status: 'Available',
        availableBeds: room.beds
      };

      const response = await fetch('/api/data/hostel_rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedRoom)
      });

      if (response.ok) {
        toast({ title: "Check-out Complete", description: `Room ${roomId} is now vacant.` });
        fetchData();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to update room status." });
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

  const floors = Array.from(new Set(rooms.map(r => r.floor))).sort((a: any, b: any) => a - b);
  
  const filteredRooms = rooms.filter(r => {
    const matchesSearch = String(r.id).includes(search) || (r.student && r.student.toLowerCase().includes(search.toLowerCase()));
    const matchesFloor = selectedFloor === 'all' || String(r.floor) === selectedFloor;
    return matchesSearch && matchesFloor;
  });

  const occupiedStudentNames = rooms.filter(r => r.student).map(r => r.student);
  const availableStudents = students.filter(s => s.services?.hostel === true && !occupiedStudentNames.includes(s.name));

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase">Room Intel Console</h1>
            <p className="text-muted-foreground font-medium">Persistent bed-level tracking and student allocation.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={fetchData} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
            
            <Dialog open={isRoomDialogOpen} onOpenChange={setIsRoomDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="font-bold h-9">
                  <Plus className="mr-2 h-4 w-4" /> Add Room
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Register New Room</DialogTitle>
                  <DialogDescription>Add a physical room unit to the hostel wing.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Room ID / Number</Label>
                    <Input value={newRoom.id} onChange={e => setNewRoom({...newRoom, id: e.target.value})} placeholder="e.g. 301" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Floor</Label>
                      <Input 
                        type="number" 
                        value={isNaN(newRoom.floor) ? '' : String(newRoom.floor)} 
                        onChange={e => setNewRoom({...newRoom, floor: parseInt(e.target.value) || 0})} 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Beds</Label>
                      <Input 
                        type="number" 
                        value={isNaN(newRoom.beds) ? '' : String(newRoom.beds)} 
                        onChange={e => setNewRoom({...newRoom, beds: parseInt(e.target.value) || 0})} 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Type</Label>
                    <Select value={newRoom.type} onValueChange={v => setNewRoom({...newRoom, type: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Single">Single Executive</SelectItem>
                        <SelectItem value="Shared">Shared Standard</SelectItem>
                        <SelectItem value="Dorm">Dormitory</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button className="w-full" onClick={handleCreateRoom} disabled={isSubmitting}>Register Room</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="font-bold h-9 shadow-lg shadow-primary/20">
                  <UserPlus className="mr-2 h-4 w-4" /> New Allocation
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Allocate Resident</DialogTitle>
                  <DialogDescription>Assign a student from the live registry to an available bed.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label>Target Student</Label>
                    <Select value={targetStudentId} onValueChange={setTargetStudentId}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select student..." />
                      </SelectTrigger>
                      <SelectContent>
                        {availableStudents.length > 0 ? availableStudents.map(s => (
                          <SelectItem key={s.id} value={s.id}>
                            <div className="flex flex-col items-start">
                              <span className="font-bold">{s.name}</span>
                              <span className="text-[10px] opacity-70">{s.id} • {s.department}</span>
                            </div>
                          </SelectItem>
                        )) : (
                          <div className="p-2 text-xs text-muted-foreground text-center">No students awaiting allocation.</div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Target Room</Label>
                    <Select value={targetRoomId} onValueChange={setTargetRoomId}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select available room..." />
                      </SelectTrigger>
                      <SelectContent>
                        {rooms.filter(r => (r.availableBeds ?? r.beds) > 0).map(r => (
                          <SelectItem key={r.id} value={r.id}>Room {r.id} ({r.type} • {r.availableBeds ?? r.beds} beds free)</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" className="w-full h-11" onClick={handleAllocate} disabled={isSubmitting}>
                    {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Persisting...</> : "Complete Allocation"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border shadow-sm">
          <div className="relative flex-1 max-sm:w-full max-w-sm">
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
              {floors.map((f: any) => (
                <SelectItem key={f} value={f.toString()}>Floor {f}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="ghost" size="sm" onClick={() => setView(view === 'grid' ? 'table' : 'grid')} className="h-10 ml-auto">
            {view === 'grid' ? <List className="mr-2 h-4 w-4" /> : <Grid className="mr-2 h-4 w-4" />}
            {view === 'grid' ? 'Table View' : 'Visual Grid'}
          </Button>
        </div>

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Syncing Room Intelligence...</p>
          </div>
        ) : view === 'grid' ? (
          <div className="space-y-8">
            {floors.filter(f => selectedFloor === 'all' || String(f) === selectedFloor).map((floor: any) => (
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
                              onClick={() => room.status !== 'Available' ? handleDeallocate(room.id) : null}
                              className={cn(
                                "relative h-28 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all hover:scale-105 shadow-sm text-white border-2 border-transparent",
                                getStatusColor(room.status)
                              )}
                            >
                              <span className="text-xl font-black">{room.id}</span>
                              <div className="h-px w-8 bg-white/30 my-1" />
                              <span className="text-[9px] opacity-80 uppercase font-black tracking-widest">{room.type}</span>
                              <Badge variant="outline" className="mt-1 border-white/30 text-white bg-white/10 text-[8px] px-1 h-4">
                                {(room.beds || 1) - (room.availableBeds ?? room.beds ?? 1)}/{room.beds || 1} Beds
                              </Badge>
                            </button>
                          </TooltipTrigger>
                          <TooltipContent className="p-4 rounded-xl border-none shadow-2xl">
                             <div className="space-y-1 text-center">
                               <p className="font-black text-sm">Room {room.id}</p>
                               <p className="text-[10px] font-bold opacity-70">{room.student || 'VACANT'}</p>
                               {room.status !== 'Available' && (
                                 <p className="text-[9px] text-destructive-foreground font-bold uppercase mt-2">Click to Check-out</p>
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
                          className="font-bold uppercase text-[10px] hover:text-destructive" 
                          onClick={() => handleDeallocate(room.id)}
                          disabled={room.status === 'Available'}
                        >
                          Check-out
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
