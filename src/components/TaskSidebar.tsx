
import { CheckSquare, Clock, Play, Square, Filter, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TaskStatus, TaskPriority } from '@/types/task';

interface TaskSidebarProps {
  filterStatus: TaskStatus | 'all';
  setFilterStatus: (status: TaskStatus | 'all') => void;
  filterPriority: TaskPriority | 'all';
  setFilterPriority: (priority: TaskPriority | 'all') => void;
  taskCounts: {
    all: number;
    todo: number;
    'in-progress': number;
    completed: number;
  };
}

const TaskSidebar = ({
  filterStatus,
  setFilterStatus,
  filterPriority,
  setFilterPriority,
  taskCounts,
}: TaskSidebarProps) => {
  const statusFilters = [
    { key: 'all' as const, label: 'All Tasks', icon: Square, count: taskCounts.all },
    { key: 'todo' as const, label: 'To Do', icon: Square, count: taskCounts.todo },
    { key: 'in-progress' as const, label: 'In Progress', icon: Play, count: taskCounts['in-progress'] },
    { key: 'completed' as const, label: 'Completed', icon: CheckSquare, count: taskCounts.completed },
  ];

  const priorityFilters = [
    { key: 'all' as const, label: 'All Priorities', color: 'text-gray-600' },
    { key: 'high' as const, label: 'High Priority', color: 'text-red-600' },
    { key: 'medium' as const, label: 'Medium Priority', color: 'text-yellow-600' },
    { key: 'low' as const, label: 'Low Priority', color: 'text-green-600' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-6">
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters
          </h2>
          
          <Card className="p-4">
            <h3 className="font-medium text-gray-700 mb-3">Status</h3>
            <div className="space-y-1">
              {statusFilters.map((filter) => {
                const Icon = filter.icon;
                return (
                  <Button
                    key={filter.key}
                    variant={filterStatus === filter.key ? 'default' : 'ghost'}
                    className="w-full justify-start text-sm"
                    onClick={() => setFilterStatus(filter.key)}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    <span className="flex-1 text-left">{filter.label}</span>
                    <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                      {filter.count}
                    </span>
                  </Button>
                );
              })}
            </div>
          </Card>

          <Card className="p-4 mt-4">
            <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
              <Star className="w-4 h-4" />
              Priority
            </h3>
            <div className="space-y-1">
              {priorityFilters.map((filter) => (
                <Button
                  key={filter.key}
                  variant={filterPriority === filter.key ? 'default' : 'ghost'}
                  className={`w-full justify-start text-sm ${filter.color}`}
                  onClick={() => setFilterPriority(filter.key)}
                >
                  {filter.label}
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </aside>
  );
};

export default TaskSidebar;
