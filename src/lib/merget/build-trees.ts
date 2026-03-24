import type { Goal, GoalNode, MergetItem, Prompt, PromptNode } from '$lib/types/merget';

export function partitionData(items: MergetItem[]): { goals: Goal[]; prompts: Prompt[] } {
	const goals: Goal[] = [];
	const prompts: Prompt[] = [];
	for (const it of items) {
		if (it.type === 'goal') goals.push(it);
		else prompts.push(it);
	}
	return { goals, prompts };
}

export function countPromptsPerGoal(prompts: Prompt[]): Map<string, number> {
	const m = new Map<string, number>();
	for (const p of prompts) {
		m.set(p.goal, (m.get(p.goal) ?? 0) + 1);
	}
	return m;
}

function sortGoals(a: Goal, b: Goal): number {
	const t = b.updated_at.localeCompare(a.updated_at);
	if (t !== 0) return t;
	return a.id.localeCompare(b.id);
}

export function buildGoalTree(goals: Goal[]): GoalNode[] {
	const children = new Map<string | null, Goal[]>();
	for (const g of goals) {
		const p = g.parent;
		if (!children.has(p)) children.set(p, []);
		children.get(p)!.push(g);
	}
	for (const list of children.values()) {
		list.sort(sortGoals);
	}
	const roots = children.get(null) ?? [];

	function attach(goal: Goal): GoalNode {
		const subs = children.get(goal.id) ?? [];
		return { ...goal, children: subs.map(attach) };
	}

	return roots.map(attach);
}

/** Deepest goal depth in the forest (root depth is 0). */
export function maxGoalTreeDepth(nodes: GoalNode[]): number {
	let max = 0;
	function walk(n: GoalNode, d: number) {
		max = Math.max(max, d);
		for (const c of n.children) walk(c, d + 1);
	}
	for (const n of nodes) walk(n, 0);
	return max;
}

/** Deepest prompt depth under a goal (root depth is 0). */
export function maxPromptTreeDepth(nodes: PromptNode[]): number {
	let max = 0;
	function walk(n: PromptNode, d: number) {
		max = Math.max(max, d);
		for (const c of n.children) walk(c, d + 1);
	}
	for (const n of nodes) walk(n, 0);
	return max;
}

function sortPrompts(a: Prompt, b: Prompt): number {
	const t = b.created_at.localeCompare(a.created_at);
	if (t !== 0) return t;
	return a.id.localeCompare(b.id);
}

export function buildPromptTreeForGoal(prompts: Prompt[], goalId: string): PromptNode[] {
	const inGoal = prompts.filter((p) => p.goal === goalId);
	const children = new Map<string | null, Prompt[]>();
	for (const p of inGoal) {
		const key = p.parent;
		if (!children.has(key)) children.set(key, []);
		children.get(key)!.push(p);
	}
	for (const list of children.values()) {
		list.sort(sortPrompts);
	}
	const roots = children.get(null) ?? [];

	function attach(p: Prompt): PromptNode {
		const subs = children.get(p.id) ?? [];
		return { ...p, children: subs.map(attach) };
	}

	return roots.map(attach);
}
