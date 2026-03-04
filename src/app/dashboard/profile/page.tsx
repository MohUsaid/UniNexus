
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User as UserIcon, Mail, Phone, MapPin, GraduationCap, Loader2, Camera, ShieldCheck, BadgeCheck, IdCard, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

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
        <div className="relative h-64 w-full rounded-3xl bg-gradient-to-br from-primary via-blue-600 to-indigo-700 overflow-hidden shadow-2xl">
           <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
           <div className="absolute -bottom-16 left-12 flex items-end gap-8">
              <div className="relative group">
                <Avatar className="h-44 w-44 border-[10px] border-white shadow-2xl bg-white">
                  <AvatarImage src={`https://picsum.photos/seed/${user.id}/400/400`} />
                  <AvatarFallback className="text-5xl font-black">{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 rounded-full cursor-pointer">
                  <Camera className="text-white h-10 w-10" />
                </div>
              </div>
              <div className="pb-20 space-y-2">
                 <h1 className="text-4xl font-black text-white drop-shadow-xl font-headline tracking-tight">{user.name}</h1>
                 <div className="flex items-center gap-3">
                    <Badge className="bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-xl text-[10px] uppercase font-black tracking-widest px-4 py-1.5">
                      {user.role}
                    </Badge>
                    <BadgeCheck className="h-6 w-6 text-green-300 animate-pulse" />
                 </div>
              </div>
           </div>
        </div>

        <div className="pt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
             <Card className="border-none shadow-sm overflow-hidden bg-white">
                <CardHeader className="bg-slate-50/50 border-b pb-4">
                  <CardTitle className="text-xs uppercase font-black tracking-widest text-primary flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" /> Security Hub
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-5">
                   <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/50 border border-slate-100">
                      <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">ID VERIFICATION</span>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-2.5 py-1 text-[9px] font-black">ACTIVE</Badge>
                   </div>
                   <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/50 border border-slate-100">
                      <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">EMAIL STATUS</span>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-2.5 py-1 text-[9px] font-black">SECURE</Badge>
                   </div>
                   <div className="pt-2 text-[10px] text-muted-foreground italic text-center">
                      Last synced: {new Date().toLocaleDateString()}
                   </div>
                </CardContent>
             </Card>

             <Card className="border-none shadow-sm bg-white">
                <CardHeader className="pb-2"><CardTitle className="text-xs uppercase font-black tracking-widest text-primary">Academic Node</CardTitle></CardHeader>
                <CardContent className="space-y-5 pt-4">
                   <div className="space-y-1.5">
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Department</p>
                      <p className="text-sm font-bold flex items-center gap-2 bg-slate-50 p-3 rounded-xl"><GraduationCap className="h-4 w-4 text-primary" /> {user.course || 'B.Tech CS'}</p>
                   </div>
                   <div className="space-y-1.5">
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Session Year</p>
                      <p className="text-sm font-bold flex items-center gap-2 bg-slate-50 p-3 rounded-xl"><Calendar className="h-4 w-4 text-primary" /> 2024 - 2025</p>
                   </div>
                </CardContent>
             </Card>
          </div>

          <Card className="lg:col-span-2 border-none shadow-sm bg-white">
            <CardHeader className="border-b pb-6">
              <CardTitle className="text-2xl font-black font-headline text-primary uppercase tracking-tight">Account Configuration</CardTitle>
              <CardDescription className="text-sm font-medium">Manage your personal interaction parameters and institutional identity.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2.5">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Legal Name</Label>
                  <div className="relative group">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input className="pl-12 h-13 bg-slate-50/50 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold" defaultValue={user.name} />
                  </div>
                </div>
                <div className="space-y-2.5">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Official Email</Label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input className="pl-12 h-13 bg-slate-50/50 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold" defaultValue={`${user.id.toLowerCase()}@uninexus.edu`} />
                  </div>
                </div>
                <div className="space-y-2.5">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Contact Node</Label>
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input className="pl-12 h-13 bg-slate-50/50 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold" defaultValue="+91-98765-43210" />
                  </div>
                </div>
                <div className="space-y-2.5">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Location Segment</Label>
                  <div className="relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input className="pl-12 h-13 bg-slate-50/50 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold" defaultValue="Vellore, Tamil Nadu" />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="justify-end border-t p-8 bg-slate-50/30">
              <Button onClick={handleSaveChanges} disabled={isSaving} className="h-13 px-10 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/25 hover:scale-105 transition-transform">
                {isSaving ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Synchronizing...</> : "Apply Parameters"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
