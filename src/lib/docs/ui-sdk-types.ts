/* Shared by the build-time reader (ui-sdk-reference.server.ts) and the docs pages. */

export interface PartRef {
	/** How Kanso exposes it, e.g. `Select.Trigger`; null when Kanso does not re-export it. */
	kanso: string | null;
	/** The ui-sdk export, e.g. `SelectTrigger`. */
	uiSdk: string;
	/** Link to the part's props on ui-sdk.dev. */
	href: string;
}

export interface GuideRef {
	title: string;
	href: string;
}

export interface KeyboardRow {
	keys: string;
	does: string;
}

export interface AccessibilityRef {
	/** The section's opening paragraph, markdown links reduced to their text. */
	summary: string;
	/** The paragraph under "Keyboard", if any. */
	keyboardNote: string;
	keyboard: KeyboardRow[];
}

export interface UiSdkReference {
	entry: string;
	href: string;
	version: string;
	parts: PartRef[];
	guides: GuideRef[];
	/** ui-sdk's composition trees, renamed to the names Kanso exports (e.g. Toggle.Root). */
	composition: string[];
	accessibility: AccessibilityRef | null;
}

/** One styled part: its data-slot and the state attributes its CSS reacts to. */
export interface StylingHook {
	slot: string;
	states: string[];
}
