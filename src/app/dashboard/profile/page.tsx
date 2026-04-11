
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
  Loader2, 
  Camera, 
  ShieldCheck, 
  BadgeCheck, 
  IdCard, 
  RefreshCcw, 
  Activity,
  Clock,
  AlertCircle,
  Sparkles,
  Video,
  Check
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function ProfilePage() {
  const [user, setUser] = React.useState<any>(null);
  const [isSaving, setIsSaving] = React.useState(false);
  const [lastSynced, setLastSynced] = React.useState<string>('');
  const [isSuiteMode, setIsSuiteMode] = React.useState(true);
  const [isProcessingSuite, setIsProcessingSuite] = React.useState(false);
  const [capturedImage, setCapturedImage] = React.useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = React.useState(false);
  const [hasCameraPermission, setHasCameraPermission] = React.useState<boolean | null>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    contact: '',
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
      
      const pref = localStorage.getItem(`suite_mode_${u.id}`);
      if (pref !== null) setIsSuiteMode(pref === 'true');
      
      const img = localStorage.getItem(`captured_photo_${u.id}`);
      if (img) setCapturedImage(img);
    }
  }, []);

  const getCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 400, height: 400 } });
      setHasCameraPermission(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setHasCameraPermission(false);
      toast({
        variant: 'destructive',
        title: 'Camera Access Denied',
        description: 'Please enable camera permissions in your browser settings to use this feature.',
      });
    }
  };

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, 400, 400);
        const imageData = canvasRef.current.toDataURL('image/jpeg');
        setCapturedImage(imageData);
        localStorage.setItem(`captured_photo_${user.id}`, imageData);
        
        // Stop the stream
        const stream = videoRef.current.srcObject as MediaStream;
        stream?.getTracks().forEach(track => track.stop());
        
        setIsCameraOpen(false);
        toast({
          title: "Identity Captured",
          description: "New photo node has been mapped to your profile.",
        });
      }
    }
  };

  const closeCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCameraOpen(false);
  };

  if (!user) return null;

  const isStudent = user.role === 'Student';

  const handleToggleSuite = (checked: boolean) => {
    setIsProcessingSuite(true);
    setTimeout(() => {
      setIsSuiteMode(checked);
      setIsProcessingSuite(false);
      localStorage.setItem(`suite_mode_${user.id}`, String(checked));
      toast({
        title: checked ? "Professional Node Active" : "Original Node Restored",
        description: checked ? "AI Suite template has been applied to your institutional identity." : "Profile photo reset to original state.",
      });
    }, 1200);
  };

  const handleSaveChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isStudent) return;
    
    setIsSaving(true);

    try {
      const userUpdate = await fetch('/api/data/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: user.id,
          name: formData.name,
          email: formData.email
        })
      });

      if (userUpdate.ok) {
        const updatedUser = { ...user, name: formData.name, email: formData.email };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        toast({ 
          title: "Parameters Reconciled", 
          description: "Institutional identity successfully synchronized with the central node." 
        });
        
        setLastSynced(new Date().toLocaleTimeString());
        setTimeout(() => setIsSaving(false), 800);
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
        <div className="relative h-72 w-full rounded-[3rem] bg-gradient-to-r from-[#1a3a5f] via-[#2277CC] to-[#1a3a5f] overflow-hidden shadow-[0_30px_60px_-12px_rgba(0,0,0,0.25)]">
           <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
           
           <div className="absolute -bottom-16 left-4 md:left-12 flex items-end gap-6 md:gap-10">
              <div className="relative group">
                <div className="relative">
                  <Avatar className="h-40 w-36 md:h-52 md:w-48 border-[10px] md:border-[14px] border-white shadow-2xl bg-white relative z-10 rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden">
                    <AvatarImage src={capturedImage || `https://picsum.photos/seed/${user.id}/400/400`} className={cn("object-cover", isSuiteMode && "opacity-90")} />
                    <AvatarFallback className="text-6xl font-black bg-slate-50 text-primary">{user.name ? user.name.charAt(0) : 'U'}</AvatarFallback>
                    
                    {isSuiteMode && (
                      <div className="absolute inset-0 z-20 pointer-events-none flex items-end animate-in fade-in zoom-in-95 duration-500">
                        <svg viewBox="0 0 400 400" className="w-full h-full text-slate-900 drop-shadow-2xl">
                          <path d="M50 400 Q 50 320, 100 280 L 300 280 Q 350 320, 350 400 Z" fill="currentColor" />
                          <path d="M160 280 L 200 320 L 240 280 Z" fill="white" />
                          <path d="M190 320 L 210 320 L 215 380 L 200 400 L 185 380 Z" fill="#2277CC" />
                          <path d="M190 315 L 210 315 L 215 335 L 185 335 Z" fill="#1a3a5f" />
                        </svg>
                      </div>
                    )}

                    {isProcessingSuite && (
                      <div className="absolute inset-0 z-30 bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                        <Loader2 className="h-10 w-10 animate-spin text-white" />
                      </div>
                    )}
                  </Avatar>
                  
                  <div className="absolute -top-4 -right-4 z-30 bg-white p-2 rounded-2xl shadow-xl border-2 border-primary/10">
                    <div className="bg-primary/5 p-3 rounded-xl flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-primary animate-pulse" />
                      <span className="text-[8px] font-black uppercase tracking-widest text-primary">AI Enhanced</span>
                    </div>
                  </div>
                </div>

                <div 
                  className="absolute -bottom-2 -right-2 bg-primary p-3 md:p-4 rounded-2xl shadow-2xl text-white z-40 cursor-pointer hover:scale-110 active:scale-95 transition-transform border-4 border-white"
                  onClick={() => { setIsCameraOpen(true); getCameraPermission(); }}
                >
                  <Camera className="h-5 w-5 md:h-6 md:w-6" />
                </div>
              </div>
              <div className="pb-20 md:pb-24 space-y-2 md:space-y-3">
                 <div className="flex items-center gap-2 md:gap-4">
                    <h1 className="text-3xl md:text-6xl font-black text-white drop-shadow-2xl font-headline tracking-tighter uppercase">{user.name}</h1>
                    <BadgeCheck className="h-6 w-6 md:h-10 md:w-10 text-green-400 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)] animate-pulse" />
                 </div>
                 <div className="flex items-center gap-2 md:gap-4">
                    <Badge className="bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-2xl text-[8px] md:text-[10px] uppercase font-black tracking-[0.3em] px-4 md:px-6 py-1.5 md:py-2.5 rounded-xl border-2">
                      {user.role} ACCESS NODE
                    </Badge>
                    <div className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_15px_#4ade80] animate-ping" />
                    <span className="text-[8px] md:text-[10px] font-black text-white/70 uppercase tracking-widest hidden sm:inline">Institutional Verified</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-8">
             <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden group hover:shadow-primary/10 transition-all border-2 border-primary/5">
               <CardHeader className="bg-primary/5 border-b border-primary/10 p-8">
                 <div className="flex items-center justify-between">
                   <div className="space-y-1">
                     <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                       <Sparkles className="h-4 w-4 text-primary" /> AI Suite Template
                     </CardTitle>
                     <CardDescription className="text-[9px] font-bold uppercase opacity-60">Generate professional node imagery</CardDescription>
                   </div>
                   <Switch checked={isSuiteMode} onCheckedChange={handleToggleSuite} disabled={isProcessingSuite} />
                 </div>
               </CardHeader>
               <CardContent className="p-8">
                 <p className="text-[10px] font-bold text-muted-foreground leading-relaxed uppercase tracking-tight italic">
                   Enable the Professional Suite Template to automatically process your profile photo for official institutional ID nodes and documents.
                 </p>
               </CardContent>
             </Card>

             <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden group hover:shadow-primary/10 transition-all">
                <CardHeader className="bg-slate-50/80 border-b border-slate-100 pb-5 p-8">
                  <CardTitle className="text-[11px] uppercase font-black tracking-[0.3em] text-primary flex items-center justify-between">
                    <div className="flex items-center gap-3 text-slate-900"><ShieldCheck className="h-5 w-5 text-primary" /> Security Protocol</div>
                    <Activity className="h-4 w-4 text-green-500 animate-pulse" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-10 p-8 space-y-8">
                   <div className="space-y-5">
                      <div className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 border-2 border-slate-100 shadow-inner group-hover:border-primary/20 transition-all shadow-inner">
                         <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Auth Integrity</span>
                         <Badge className="bg-green-100 text-green-700 border-none px-4 py-1.5 text-[9px] font-black uppercase rounded-lg">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 border-2 border-slate-100 shadow-inner group-hover:border-primary/20 transition-all shadow-inner">
                         <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Registry Sync</span>
                         <Badge className="bg-blue-100 text-blue-700 border-none px-4 py-1.5 text-[9px] font-black uppercase rounded-lg">Verified</Badge>
                      </div>
                   </div>
                   <div className="pt-6 border-t-2 border-dashed flex flex-col items-center gap-2">
                      <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Node Reconciled</p>
                      <p className="text-xs font-black text-primary flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-full"><Clock className="h-4 w-4" /> {lastSynced}</p>
                   </div>
                </CardContent>
             </Card>

             {isStudent && (
               <Card className="border-none shadow-xl bg-amber-50 border-l-8 border-l-amber-500 rounded-[2rem] overflow-hidden">
                 <CardContent className="p-8 space-y-4">
                   <div className="flex items-center gap-3 text-amber-700">
                     <AlertCircle className="h-6 w-6" />
                     <span className="text-xs font-black uppercase tracking-[0.2em]">Read-Only Registry</span>
                   </div>
                   <p className="text-xs text-slate-800 leading-relaxed font-bold italic">
                     "Direct identity modification is restricted for students. To update your name, email, or contact nodes, please raise a <Link href="/dashboard/services" className="text-primary underline">Profile Correction Request</Link> via Campus Services."
                   </p>
                 </CardContent>
               </Card>
             )}
          </div>

          <Card className="lg:col-span-8 border-none shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] bg-white rounded-[3rem] overflow-hidden relative">
            <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none transform rotate-12"><IdCard className="h-64 w-64" /></div>
            <CardHeader className="border-b-2 border-slate-50 p-10">
              <CardTitle className="text-4xl font-black font-headline text-slate-900 uppercase tracking-tighter">Parameter Hub</CardTitle>
              <CardDescription className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground/50">Institutional identity parameters recorded in central node.</CardDescription>
            </CardHeader>
            <form onSubmit={handleSaveChanges}>
              <CardContent className="p-10 space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-2">Identity: Full Name</Label>
                    <div className="relative group">
                      <UserIcon className={cn("absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground", isStudent && "opacity-50")} />
                      <Input 
                        className="pl-14 h-16 bg-slate-50 border-slate-100 rounded-[1.25rem] transition-all text-base font-black uppercase tracking-tight border-2 read-only:bg-slate-100/50 read-only:cursor-not-allowed" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        readOnly={isStudent}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-2">Identity: Official Email</Label>
                    <div className="relative group">
                      <Mail className={cn("absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground", isStudent && "opacity-50")} />
                      <Input 
                        className="pl-14 h-16 bg-slate-50 border-slate-100 rounded-[1.25rem] transition-all text-base font-bold border-2 read-only:bg-slate-100/50 read-only:cursor-not-allowed" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        readOnly={isStudent}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-2">Contact: Communication Node</Label>
                    <div className="relative group">
                      <Phone className={cn("absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground", isStudent && "opacity-50")} />
                      <Input 
                        className="pl-14 h-16 bg-slate-50 border-slate-100 rounded-[1.25rem] transition-all text-base font-black border-2 read-only:bg-slate-100/50 read-only:cursor-not-allowed" 
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        readOnly={isStudent}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-2">Geographical Segment</Label>
                    <div className="relative group">
                      <MapPin className={cn("absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground", isStudent && "opacity-50")} />
                      <Input 
                        className="pl-14 h-16 bg-slate-50 border-slate-100 rounded-[1.25rem] transition-all text-base font-bold border-2 read-only:bg-slate-100/50 read-only:cursor-not-allowed" 
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        readOnly={isStudent}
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
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">Sync-On-Commit {isStudent ? 'Disabled' : 'Enabled'}</span>
                  </div>
                </div>
                {!isStudent && (
                  <Button type="submit" disabled={isSaving} className="h-16 px-14 rounded-[1.5rem] font-black uppercase tracking-[0.3em] shadow-[0_20px_40px_-10px_rgba(34,119,204,0.4)] hover:scale-105 active:scale-95 transition-all duration-500 bg-primary border-none text-xs">
                    {isSaving ? <><Loader2 className="mr-4 h-6 w-6 animate-spin" /> Finalizing Node...</> : "Commit Identity"}
                  </Button>
                )}
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>

      {/* Camera Capture Dialog */}
      <Dialog open={isCameraOpen} onOpenChange={setIsCameraOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-[3rem] border-none shadow-2xl p-0 overflow-hidden">
          <DialogHeader className="p-8 bg-primary text-white">
            <DialogTitle className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
              <Video className="h-6 w-6" /> Identity Capture Node
            </DialogTitle>
            <DialogDescription className="text-white/70 font-bold text-xs uppercase">Align your face within the capture node segment.</DialogDescription>
          </DialogHeader>
          <div className="p-8 space-y-6 bg-white">
            <div className="relative aspect-square w-full bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-inner border-4 border-slate-100">
              <video 
                ref={videoRef} 
                autoPlay 
                muted 
                playsInline 
                className="w-full h-full object-cover grayscale brightness-110 contrast-125" 
              />
              <div className="absolute inset-0 border-[40px] border-black/40 pointer-events-none">
                <div className="w-full h-full border-2 border-primary/50 border-dashed rounded-full animate-pulse" />
              </div>
              <canvas ref={canvasRef} width="400" height="400" className="hidden" />
            </div>

            {hasCameraPermission === false && (
              <Alert variant="destructive" className="rounded-2xl border-2">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Hardware Access Denied</AlertTitle>
                <AlertDescription>
                  Enable camera access in your system preferences to reconcile your identity node.
                </AlertDescription>
              </Alert>
            )}

            <div className="flex gap-4">
              <Button variant="ghost" className="flex-1 h-14 rounded-2xl font-black uppercase tracking-widest" onClick={closeCamera}>Abort</Button>
              <Button className="flex-1 h-14 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/30" onClick={handleCapture} disabled={hasCameraPermission === false}>
                <Camera className="mr-2 h-5 w-5" /> Execute Capture
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
