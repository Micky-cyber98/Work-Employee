'use client';

import { suggestRelevantTasks } from '@/ai/flows/suggest-relevant-tasks';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, Lightbulb } from 'lucide-react';
import { useState } from 'react';

type TaskSuggestionsProps = {
  employeeSkills: string[];
  currentProjects: string[];
};

export function TaskSuggestions({ employeeSkills, currentProjects }: TaskSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSuggestTasks = async () => {
    setLoading(true);
    setSuggestions([]);
    try {
      const result = await suggestRelevantTasks({
        employeeSkills,
        currentProjects,
      });
      setSuggestions(result.suggestedTasks);
    } catch (error) {
      console.error('Failed to get task suggestions:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not fetch task suggestions. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-accent" />
          <span>AI Task Suggestions</span>
        </CardTitle>
        <CardDescription>
          Get AI-powered task recommendations based on your skills and current projects to boost your
          productivity.
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-[150px]">
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-5 w-4/5 rounded-md" />
            <Skeleton className="h-5 w-3/5 rounded-md" />
            <Skeleton className="h-5 w-4/5 rounded-md" />
          </div>
        ) : suggestions.length > 0 ? (
          <ul className="space-y-3">
            {suggestions.map((task, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-green-500" />
                <span className="text-sm">{task}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex h-full min-h-[100px] flex-col items-center justify-center text-center">
            <p className="text-sm text-muted-foreground">Click the button below to generate tasks.</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleSuggestTasks} disabled={loading} className="w-full bg-accent hover:bg-accent/90">
          ✨ {loading ? 'Thinking...' : 'Suggest Tasks'}
        </Button>
      </CardFooter>
    </Card>
  );
}
