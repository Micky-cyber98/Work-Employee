import { ProfileSummaryCard } from '@/components/employee/profile-summary-card';
import { TaskSuggestions } from '@/components/employee/task-suggestions';
import { employees } from '@/lib/data';

export default function EmployeeDashboardPage() {
  const employee = employees[0]; // Mock logged-in user

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {employee.name.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">Here's your personal dashboard.</p>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
        <div className="flex flex-col gap-8">
          <ProfileSummaryCard employee={employee} />
        </div>
        <div className="flex flex-col gap-8">
          <TaskSuggestions
            employeeSkills={employee.skills}
            currentProjects={employee.currentProjects}
          />
        </div>
      </div>
    </div>
  );
}
