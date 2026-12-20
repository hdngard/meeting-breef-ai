export type Task = {
  description: string;
  assignee: string | null;
  deadline: string | null;
};

export type SummaryResult = {
  summary: string;
  tasks: Task[];
};
