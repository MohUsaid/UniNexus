
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User as UserIcon, Mail, Phone, MapPin, GraduationCap, Loader2, Camera, ShieldCheck, BadgeCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function ProfilePage() {
  const [user, setUser] = React.useState<any>(null);
  const [isSaving, setIsSaving] = React.useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  if (!user) return null;

  const handleSaveChanges = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast({ title: "Profile Updated", description: "Identity parameters successfully synchronized." });
    }, 1200);
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="relative h-48 w-full rounded-3xl bg-gradient-to-r from-primary to-blue-600 overflow-hidden shadow-2xl">
           <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
           <div className="absolute -bottom-16 left-8 flex items-end gap-6">
              <div className="relative group">
                <Avatar className="h-40 w-40 border-[8px] border-white shadow-2xl bg-white">
                  <AvatarImage src={`https://picsum.photos/seed/${user.id}/300/300`} />
                  <AvatarFallback className="text-4xl font-black">{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 rounded-full cursor-pointer">
                  <Camera className="text-white h-8 w-8" />
                </div>
              </div>
              <div className="pb-20 space-y-1">
                 <h1 className="text-3xl font-black text-white drop-shadow-md">{user.name}</h1>
                 <div className="flex items-center gap-2">
                    <Badge className="bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-md text-[10px] uppercase font-black tracking-widest">{user.role}</Badge>
                    <BadgeCheck className="h-4 w-4 text-white animate-pulse" />
                 </div>
              </div>
           </div>
        </div>

        <div className="pt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
             <Card className="border-none shadow-sm overflow-hidden">
                <CardHeader className="bg-slate-50 border-b pb-4"><CardTitle className="text-sm uppercase font-black tracking-widest">Verification Status</CardTitle></CardHeader>
                <CardContent className="pt-6 space-y-4">
                   <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-muted-foreground">ID Verification</span>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-2">VERIFIED</Badge>
                   </div>
                   <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-muted-foreground">Email Status</span>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-2">ACTIVE</Badge>
                   </div>
                   <div className="pt-4 flex items-center gap-2 text-[10px] font-black text-primary uppercase bg-primary/5 p-3 rounded-xl border border-primary/10">
                      <ShieldCheck className="h-4 w-4" /> Secure Identity Node
                   </div>
                </CardContent>
             </Card>

             <Card className="border-none shadow-sm">
                <CardHeader><CardTitle className="text-sm uppercase font-black tracking-widest">Academic Summary</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                   <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Department</p>
                      <p className="text-sm font-bold flex items-center gap-2"><GraduationCap className="h-4 w-4 text-primary" /> {user.course || 'B.Tech CS'}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Semester</p>
                      <p className="text-sm font-bold">{user.semester || '5th Semester'}</p>
                   </div>
                </CardContent>
             </Card>
          </div>

          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Account Configuration</CardTitle>
              <CardDescription>Update your personal interaction parameters.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest">Legal Name</Label>
                  <div className="relative group">
                    <UserIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary" />
                    <Input className="pl-10 h-11 bg-slate-50 border-none rounded-xl" defaultValue={user.name} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest">Official Email</Label>
                  <div className="relative group">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary" />
                    <Input className="pl-10 h-11 bg-slate-50 border-none rounded-xl" defaultValue={`${user.id.toLowerCase()}@uninexus.edu`} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest">Contact Node</Label>
                  <div className="relative group">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary" />
                    <Input className="pl-10 h-11 bg-slate-50 border-none rounded-xl" defaultValue="+91-98765-43210" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest">Address Segment</Label>
                  <div className="relative group">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary" />
                    <Input className="pl-10 h-11 bg-slate-50 border-none rounded-xl" defaultValue="Vellore, Tamil Nadu" />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="justify-end border-t p-6">
              <Button onClick={handleSaveChanges} disabled={isSaving} className="h-11 px-8 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-primary/20">
                {isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Synchronizing...</> : "Apply Changes"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
