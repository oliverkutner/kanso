import agentBarCode from '#lib/blocks/AgentCommandBarBlock.svelte?raw';
import analyticsChartCode from '#lib/blocks/AnalyticsChartBlock.svelte?raw';
import crudTableCode from '#lib/blocks/CrudTableBlock.svelte?raw';
import dashboardCode from '#lib/blocks/DashboardBlock.svelte?raw';

export interface BlockEntry {
	slug: 'dashboard' | 'analytics' | 'tables' | 'agents';
	name: string;
	category: string;
	countLabel: string;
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
		countLabel: '1 Block · Full Layout',
		description: 'An AI-operable dashboard with sidebar, LayerChart analytics, and CRUD table',
		command: 'kanso add card button badge tabs table dialog alert-dialog select input avatar',
		code: dashboardCode,
		tall: true
	},
	{
		slug: 'analytics',
		name: 'Analytics Card',
		category: 'Analytics',
		countLabel: '1 Block · LayerChart',
		description: 'Monochrome LayerChart analytics card with agent-controllable timeframe tabs',
		command: 'kanso add card badge tabs',
		code: analyticsChartCode,
		padded: true
	},
	{
		slug: 'tables',
		name: 'Workspaces CRUD',
		category: 'Tables',
		countLabel: '1 Block · data-agent-confirm',
		description: 'Filterable workspaces CRUD table with modal create and guarded deletion',
		command: 'kanso add card table input select dialog alert-dialog field badge button',
		code: crudTableCode,
		padded: true
	},
	{
		slug: 'agents',
		name: 'AI Action Bar',
		category: 'AI Agents',
		countLabel: '1 Block · createAgent()',
		description: 'Drop-in in-app AI action bar driving live page components via createAgent()',
		command: 'kanso add card badge button',
		code: agentBarCode,
		padded: true
	}
];

export function getBlockEntry(slug: string): BlockEntry | undefined {
	return BLOCK_CATALOG.find((item) => item.slug === slug);
}
