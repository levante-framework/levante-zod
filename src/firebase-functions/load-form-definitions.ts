import * as z from 'zod';
import { NonEmptyStringSchema } from '../shared/non-empty-string';
import {
  FunctionsErrorSchema,
  InvalidArgumentErrorSchema,
  PermissionDeniedErrorSchema,
  UnauthenticatedErrorSchema,
} from './error';

/** Parameters schema for `loadFormDefinitions` Firebase Function. */
export const LoadFormDefinitionsParamsSchema = z.object({
  orgType: z.enum(['site', 'school']),
  orgId: NonEmptyStringSchema,
});

/** Inferred type of {@link LoadFormDefinitionsParamsSchema}. */
export type LoadFormDefinitionsParams = z.infer<
  typeof LoadFormDefinitionsParamsSchema
>;

/** A section heading within an information form definition. */
export type FormSectionInfo = {
  sectionId: string;
  title: string;
  description: string;
};

/** A single field within an information form definition. */
export type InformationFormField = {
  itemId: string;
  variableName: string;
  kind:
    | 'text'
    | 'number'
    | 'single-select'
    | 'multi-select'
    | 'language-selection';
  required: boolean;
  sectionId: string;
  questionText: string;
  options?: { value: string; label: string }[];
  displayLogic?: { field: string; includes: string };
  infoExample?: string;
  notes?: string;
};

/** One saved org-information response for a form version. */
export type SavedFormResponse = {
  formVersion: string;
  status: 'draft' | 'complete';
  responses: Record<string, unknown>;
  /**
   * Page left open, matching the dashboard form's current page.
   * Absent on responses saved before this field existed.
   */
  pageIndex?: number;
};

/** Result type for `loadFormDefinitions` Firebase Function. */
export type LoadFormDefinitionsResult = {
  formId: string;
  versionId: string;
  versionNumber: number;
  formDescription: string;
  // optional for surveys - fields documented in airtable
  fieldsDescription?: Record<string, string>;
  generalPrompt: string;
  sectionInfo: FormSectionInfo[];
  fullFields: InformationFormField[];
  orgType: 'site' | 'school';
  orgId: string;
  /**
   * Saved answers for the current form version. Contains at most one entry
   * (`formVersion` always matches the loaded version); empty when none exist.
   */
  savedResponses: SavedFormResponse[];
};

/** Error schema for `loadFormDefinitions` Firebase Function. */
export const LoadFormDefinitionsErrorSchema = z.discriminatedUnion('code', [
  FunctionsErrorSchema.extend({
    code: z.literal('functions/failed-precondition'),
    details: z.object({
      code: z.literal('unregistered'),
      id: z.string(),
    }),
  }),
  InvalidArgumentErrorSchema,
  FunctionsErrorSchema.extend({
    code: z.literal('functions/internal'),
    details: z.object({
      code: z.literal('org-incomplete'),
      type: z.string(),
      id: z.string(),
    }),
  }),
  FunctionsErrorSchema.extend({
    code: z.literal('functions/not-found'),
    details: z.discriminatedUnion('code', [
      z.object({
        code: z.literal('form-definition'),
        id: z.string(),
      }),
      z.object({
        code: z.literal('org'),
        type: z.string(),
        id: z.string(),
      }),
    ]),
  }),
  PermissionDeniedErrorSchema,
  UnauthenticatedErrorSchema,
]);

/** Inferred type of {@link LoadFormDefinitionsErrorSchema}. */
export type LoadFormDefinitionsError = z.infer<
  typeof LoadFormDefinitionsErrorSchema
>;
