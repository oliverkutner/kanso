import agentBarCode from '#lib/blocks/AgentCommandBarBlock.svelte?raw';
import analyticsChartCode from '#lib/blocks/AnalyticsChartBlock.svelte?raw';
import crudTableCode from '#lib/blocks/CrudTableBlock.svelte?raw';
import dashboardCode from '#lib/blocks/DashboardBlock.svelte?raw';

export interface BlockEntry {
	slug: 'dashboard' | 'analytics' | 'tables' | 'agents';
	name: string;
	category: string;
	description: string;
	command: string;
	code: string;
	padded?: boolean;
	tall?: boolean;
}

export const BLOCK_CATALOG: BlockEntry[] = [
	{
		slug: 'dashboard',
		name: 'AI Ops Dashboard',
		category: 'Dashboard',
		description: 'A full app layout: sidebar, chart and a workspaces table an agent can operate.',
		command: 'kanso add card button badge tabs table dialog alert-dialog select input avatar',
		code: dashboardCode,
		tall: true
	},
	{
		slug: 'analytics',
		name: 'Analytics Card',
		category: 'Analytics',
		description: 'A chart card whose timeframe tabs an agent can switch.',
		command: 'kanso add card badge tabs',
		code: analyticsChartCode,
		padded: true
	},
	{
		slug: 'tables',
		name: 'Workspaces CRUD',
		category: 'Tables',
		description: 'A filterable table with a create dialog and a delete that agents must confirm.',
		command: 'kanso add card table input select dialog alert-dialog field badge button',
		code: crudTableCode,
		padded: true
	},
	{
		slug: 'agents',
		name: 'AI Action Bar',
		category: 'AI Agents',
		description: 'A command bar that lets an in-page agent drive the components around it.',
		command: 'kanso add card badge button',
		code: agentBarCode,
		padded: true
	}
];

export function getBlockEntry(slug: string): BlockEntry | undefined {
	return BLOCK_CATALOG.find((item) => item.slug === slug);
}
