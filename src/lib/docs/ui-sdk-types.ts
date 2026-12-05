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

export interface UiSdkReference {
	entry: string;
	href: string;
	version: string;
	parts: PartRef[];
	guides: GuideRef[];
}
