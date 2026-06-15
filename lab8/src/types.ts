// Task 1: Discriminated Union — поле `type` є discriminant
// TypeScript автоматично звужує тип після перевірки task.type

export type Status   = 'todo' | 'in-progress' | 'done';
export type Severity = 'low' | 'high' | 'critical';

interface BaseTask {
  id:     string;
  title:  string;
  status: Status;
}

export interface Bug extends BaseTask {
  type:     'bug';
  severity: Severity;
  // severity недоступна на Feature — TS кине помилку якщо звернутись до неї без перевірки type
}

export interface Feature extends BaseTask {
  type:            'feature';
  priority:        number;
  expectedRelease?: string;  // optional
}

export type Task = Bug | Feature;
