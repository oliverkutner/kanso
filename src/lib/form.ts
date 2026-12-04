import type { FieldStore, FormSchema, RequiredPath } from '@formisch/svelte';

export function fieldProps<TSchema extends FormSchema, TFieldPath extends RequiredPath>(
	field: FieldStore<TSchema, TFieldPath>
) {
	return {
		name: field.props.name,
		invalid: field.errors ? true : undefined
	};
}

/* Bridges @ui-sdk/svelte value callbacks to Formisch so both users and agent.act() validate. */
export function textControlProps<TSchema extends FormSchema, TFieldPath extends RequiredPath>(
	field: FieldStore<TSchema, TFieldPath>
) {
	return {
		value: typeof field.input === 'string' ? field.input : '',
		onValueChange: (next: string) => {
			field.onInput(next as never);
		},
		onfocus: field.props.onfocus,
		onblur: field.props.onblur
	};
}

export function selectControlProps<TSchema extends FormSchema, TFieldPath extends RequiredPath>(
	field: FieldStore<TSchema, TFieldPath>
) {
	return {
		value: typeof field.input === 'string' && field.input !== '' ? field.input : null,
		onValueChange: (next: string | null) => {
			field.onInput((next ?? '') as never);
		}
	};
}
