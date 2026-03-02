
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Scale, Plus, Play, History, ShieldCheck, AlertCircle, Save, ChevronRight, Info } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export default function PolicyDesignerPage() {
  const { toast } = useToast();
  const [policies, setPolicies] = React.useState([
    { id: 'POL-01', name: 'Hostel Certificate Restriction', status: 'Active', logic: 'IF Tuition_Dues > 5000 THEN Block_Request', impact: 'Medium' },
    { id: 'POL-02', name: 'Automatic SLA Escalation', status: 'Active', logic: 'IF Request_Age > 48h THEN Escalate_To_Registrar', impact: 'High' },
    { id: 'POL-03', name: 'Late Fee Waiver AI', status: 'Draft', logic: 'IF Attendance > 90% AND GPA > 3.5 THEN Allow_Waiver_Request', impact: 'Low' },
  ]);

  const handleSimulate = (name: string) => {
    toast({
      title: "Simulation Started",
      description: `Testing ${name} against historical data. Results in 10s.`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary flex items-center gap-3">
              <Scale className="h-8 w-8" /> Policy Engine
            </h1>
            <p className="text-muted-foreground font-medium">Define "Rule-as-Code" to automate institutional logic and remove human bias.</p>
          </div>
          <Button size="lg" className="shadow-lg shadow-primary/20 font-bold uppercase tracking-widest">
            <Plus className="mr-2 h-5 w-5" /> New Policy
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-none shadow-sm bg-primary/5 border-l-4 border-primary">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> Rule Enforcement
              </CardTitle>
            </CardHeader>
            <CardContent className="text-[11px] font-medium leading-relaxed">
              Rules are immutable once activated. Modification requires a version-controlled audit log.
            </CardContent>
          </Card>
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-1">
              <p className="text-xl font-black">12</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground">Active Rules</p>
            </div>
            <div className="p-4 rounded-xl bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-1">
              <p className="text-xl font-black text-green-600">0%</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground">Override Rate</p>
            </div>
            <div className="p-4 rounded-xl bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-1">
              <p className="text-xl font-black text-blue-600">v2.4</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground">Engine Version</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
             <h2 className="text-lg font-bold flex items-center gap-2">
               <History className="h-5 w-5 text-primary" /> Active Rule-set
             </h2>
             <div className="space-y-4">
               {policies.map((pol) => (
                 <Card key={pol.id} className="border-none shadow-sm group hover:shadow-md transition-shadow">
                   <CardContent className="p-6">
                     <div className="flex flex-col md:flex-row justify-between gap-6">
                       <div className="space-y-3 flex-1">
                         <div className="flex items-center gap-3">
                           <Badge variant={pol.status === 'Active' ? 'default' : 'secondary'} className="font-bold text-[10px] uppercase tracking-wider">{pol.status}</Badge>
                           <span className="text-xs font-mono font-bold text-muted-foreground">#{pol.id}</span>
                           <Badge variant="outline" className={cn(
                             "text-[9px] font-black uppercase border-none",
                             pol.impact === 'High' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'
                           )}>
                             {pol.impact} System Impact
                           </Badge>
                         </div>
                         <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{pol.name}</h3>
                         <div className="p-3 bg-slate-900 rounded-lg text-green-400 font-mono text-[11px] border-l-4 border-green-500">
                           {pol.logic}
                         </div>
                       </div>
                       <div className="flex flex-col justify-center gap-2 min-w-[150px]">
                         <Button variant="outline" size="sm" className="w-full font-bold uppercase text-[10px]" onClick={() => handleSimulate(pol.name)}>
                           <Play className="mr-2 h-3 w-3" /> Simulate
                         </Button>
                         <Button variant="ghost" size="sm" className="w-full font-bold uppercase text-[10px]">
                           View Audit Trail <ChevronRight className="ml-2 h-3 w-3" />
                         </Button>
                       </div>
                     </div>
                   </CardContent>
                 </Card>
               ))}
             </div>
          </div>

          <div className="space-y-6">
            <Card className="border-none shadow-sm bg-slate-50 border-t-4 border-t-primary">
              <CardHeader>
                <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                  <Info className="h-4 w-4 text-primary" /> How it Works
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[11px] leading-relaxed space-y-4">
                <p>The Policy Engine evaluates rules synchronously during student requests.</p>
                <ul className="space-y-2 list-disc pl-4">
                  <li><strong>IF:</strong> Triggers (SLA breach, Financial standing,Conduct)</li>
                  <li><strong>THEN:</strong> Actions (Escalate, Block, Auto-Approve)</li>
                </ul>
                <div className="p-3 bg-white border rounded-lg text-[10px] italic">
                   "Policies remove administrative ambiguity and ensure equal treatment for all students."
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-sm font-black uppercase tracking-widest text-destructive flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" /> Global Conflict Alert
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[11px] font-medium">
                AI Detection: <strong>POL-01</strong> might conflict with <strong>POL-03</strong> for certain student profiles. Simulation recommended.
              </CardContent>
              <CardFooter>
                <Button variant="destructive" size="sm" className="w-full font-bold uppercase text-[10px]">Resolve Conflict</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
