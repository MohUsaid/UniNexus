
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
        <div className="relative h-72 w-full rounded-[2.5rem] bg-gradient-to-r from-[#1a3a5f] via-[#2277CC] to-[#1a3a5f] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
           <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
           
           <div className="absolute -bottom-16 left-12 flex items-end gap-10">
              <div className="relative group">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all duration-500" />
                <Avatar className="h-48 w-44 border-[12px] border-white shadow-2xl bg-white relative z-10 rounded-[3rem]">
                  <AvatarImage src={`https://picsum.photos/seed/${user.id}/400/400`} />
                  <AvatarFallback className="text-6xl font-black bg-slate-50 text-primary">{user.name ? user.name.charAt(0) : 'U'}</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 bg-primary p-3 rounded-2xl shadow-xl text-white z-20 cursor-pointer hover:scale-110 transition-transform">
                  <Camera className="h-5 w-5" />
                </div>
              </div>
              <div className="pb-20 space-y-3">
                 <div className="flex items-center gap-3">
                    <h1 className="text-5xl font-black text-white drop-shadow-2xl font-headline tracking-tighter uppercase">{user.name}</h1>
                    <BadgeCheck className="h-8 w-8 text-green-400 drop-shadow-lg animate-pulse" />
                 </div>
                 <div className="flex items-center gap-3">
                    <Badge className="bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-2xl text-[10px] uppercase font-black tracking-[0.2em] px-5 py-2 rounded-xl">
                      {user.role} ACCESS NODE
                    </Badge>
                    <div className="h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
                    <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">Verified Identity</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
             {/* System Sync Hub */}
             <Card className="border-none shadow-xl bg-white rounded-[2rem] overflow-hidden group">
                <CardHeader className="bg-slate-50/80 border-b border-slate-100 pb-4">
                  <CardTitle className="text-[10px] uppercase font-black tracking-[0.2em] text-primary flex items-center justify-between">
                    <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Security Protocol</div>
                    <Activity className="h-3 w-3 text-green-500 animate-pulse" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-8 space-y-6">
                   <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 group-hover:border-primary/20 transition-colors">
                         <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Auth Integrity</span>
                         <Badge className="bg-green-100 text-green-700 border-none px-3 py-1 text-[9px] font-black uppercase">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 group-hover:border-primary/20 transition-colors">
                         <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Ledger Sync</span>
                         <Badge className="bg-blue-100 text-blue-700 border-none px-3 py-1 text-[9px] font-black uppercase">Verified</Badge>
                      </div>
                   </div>
                   <div className="pt-4 border-t border-dashed flex flex-col items-center gap-1">
                      <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Institutional Node Reconciled</p>
                      <p className="text-[10px] font-bold text-primary flex items-center gap-1.5"><Clock className="h-3 w-3" /> {lastSynced}</p>
                   </div>
                </CardContent>
             </Card>

             {/* Institutional Context */}
             <Card className="border-none shadow-xl bg-white rounded-[2rem] overflow-hidden">
                <CardHeader className="bg-primary/5 pb-2 border-b border-primary/10">
                  <CardTitle className="text-[10px] uppercase font-black tracking-[0.2em] text-primary flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" /> Academic Node
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 pt-8">
                   <div className="space-y-2">
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest ml-1">Assigned Department</p>
                      <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                          <GraduationCap className="h-5 w-5" />
                        </div>
                        <p className="text-sm font-black text-slate-800 uppercase tracking-tight">{user.course || 'Institutional Administration'}</p>
                      </div>
                   </div>
                   <div className="space-y-2">
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest ml-1">Current Session</p>
                      <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                          <Calendar className="h-5 w-5" />
                        </div>
                        <p className="text-sm font-black text-slate-800 uppercase tracking-tight">Academic Year 2024 - 25</p>
                      </div>
                   </div>
                </CardContent>
             </Card>
          </div>

          {/* Form Node: Identity Configuration */}
          <Card className="lg:col-span-8 border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none"><IdCard className="h-40 w-40" /></div>
            <CardHeader className="border-b border-slate-100 p-8">
              <CardTitle className="text-3xl font-black font-headline text-slate-900 uppercase tracking-tighter">Parameter Configuration</CardTitle>
              <CardDescription className="text-sm font-bold uppercase tracking-widest text-muted-foreground/60">Update institutional identity nodes and contact segments.</CardDescription>
            </CardHeader>
            <form onSubmit={handleSaveChanges}>
              <CardContent className="p-8 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Identity: Full Name</Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <UserIcon className="h-4.5 w-4.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      </div>
                      <Input 
                        className="pl-12 h-14 bg-slate-50 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-sm font-black uppercase tracking-tight border-2" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Identity: Official Email</Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail className="h-4.5 w-4.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      </div>
                      <Input 
                        className="pl-12 h-14 bg-slate-50 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold border-2" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Contact: Communication Node</Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Phone className="h-4.5 w-4.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      </div>
                      <Input 
                        className="pl-12 h-14 bg-slate-50 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-sm font-black border-2" 
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Geographical Segment</Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <MapPin className="h-4.5 w-4.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      </div>
                      <Input 
                        className="pl-12 h-14 bg-slate-50 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold border-2" 
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="justify-between border-t border-slate-100 p-8 bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-primary shadow-sm">
                    <RefreshCcw className={cn("h-5 w-5", isSaving && "animate-spin")} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest leading-none mb-1">Database Protocol</span>
                    <span className="text-[10px] font-bold text-slate-600 uppercase">Synchronous Push Enabled</span>
                  </div>
                </div>
                <Button type="submit" disabled={isSaving} className="h-14 px-12 rounded-2xl font-black uppercase tracking-[0.2em] shadow-[0_15px_30px_-5px_rgba(34,119,204,0.3)] hover:scale-105 active:scale-95 transition-all duration-300 bg-primary">
                  {isSaving ? <><Loader2 className="mr-3 h-5 w-5 animate-spin" /> Finalizing Node...</> : "Commit Changes"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
