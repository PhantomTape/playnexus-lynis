export interface LynisResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  score: number;
  warnings: LynisWarning[];
  suggestions: LynisSuggestion[];
  tests: LynisTest[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface LynisWarning {
  id: string;
  test: string;
  message: string;
  severity: 'high' | 'medium' | 'low';
  solution?: string;
  timestamp: Date;
}

export interface LynisSuggestion {
  id: string;
  test: string;
  message: string;
  priority: 'high' | 'medium' | 'low';
  timestamp: Date;
}

export interface LynisTest {
  id: string;
  name: string;
  status: 'passed' | 'failed' | 'warning' | 'skipped';
  score: number;
  timestamp: Date;
}

export interface LynisOptions {
  target: string;
  profile?: string;
  quick?: boolean;
  quiet?: boolean;
  verbose?: boolean;
  noColors?: boolean;
  noLog?: boolean;
  reportFile?: string;
}

