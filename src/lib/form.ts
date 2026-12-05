import type { FieldElementProps } from '@formisch/svelte';

/*
 * Bridges @ui-sdk/svelte value callbacks to Formisch, so typing and agent.act() go through
 * the same schema. Each helper takes the `field` a Formisch <Field> snippet receives, and only
 * accepts fields whose input type matches the control, so a mismatch is a type error here.
 */
export interface FormField<TInput> {
	readonly input: TInput;
	readonly errors: [string, ...string[]] | null;
	readonly onInput: (value: TInput) => void;
	readonly props: Pick<FieldElementProps, 'name' | 'onfocus' | 'onblur'>;
}

type Errors = Pick<FormField<unknown>, 'errors' | 'props'>;
type Focus = Pick<FieldElementProps, 'onfocus' | 'onblur'>;

function focusProps(field: Errors): Focus {
	return { onfocus: field.props.onfocus, onblur: field.props.onblur };
}

/* Spread on Field.Root: the submitted name, and `invalid` while the schema reports an error. */
export function fieldProps(field: Errors) {
	return {
		name: field.props.name,
		invalid: field.errors ? true : undefined
	};
}

/* Input, Textarea, PasswordInput, OtpInput. */
export function textControlProps<T extends string>(field: FormField<T | undefined>) {
	return {
		value: field.input ?? '',
		onValueChange: (next: string) => field.onInput(next as T),
		...focusProps(field)
	};
}

/* Select and Combobox. An emptied choice becomes '' so the schema's own message shows. */
export function selectControlProps<T extends string>(field: FormField<T | undefined>) {
	return {
		value: field.input ? field.input : null,
		onValueChange: (next: string | null) => field.onInput((next ?? '') as T)
	};
}

/* RadioGroup and SegmentedControl. */
export function radioGroupControlProps<T extends string>(field: FormField<T | undefined>) {
	return {
		value: field.input ? field.input : null,
		onValueChange: (next: string | null) => field.onInput((next ?? '') as T),
		...focusProps(field)
	};
}

/* Checkbox and Switch. An indeterminate checkbox counts as unchecked. */
export function checkedControlProps(field: FormField<boolean | undefined>) {
	return {
		checked: field.input ?? false,
		onCheckedChange: (next: boolean | 'indeterminate') => field.onInput(next === true),
		...focusProps(field)
	};
}

/* CheckboxGroup: a schema of `v.array(v.string())`. */
export function checkboxGroupControlProps<T extends string>(field: FormField<T[]>) {
	return {
		value: field.input ?? [],
		onValueChange: (next: string[]) => field.onInput(next as T[])
	};
}

/* NumberInput. An empty input becomes undefined, so `v.number('…')` reports it. */
export function numberControlProps(field: FormField<number | undefined>) {
	return {
		value: field.input ?? null,
		onValueChange: (next: number | null) => field.onInput(next ?? undefined),
		...focusProps(field)
	};
}

/* DateInput and TimeInput: ISO strings, '' once erased. */
export function dateControlProps(field: FormField<string | undefined>) {
	return {
		value: field.input ? field.input : null,
		onValueChange: (next: string | null) => field.onInput(next ?? ''),
		...focusProps(field)
	};
}
