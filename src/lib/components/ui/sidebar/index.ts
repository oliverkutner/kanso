import './sidebar.css';

/*
 * Kanso-owned parts: @ui-sdk/svelte has no sidebar. Phones get the existing Drawer;
 * collapsible groups compose the existing Collapsible inside Sidebar.GroupLabel.
 */
export { default as Provider } from './sidebar-provider.svelte';
export { default as Root } from './sidebar.svelte';
export { default as Header } from './sidebar-header.svelte';
export { default as Content } from './sidebar-content.svelte';
export { default as Footer } from './sidebar-footer.svelte';
export { default as Group } from './sidebar-group.svelte';
export { default as GroupLabel } from './sidebar-group-label.svelte';
export { default as Menu } from './sidebar-menu.svelte';
export { default as MenuItem } from './sidebar-menu-item.svelte';
export { default as MenuButton } from './sidebar-menu-button.svelte';
export { default as Trigger } from './sidebar-trigger.svelte';
export { default as Inset } from './sidebar-inset.svelte';
export { SidebarState, useSidebar, SIDEBAR_MOBILE_QUERY } from './context.svelte.js';
export type { SidebarSide, SidebarCollapsible } from './sidebar.svelte';
