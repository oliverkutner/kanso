import { loadExamples } from '#lib/docs/examples.js';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => loadExamples('forms');
