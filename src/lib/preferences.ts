import { createLocalStorage, createPreference } from '@ui-sdk/core';
export { Preferences, usePreference } from '@ui-sdk/svelte/preferences';

export type ThemeMode = 'system' | 'light' | 'dark';
export type RadiusMode = 'none' | 'sm' | 'md';

export const themePreference = createPreference({
	values: ['system', 'light', 'dark'] as const,
	defaultValue: 'system',
	attribute: 'data-theme',
	global: true,
	storage: createLocalStorage('kanso-theme')
});

export const radiusPreference = createPreference({
	values: ['none', 'sm', 'md'] as const,
	defaultValue: 'none',
	attribute: 'data-radius',
	global: true,
	storage: createLocalStorage('kanso-radius')
});

/* Display labels for the radius preference, in the order the toggle cycles through them. */
export const RADIUS_MODES: readonly { value: RadiusMode; label: string }[] = [
	{ value: 'none', label: '0px' },
	{ value: 'sm', label: '4px' },
	{ value: 'md', label: '8px' }
];
