"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Workflow, Plus, GitBranch, ArrowRight, Save, RotateCcw, Play, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function WorkflowDesignerPage() {
  const { toast } = useToast();
  const [activeWorkflow, setActiveWorkflow] = React.useState('Bonafide Issuance');

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary flex items-center gap-3">
              <Workflow className="h-8 w-8" /> Workflow Designer
            </h1>
            <p className="text-muted-foreground font-medium">No-code environment for mapping service request lifecycles.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="lg" className="font-bold">
              <RotateCcw className="mr-2 h-4 w-4" /> Rollback (v1.8)
            </Button>
            <Button size="lg" className="shadow-lg shadow-primary/20 font-bold uppercase tracking-widest">
              <Save className="mr-2 h-5 w-5" /> Deploy Workflow
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Workflow Selector */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase text-muted-foreground tracking-widest px-1">Service Pipelines</h3>
            <div className="space-y-2">
              {['Bonafide Issuance', 'TC Workflow', 'Grievance Routing', 'Fee Refund Flow'].map((flow) => (
                <button
                  key={flow}
                  onClick={() => setActiveWorkflow(flow)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between group",
                    activeWorkflow === flow ? "bg-primary text-white border-primary shadow-lg" : "bg-white hover:bg-slate-50"
                  )}
                >
                  <span className="text-xs font-bold">{flow}</span>
                  <ChevronRight className={cn("h-4 w-4", activeWorkflow === flow ? "opacity-100" : "opacity-0 group-hover:opacity-100")} />
                </button>
              ))}
              <Button variant="outline" className="w-full h-12 border-dashed font-bold uppercase text-[10px]">
                <Plus className="mr-2 h-3 w-3" /> New Pipeline
              </Button>
            </div>
          </div>

          {/* Designer Canvas Area */}
          <Card className="lg:col-span-3 border-none shadow-2xl bg-slate-50 relative overflow-hidden min-h-[600px] flex items-center justify-center">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #2277CC 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            
            <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-lg p-8">
              {/* Start Node */}
              <div className="w-48 p-4 bg-white border-2 border-primary rounded-2xl shadow-sm text-center relative group">
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[8px] font-black">START</Badge>
                <p className="text-xs font-bold">Student Submits</p>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 h-8 w-0.5 bg-primary" />
              </div>

              {/* Step 1: Office Admin */}
              <div className="w-64 p-5 bg-white border-2 border-slate-200 rounded-2xl shadow-md space-y-3 relative group hover:border-primary transition-colors">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary" className="text-[8px] font-black">OFFICE ADMIN</Badge>
                  <GitBranch className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="text-xs font-bold uppercase tracking-tight">Eligibility Verification</p>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium">
                  <ShieldAlert className="h-3 w-3 text-amber-500" /> Auto-check: Dues & Conduct
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 h-8 w-0.5 bg-slate-200 group-hover:bg-primary transition-colors" />
              </div>

              {/* Conditional Branch */}
              <div className="flex items-center gap-12 relative">
                <div className="h-0.5 w-12 bg-slate-200 absolute -left-12 top-1/2" />
                <div className="h-0.5 w-12 bg-slate-200 absolute -right-12 top-1/2" />
                
                <div className="p-4 bg-amber-50 border-2 border-amber-200 rounded-xl shadow-sm rotate-45 flex items-center justify-center w-24 h-24">
                  <p className="text-[10px] font-black uppercase text-amber-800 -rotate-45 text-center">Approved?</p>
                </div>
              </div>

              {/* End Node: Approved */}
              <div className="w-64 p-5 bg-white border-2 border-green-200 rounded-2xl shadow-md space-y-2 relative group flex items-center gap-4">
                 <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                   <CheckCircle2 className="h-5 w-5" />
                 </div>
                 <div>
                    <p className="text-[8px] font-black text-green-600 uppercase tracking-widest">SUCCESS</p>
                    <p className="text-xs font-bold">Auto-sign & PDF Generation</p>
                 </div>
              </div>

              {/* Overlay Tools */}
              <div className="absolute top-4 right-4 flex gap-2">
                <Button variant="secondary" size="sm" className="font-bold text-[10px]"><Play className="mr-2 h-3 w-3" /> Test Logic</Button>
                <Button variant="secondary" size="sm" className="font-bold text-[10px]"><GitBranch className="mr-2 h-3 w-3" /> Add Branch</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.1584 3.1356C5.96314 3.33086 5.96314 3.64744 6.1584 3.8427L9.81571 7.5L6.1584 11.1573C5.96314 11.3526 5.96314 11.6691 6.1584 11.8644C6.35366 12.0597 6.67024 12.0597 6.8655 11.8644L10.8764 7.85355C11.0716 7.65829 11.0716 7.34171 10.8764 7.14645L6.8655 3.1356C6.67024 2.94034 6.35366 2.94034 6.1584 3.1356Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
);
