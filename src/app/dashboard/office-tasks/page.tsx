
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ClipboardList, Clock, ArrowRight, CheckCircle2, AlertCircle, ChevronRight, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function OfficeTasksPage() {
  const { toast } = useToast();
  const [tasks, setTasks] = React.useState([
    { id: 'TSK-204', title: 'Verify Sarah\'s Address Proof', status: 'Assigned', priority: 'High', due: 'Today, 4 PM', type: 'Verification' },
    { id: 'TSK-205', title: 'Check Dues for TC Issuance (Mike)', status: 'In Progress', priority: 'Critical', due: 'Expired (1h ago)', type: 'Financial' },
    { id: 'TSK-206', title: 'Review Bonafide Remark (Bobby)', status: 'Assigned', priority: 'Medium', due: 'Tomorrow', type: 'Review' },
  ]);

  const handleUpdateStatus = (id: string, newStatus: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
    toast({ title: `Task ${newStatus}`, description: `Task ${id} status updated to ${newStatus}.` });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Task Inbox</h1>
          <p className="text-muted-foreground font-medium">Workflow-driven assignments and SLA tracking.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-none shadow-sm bg-destructive/5 border-l-4 border-l-destructive">
             <CardHeader className="pb-2">
                <CardTitle className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" /> Escalation Rule
                </CardTitle>
             </CardHeader>
             <CardContent className="text-[11px] font-medium leading-relaxed">
               Unfinished tasks beyond SLA are automatically escalated to the Registrar's office.
             </CardContent>
          </Card>
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-1">
              <p className="text-xl font-black">02</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground">Pending</p>
            </div>
            <div className="p-4 rounded-xl bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-1">
              <p className="text-xl font-black">01</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground">In Progress</p>
            </div>
            <div className="p-4 rounded-xl bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-1">
              <p className="text-xl font-black text-green-600">88%</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground">SLA Health</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {tasks.map((task) => (
            <Card key={task.id} className="border-none shadow-sm hover:shadow-md transition-all group">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="font-bold text-[10px] uppercase tracking-wider">{task.type}</Badge>
                      <span className="text-xs font-mono font-bold text-muted-foreground">#{task.id}</span>
                      <Badge className={cn(
                        "text-[9px] font-black uppercase border-none",
                        task.priority === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                      )}>
                        {task.priority} Priority
                      </Badge>
                    </div>
                    <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{task.title}</h3>
                    <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Due: {task.due}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><User className="h-3 w-3" /> Assigned to You</span>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center items-end gap-3 min-w-[150px]">
                    <Badge className={cn(
                      "px-4 py-1.5 border-none text-[10px] font-black uppercase tracking-widest",
                      task.status === 'Assigned' ? 'bg-blue-500 text-white' : 'bg-amber-500 text-white'
                    )}>
                      {task.status}
                    </Badge>
                    <div className="flex gap-2">
                      {task.status === 'Assigned' ? (
                        <Button size="sm" variant="outline" onClick={() => handleUpdateStatus(task.id, 'In Progress')}>
                          Start Task <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                      ) : (
                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleUpdateStatus(task.id, 'Completed')}>
                          <CheckCircle2 className="mr-2 h-4 w-4" /> Complete
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
