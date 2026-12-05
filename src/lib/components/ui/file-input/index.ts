import './file-input.css';

export {
	FileInput as Root,
	FileInputDropzone as Dropzone,
	FileInputItem as Item,
	FileInputItemRemove as ItemRemove,
	FileInputList as List,
	FileInputTrigger as Trigger,
	createFileInputController as createController,
	formatFileSize,
	relativePath
} from '@ui-sdk/svelte/file-input';
export type {
	FileInputApi,
	FileInputChange,
	FileInputChangeOptions,
	FileInputController,
	FileInputDropzoneProps,
	FileInputDropzoneState,
	FileInputDropzoneTarget,
	FileInputItemProps,
	FileInputItemRemoveState,
	FileInputItemState,
	FileInputOptions,
	FileInputPasteTarget,
	FileInputPrimitive,
	FileInputState,
	FileInputTriggerProps,
	FileInputValueChangeDetails,
	FileInputValueChangeReason,
	FileLike,
	FileRejection,
	FileRejectionReason,
	FileRules
} from '@ui-sdk/svelte/file-input';
