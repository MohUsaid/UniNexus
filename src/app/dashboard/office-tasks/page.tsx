
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ClipboardList, Clock, CheckCircle2, AlertCircle, ChevronRight, User, Loader2, RefreshCcw, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function OfficeTasksPage() {
  const { toast } = useToast();
  const [tasks, setTasks] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isAddOpen, setIsAddOpen] = React.useState(false);
  const [newTask, setNewTask] = React.useState({ title: '', priority: 'Medium', type: 'Administrative' });

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/tasks?t=' + Date.now());
      const data = await response.json();
      setTasks(Array.isArray(data) ? data : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch tasks." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchTasks();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const task = tasks.find(t => t.id === id);
      await fetch('/api/data/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...task, status: newStatus })
      });
      toast({ title: "Task Updated", description: `Task is now ${newStatus}.` });
      fetchTasks();
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Update failed." });
    }
  };

  const handleCreateTask = async () => {
    try {
      const taskObj = {
        id: 'TSK-' + Math.floor(Math.random() * 1000),
        ...newTask,
        status: 'Assigned',
        due: 'Today'
      };
      await fetch('/api/data/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskObj)
      });
      toast({ title: "Task Created", description: "Assignment persists to DB." });
      setIsAddOpen(false);
      fetchTasks();
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Creation failed." });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Task Management</h1>
            <p className="text-muted-foreground">Workflow assignments and SLA tracking.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={fetchTasks} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger asChild>
                <Button><Plus className="mr-2 h-4 w-4" /> New Task</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Assignment</DialogTitle>
                  <DialogDescription>Add a new administrative task to the shared institutional list.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Task Title</Label>
                    <Input value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} />
                  </div>
                  <Button className="w-full" onClick={handleCreateTask}>Save Task</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="space-y-4">
          {loading ? (
            <div className="h-32 flex items-center justify-center"><Loader2 className="animate-spin" /></div>
          ) : tasks.map((task) => (
            <Card key={task.id} className="border-none shadow-sm hover:shadow-md transition-all group">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="font-bold text-[10px] uppercase">{task.type}</Badge>
                      <span className="text-xs font-mono font-bold text-muted-foreground">#{task.id}</span>
                      <Badge className={cn(
                        "text-[9px] font-black uppercase border-none",
                        task.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                      )}>
                        {task.priority} Priority
                      </Badge>
                    </div>
                    <h3 className="text-lg font-bold">{task.title}</h3>
                  </div>
                  <div className="flex flex-col justify-center items-end gap-3 min-w-[150px]">
                    <Badge className="px-4 py-1.5 border-none text-[10px] font-black uppercase tracking-widest">
                      {task.status}
                    </Badge>
                    <div className="flex gap-2">
                      {task.status === 'Assigned' ? (
                        <Button size="sm" variant="outline" onClick={() => handleUpdateStatus(task.id, 'In Progress')}>
                          Start <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                      ) : task.status === 'In Progress' ? (
                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleUpdateStatus(task.id, 'Completed')}>
                          <CheckCircle2 className="mr-2 h-4 w-4" /> Complete
                        </Button>
                      ) : (
                        <Badge variant="outline" className="text-green-600 bg-green-50 border-none">DONE</Badge>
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
