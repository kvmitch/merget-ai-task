export type Agent = 'claude' | 'gpt' | 'gemini';

export interface Goal {
	id: string;
	type: 'goal';
	title: string;
	agent: Agent;
	parent: string | null;
	updated_at: string;
}

export interface Prompt {
	id: string;
	type: 'prompt';
	goal: string;
	title: string;
	agent: Agent;
	parent: string | null;
	created_at: string;
}

export type MergetItem = Goal | Prompt;

export type GoalNode = Goal & { children: GoalNode[] };

export type PromptNode = Prompt & { children: PromptNode[] };
