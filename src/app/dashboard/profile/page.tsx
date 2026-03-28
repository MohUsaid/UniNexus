"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  User as UserIcon, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Loader2, 
  Camera, 
  ShieldCheck, 
  BadgeCheck, 
  IdCard, 
  Calendar, 
  RefreshCcw, 
  Activity,
  Clock 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const [user, setUser] = React.useState<any>(null);
  const [isSaving, setIsSaving] = React.useState(false);
  const [lastSynced, setLastSynced] = React.useState<string>('');
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    contact: '+91-98765-43210',
    location: 'Vellore, Tamil Nadu'
  });
  const { toast } = useToast();

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const u = JSON.parse(storedUser);
      setUser(u);
      setFormData({
        name: u.name || '',
        email: u.email || `${u.id.toLowerCase()}@uninexus.edu`,
        contact: u.contact || '+91-98765-43210',
        location: u.location || 'Vellore, Tamil Nadu'
      });
      setLastSynced(new Date().toLocaleTimeString());
    }
  }, []);

  if (!user) return null;

  const handleSaveChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      // 1. Update the 'users' entry (Authentication & Role)
      const userUpdate = await fetch('/api/data/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: user.id,
          name: formData.name,
          email: formData.email
        })
      });

      // 2. If student, update the 'students' entry (Academic Record)
      if (user.role === 'Student') {
        await fetch('/api/data/students', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: user.id,
            name: formData.name,
            email: formData.email,
            contact: formData.contact
          })
        });
      }

      if (userUpdate.ok) {
        // 3. Update local session to reflect changes in UI (Sidebar/Header)
        const updatedUser = { ...user, name: formData.name, email: formData.email };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        toast({ 
          title: "Parameters Reconciled", 
          description: "Institutional identity successfully synchronized with the central node." 
        });
        
        setLastSynced(new Date().toLocaleTimeString());
        
        // Brief delay for visual satisfaction
        setTimeout(() => {
          setIsSaving(false);
        }, 800);
      }
    } catch (error) {
      toast({ 
        variant: "destructive", 
        title: "Synchronization Error", 
        description: "Failed to communicate with institutional registry node." 
      });
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
        {/* Advanced Identity Banner */}
        <div className="relative h-72 w-full rounded-[3rem] bg-gradient-to-r from-[#1a3a5f] via-[#2277CC] to-[#1a3a5f] overflow-hidden shadow-[0_30px_60px_-12px_rgba(0,0,0,0.25)]">
           <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
           
           <div className="absolute -bottom-16 left-12 flex items-end gap-10">
              <div className="relative group">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-all duration-500" />
                <Avatar className="h-52 w-48 border-[14px] border-white shadow-2xl bg-white relative z-10 rounded-[3.5rem]">
                  <AvatarImage src={`https://picsum.photos/seed/${user.id}/400/400`} />
                  <AvatarFallback className="text-6xl font-black bg-slate-50 text-primary">{user.name ? user.name.charAt(0) : 'U'}</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 bg-primary p-4 rounded-2xl shadow-2xl text-white z-20 cursor-pointer hover:scale-110 active:scale-95 transition-transform border-4 border-white">
                  <Camera className="h-6 w-6" />
                </div>
              </div>
              <div className="pb-24 space-y-3">
                 <div className="flex items-center gap-4">
                    <h1 className="text-6xl font-black text-white drop-shadow-2xl font-headline tracking-tighter uppercase">{user.name}</h1>
                    <BadgeCheck className="h-10 w-10 text-green-400 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)] animate-pulse" />
                 </div>
                 <div className="flex items-center gap-4">
                    <Badge className="bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-2xl text-[10px] uppercase font-black tracking-[0.3em] px-6 py-2.5 rounded-xl border-2">
                      {user.role} ACCESS NODE
                    </Badge>
                    <div className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_15px_#4ade80] animate-ping" />
                    <span className="text-[10px] font-black text-white/70 uppercase tracking-widest">Institutional Verified</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-8">
             {/* System Sync Hub */}
             <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden group hover:shadow-primary/10 transition-all">
                <CardHeader className="bg-slate-50/80 border-b border-slate-100 pb-5 p-8">
                  <CardTitle className="text-[11px] uppercase font-black tracking-[0.3em] text-primary flex items-center justify-between">
                    <div className="flex items-center gap-3 text-slate-900"><ShieldCheck className="h-5 w-5 text-primary" /> Security Protocol</div>
                    <Activity className="h-4 w-4 text-green-500 animate-pulse" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-10 p-8 space-y-8">
                   <div className="space-y-5">
                      <div className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 border-2 border-slate-100 group-hover:border-primary/20 transition-all shadow-inner">
                         <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Auth Integrity</span>
                         <Badge className="bg-green-100 text-green-700 border-none px-4 py-1.5 text-[9px] font-black uppercase rounded-lg">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 border-2 border-slate-100 group-hover:border-primary/20 transition-all shadow-inner">
                         <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Registry Sync</span>
                         <Badge className="bg-blue-100 text-blue-700 border-none px-4 py-1.5 text-[9px] font-black uppercase rounded-lg">Verified</Badge>
                      </div>
                   </div>
                   <div className="pt-6 border-t-2 border-dashed flex flex-col items-center gap-2">
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Node Reconciled</p>
                      <p className="text-xs font-black text-primary flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-full"><Clock className="h-4 w-4" /> {lastSynced}</p>
                   </div>
                </CardContent>
             </Card>

             {/* Institutional Context */}
             <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden transition-all hover:shadow-primary/5">
                <CardHeader className="bg-primary/5 pb-3 border-b border-primary/10 p-8">
                  <CardTitle className="text-[11px] uppercase font-black tracking-[0.3em] text-primary flex items-center gap-3">
                    <GraduationCap className="h-5 w-5" /> Academic Context
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 pt-10 p-8">
                   <div className="space-y-3">
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em] ml-2">Department Node</p>
                      <div className="flex items-center gap-5 bg-slate-50 p-5 rounded-3xl border-2 border-slate-100 shadow-inner group transition-all hover:bg-white hover:border-primary/20">
                        <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner group-hover:scale-110 transition-transform">
                          <GraduationCap className="h-7 w-7" />
                        </div>
                        <p className="text-sm font-black text-slate-800 uppercase tracking-tight leading-tight">{user.course || 'Institutional Administration'}</p>
                      </div>
                   </div>
                   <div className="space-y-3">
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em] ml-2">Active Session</p>
                      <div className="flex items-center gap-5 bg-slate-50 p-5 rounded-3xl border-2 border-slate-100 shadow-inner group transition-all hover:bg-white hover:border-primary/20">
                        <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner group-hover:scale-110 transition-transform">
                          <Calendar className="h-7 w-7" />
                        </div>
                        <p className="text-sm font-black text-slate-800 uppercase tracking-tight leading-tight">Academic Year 2024 - 25</p>
                      </div>
                   </div>
                </CardContent>
             </Card>
          </div>

          {/* Form Node: Identity Configuration */}
          <Card className="lg:col-span-8 border-none shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] bg-white rounded-[3rem] overflow-hidden relative">
            <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none transform rotate-12"><IdCard className="h-64 w-64" /></div>
            <CardHeader className="border-b-2 border-slate-50 p-10">
              <CardTitle className="text-4xl font-black font-headline text-slate-900 uppercase tracking-tighter">Parameter Config</CardTitle>
              <CardDescription className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground/50">Modify institutional identity nodes & contact segments.</CardDescription>
            </CardHeader>
            <form onSubmit={handleSaveChanges}>
              <CardContent className="p-10 space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-2">Identity: Full Name</Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <UserIcon className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-all" />
                      </div>
                      <Input 
                        className="pl-14 h-16 bg-slate-50 border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-8 focus:ring-primary/5 transition-all text-base font-black uppercase tracking-tight border-2" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-2">Identity: Official Email</Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-all" />
                      </div>
                      <Input 
                        className="pl-14 h-16 bg-slate-50 border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-8 focus:ring-primary/5 transition-all text-base font-bold border-2" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-2">Contact: Communication Node</Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <Phone className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-all" />
                      </div>
                      <Input 
                        className="pl-14 h-16 bg-slate-50 border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-8 focus:ring-primary/5 transition-all text-base font-black border-2" 
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-2">Geographical Segment</Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <MapPin className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-all" />
                      </div>
                      <Input 
                        className="pl-14 h-16 bg-slate-50 border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-8 focus:ring-primary/5 transition-all text-base font-bold border-2" 
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="justify-between border-t-2 border-slate-50 p-10 bg-slate-50/30">
                <div className="flex items-center gap-5">
                  <div className="h-14 w-14 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-center text-primary shadow-xl">
                    <RefreshCcw className={cn("h-6 w-6", isSaving && "animate-spin")} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] leading-none mb-1.5">Database Protocol</span>
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">Sync-On-Commit Enabled</span>
                  </div>
                </div>
                <Button type="submit" disabled={isSaving} className="h-16 px-14 rounded-[1.5rem] font-black uppercase tracking-[0.3em] shadow-[0_20px_40px_-10px_rgba(34,119,204,0.4)] hover:scale-105 active:scale-95 transition-all duration-500 bg-primary border-none text-xs">
                  {isSaving ? <><Loader2 className="mr-4 h-6 w-6 animate-spin" /> Finalizing Node...</> : "Commit Identity"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
