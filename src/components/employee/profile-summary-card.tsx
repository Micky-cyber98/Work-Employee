import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Employee } from '@/lib/data';
import { FilePenLine } from 'lucide-react';
import Link from 'next/link';

type ProfileSummaryCardProps = {
  employee: Employee;
};

export function ProfileSummaryCard({ employee }: ProfileSummaryCardProps) {
  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return names[0][0] + names[names.length - 1][0];
    }
    return name.substring(0, 2);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={employee.avatarUrl} alt={employee.name} />
          <AvatarFallback>{getInitials(employee.name)}</AvatarFallback>
        </Avatar>
        <div className="grid gap-1">
          <CardTitle className="text-2xl">{employee.name}</CardTitle>
          <CardDescription>{employee.email}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div>
          <h3 className="mb-2 text-sm font-medium text-muted-foreground">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {employee.skills.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-medium text-muted-foreground">Current Projects</h3>
          <ul className="list-inside list-disc space-y-1 text-sm">
            {employee.currentProjects.map((project) => (
              <li key={project}>{project}</li>
            ))}
          </ul>
        </div>
      </CardContent>
      <CardFooter>
        <Link href="/employee/profile" className="w-full">
          <Button variant="outline" className="w-full">
            <FilePenLine className="mr-2 h-4 w-4" />
            Edit Profile
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
