import { createLocalStorage, createPreference } from '@ui-sdk/core';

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
