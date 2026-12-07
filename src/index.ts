import * as z from 'zod';

/**
 * Type alias for Firestore Timestamp.
 *
 * @deprecated
 *
 * @CC: "To check whether this is compatible with firestore - they encode
 * this using seconds and nanoseconds and it usually has to be converted"
 */
const TimestampSchema = z.iso.datetime();

/**
 * Generic structure for organization references used in multiple places.
 *
 * @deprecated
 */
const OrgRefMapSchema = z.object({
  classes: z.array(z.string()),
  districts: z.array(z.string()),
  // @CC: "I don't think we actually ever use families? This is ROAR legacy
  // - to confirm with team
  families: z.array(z.string()),
  groups: z.array(z.string()),
  schools: z.array(z.string()),
});

/**
 * Structure for organizational associations within Users.
 *
 * @deprecated
 */
const OrgAssociationMapSchema = z.object({
  all: z.array(z.string()),
  current: z.array(z.string()),
  dates: z.record(z.string(), TimestampSchema),
});

/**
 * Structure for user legal document acceptance within Users.
 *
 * @deprecated
 */
const UserLegalSchema = z.object({
  assent: z.record(z.string(), TimestampSchema),
  tos: z.record(z.string(), TimestampSchema),
});

/**
 * Structure for Admin-specific data within Users.
 *
 * @deprecated
 */
const AdminDataSchema = z.object({
  administrationsCreated: z.array(z.string()),
});

/**
 * Loose legacy shape for assessment condition rules within Administrations.
 *
 * @deprecated Kept only for {@link AssessmentSchema}. The dashboard payload is
 * modeled strictly by {@link AssignmentConditionRuleSchema}; prefer that. Remove
 * once `AssessmentSchema` is refactored to the new schema.
 */
const AssessmentConditionRuleSchema = z.object({
  field: z.string(),
  op: z.string(),
  value: z.union([z.string(), z.number(), z.boolean(), z.null()]),
});

/**
 * Loose legacy shape for assessment conditions within Administrations.
 *
 * @deprecated Kept only for {@link AssessmentSchema}. The dashboard payload is
 * modeled strictly by {@link AssignmentConditionsSchema}; prefer that. Remove
 * once `AssessmentSchema` is refactored to the new schema.
 */
const AssessmentConditionsSchema = z.object({
  assigned: z.record(z.string(), z.unknown()),
  conditions: z.array(AssessmentConditionRuleSchema),
});

/**
 * Structure for individual Assessments within Administrations.
 *
 * @deprecated
 */
const AssessmentSchema = z.object({
  conditions: AssessmentConditionsSchema,
  params: z.record(z.string(), z.unknown()),
  taskName: z.string(),
  taskId: z.string(),
  variantId: z.string(),
  variantName: z.string(),
});

/**
 * Structure for Legal information within Administrations and AssignedOrgs.
 *
 * @deprecated
 */
const LegalInfoSchema = z.object({
  amount: z.string(),
  assent: z.union([z.string(), z.null()]),
  consent: z.union([z.string(), z.null()]),
  expectedTime: z.string(),
});

/**
 * Interface for documents in the `administrations` collection.
 *
 * @deprecated
 */
const AdministrationSchema = z.object({
  assessments: z.array(AssessmentSchema),
  classes: z.array(z.string()),
  createdBy: z.string(),
  dateClosed: TimestampSchema,
  dateCreated: TimestampSchema,
  dateOpened: TimestampSchema,
  districts: z.array(z.string()),
  // @CC: "Flagging for families discussion"
  families: z.array(z.string()),
  groups: z.array(z.string()),
  legal: LegalInfoSchema,
  minimalOrgs: OrgRefMapSchema,
  name: z.string(),
  publicName: z.string(),
  readOrgs: OrgRefMapSchema,
  schools: z.array(z.string()),
  sequential: z.boolean(),
  tags: z.array(z.string()).optional(),
  testData: z.boolean(),
});

/**
 * Interface for documents in the `assignedOrgs` subcollection of `administrations`.
 *
 * @deprecated
 */
const AssignedOrgSchema = z.object({
  administrationId: z.string(),
  createdBy: z.string(),
  dateClosed: TimestampSchema,
  dateCreated: TimestampSchema,
  dateOpened: TimestampSchema,
  legal: LegalInfoSchema,
  name: z.string(),
  orgId: z.string(),
  // @CC: "Flagging for families discussion"
  orgType: z.enum(['classes', 'districts', 'families', 'groups', 'schools']),
  publicName: z.string(),
  testData: z.boolean(),
  timestamp: TimestampSchema,
});

/**
 * Interface for the assignments subcollection of `users`.
 *
 * @deprecated
 */
const AssignmentAssessmentSchema = z.object({
  progress: z.object({
    survey: z.string(),
    publicName: z.string(),
    readOrgs: OrgRefMapSchema,
    sequential: z.boolean(),
    started: z.boolean(),
    testData: z.boolean(),
    userData: z.object({
      assessmentPid: z.union([z.string(), z.null()]),
      email: z.string(),
      name: z.union([z.string(), z.null()]),
      username: z.string(),
    }),
  }),
  assessments: z.array(
    z
      .object({
        optional: z.boolean(),
        taskId: z.string(),
        variantId: z.string(),
        variantName: z.string(),
      })
      .and(z.record(z.string(), z.unknown())),
  ),
  optional: z.boolean(),
  params: z.object({
    taskId: z.string(),
    variantId: z.string(),
    variantName: z.string(),
  }),
  assigningOrgs: z.object({
    classes: z.array(z.string()),
    districts: z.array(z.string()),
    families: z.array(z.string()),
    groups: z.array(z.string()),
    schools: z.array(z.string()),
  }),
  completed: z.boolean(),
  createdBy: z.string(),
  dateAssigned: z.string(),
  dateClosed: z.string(),
  dateCreated: z.string(),
  dateOpened: z.string(),
  demoData: z.boolean(),
  id: z.string(),
  name: z.string(),
});

/**
 * Interface for documents in the `classes` collection.
 *
 * @deprecated
 */
const ClassSchema = z.object({
  archived: z.boolean(),
  createdAt: TimestampSchema,
  updatedAt: TimestampSchema,
  createdBy: z.string(),
  districtId: z.string(),
  id: z.string(),
  name: z.string(),
  normalizedName: z.string(),
  schoolId: z.string(),
  tags: z.array(z.string()).optional(),
  type: z.string(),
});

/**
 * Interface for creating documents in the `classes` collection.
 *
 * @deprecated
 */
const CreateClassSchema = ClassSchema.pick({
  name: true,
  normalizedName: true,
  tags: true,
  districtId: true,
  schoolId: true,
  type: true,
  createdBy: true,
}).extend({
  siteId: z.string().optional(),
});

/**
 * Interface for documents in the `districts` collection.
 *
 * @deprecated
 */
const DistrictSchema = z.object({
  archived: z.boolean(),
  createdAt: TimestampSchema,
  createdBy: z.string(),
  updatedAt: TimestampSchema,
  name: z.string(),
  normalizedName: z.string(),
  tags: z.array(z.string()).optional(),
  type: z.string(),
  subGroups: z.array(z.string()).optional(),
  schools: z.array(z.string()).optional(),
});

/**
 * Interface for creating documents in the `districts` collection.
 *
 * @deprecated
 */
const CreateDistrictSchema = DistrictSchema.pick({
  name: true,
  normalizedName: true,
  tags: true,
  subGroups: true,
  type: true,
  createdBy: true,
}).extend({
  siteId: z.string().optional(),
});

/**
 * Interface for documents in the `groups` collection.
 *
 * @deprecated
 */
const GroupSchema = z.object({
  archived: z.boolean(),
  createdAt: TimestampSchema,
  updatedAt: TimestampSchema,
  createdBy: z.string(),
  parentOrgId: z.string(),
  parentOrgType: z.literal('district'),
  name: z.string(),
  normalizedName: z.string(),
  tags: z.array(z.string()).optional(),
  type: z.string(),
});

/**
 * Interface for creating documents in the `groups` collection.
 *
 * @deprecated
 */
const CreateGroupSchema = GroupSchema.pick({
  name: true,
  normalizedName: true,
  tags: true,
  parentOrgId: true,
  parentOrgType: true,
  type: true,
  createdBy: true,
}).extend({
  siteId: z.string().optional(),
});

/**
 * Tracks versions of legal documents using GitHub as a reference point.
 *
 * @deprecated
 */
const LegalSchema = z.object({});

/**
 * Interface for documents in the `readOrgs` subcollection of `administrations`.
 *
 * @deprecated
 */
const ReadOrgSchema = z.object({
  administrationId: z.string(),
  createdBy: z.string(),
  dateClosed: TimestampSchema,
  dateCreated: TimestampSchema,
  dateOpened: TimestampSchema,
  legal: LegalInfoSchema,
  name: z.string(),
  orgId: z.string(),
  orgType: z.enum(['classes', 'districts', 'families', 'groups', 'schools']),
  publicName: z.string(),
  testData: z.boolean(),
  timestamp: TimestampSchema,
});

/**
 * Interface for documents in the `schools` collection.
 *
 * @deprecated
 */
const SchoolSchema = z.object({
  archived: z.boolean(),
  classes: z.array(z.string()).optional(),
  createdAt: TimestampSchema,
  updatedAt: TimestampSchema,
  createdBy: z.string(),
  districtId: z.string(),
  id: z.string(),
  name: z.string(),
  normalizedName: z.string(),
  tags: z.array(z.string()).optional(),
  type: z.string(),
});

/**
 * Interface for creating documents in the `schools` collection.
 *
 * @deprecated
 */
const CreateSchoolSchema = SchoolSchema.pick({
  name: true,
  normalizedName: true,
  tags: true,
  districtId: true,
  type: true,
  createdBy: true,
}).extend({
  siteId: z.string().optional(),
});

/**
 * Interface for the stats subcollection of `administrations`.
 *
 * @deprecated
 */
const StatSchema = z.object({
  assignment: z.record(z.string(), z.number()),
  survey: z.record(z.string(), z.number()),
});

/**
 * Interface for documents in the `users` collection.
 *
 * @deprecated
 */
const UserSchema = z.object({
  adminData: AdminDataSchema.optional(),
  assignments: z
    .object({
      assigned: z.array(z.string()),
      completed: z.array(z.string()),
      started: z.array(z.string()),
    })
    .optional(),
  archived: z.boolean(),
  classes: OrgAssociationMapSchema,
  createdAt: TimestampSchema,
  disabled: z.boolean(),
  displayName: z.string(),
  districts: OrgAssociationMapSchema,
  email: z.string(),
  groups: OrgAssociationMapSchema,
  legal: UserLegalSchema,
  schools: OrgAssociationMapSchema,
  sso: z.string().optional(),
  userType: z.enum(['admin', 'teacher', 'student', 'parent']),
  testData: z.boolean().optional(),
});

/**
 * Interface for documents in the `orgs` collection.
 *
 * @deprecated
 */
const OrgSchema = z.object({
  archived: z.boolean(),
  classes: z.array(z.string()).optional(),
  createdAt: TimestampSchema,
  createdBy: z.string(),
  districtId: z.string(),
  id: z.string(),
  name: z.string(),
  normalizedName: z.string(),
  parentOrgId: z.string(),
  parentOrgType: z.literal('district'),
  schoolId: z.string(),
  schools: z.array(z.string()).optional(),
  subGroups: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  type: z.string(),
  updatedAt: TimestampSchema,
});

/**
 * Interface for creating documents in the `orgs` collection.
 *
 * @deprecated
 */
const CreateOrgSchema = OrgSchema.pick({
  districtId: true,
  name: true,
  normalizedName: true,
  parentOrgId: true,
  schoolId: true,
  subGroups: true,
  tags: true,
  type: true,
  createdBy: true,
}).extend({
  siteId: z.string().optional(),
});

export type { AddUsersCsv, AddUsersCsvHeader } from './csv/add-users-csv';
export {
  AddUsersCsvHeaderSchema,
  AddUsersCsvSchema,
} from './csv/add-users-csv';
export type { LinkUsersCsv, LinkUsersCsvHeader } from './csv/link-users-csv';
export {
  LinkUsersCsvHeaderSchema,
  LinkUsersCsvSchema,
} from './csv/link-users-csv';
export { combineUsersCsvIssues } from './csv/util';
export {
  AssignmentConditionGroupSchema,
  AssignmentConditionRuleSchema,
  AssignmentConditionsSchema,
} from './domain/assignment-conditions';
export type { AuthClaims, LegacyClaims } from './domain/auth-claims';
export { AuthClaimsSchema, LegacyClaimsSchema } from './domain/auth-claims';
export type { AdminRole, SuperAdminRole, UserRole } from './domain/user-role';
export {
  AdminRoleSchema,
  SuperAdminRoleSchema,
  UserRoleSchema,
} from './domain/user-role';
export {
  FirebaseErrorSchema,
  FunctionsErrorSchema,
} from './firebase-functions/error';
export {
  AdminDataSchema,
  AdministrationSchema,
  AssessmentConditionRuleSchema,
  AssessmentConditionsSchema,
  AssessmentSchema,
  AssignedOrgSchema,
  AssignmentAssessmentSchema,
  ClassSchema,
  CreateClassSchema,
  CreateDistrictSchema,
  CreateGroupSchema,
  CreateOrgSchema,
  CreateSchoolSchema,
  DistrictSchema,
  GroupSchema,
  LegalInfoSchema,
  LegalSchema,
  OrgAssociationMapSchema,
  OrgRefMapSchema,
  OrgSchema,
  ReadOrgSchema,
  SchoolSchema,
  StatSchema,
  TimestampSchema,
  UserLegalSchema,
  UserSchema,
};
/** Inferred type of {@link AdminDataSchema}. @deprecated */
export type AdminDataType = z.infer<typeof AdminDataSchema>;
/** Inferred type of {@link AdministrationSchema}. @deprecated */
export type AdministrationType = z.infer<typeof AdministrationSchema>;
/** @deprecated Prefer {@link AssignmentConditionRule}. See {@link AssessmentConditionRuleSchema}. */
export type AssessmentConditionRuleType = z.infer<
  typeof AssessmentConditionRuleSchema
>;
/** @deprecated Prefer {@link AssignmentConditions}. See {@link AssessmentConditionsSchema}. */
export type AssessmentConditionsType = z.infer<
  typeof AssessmentConditionsSchema
>;
/** Inferred type of {@link AssessmentSchema}. @deprecated */
export type AssessmentType = z.infer<typeof AssessmentSchema>;
export type {
  AssignmentConditionGroup,
  AssignmentConditionRule,
  AssignmentConditions,
} from './domain/assignment-conditions';
/** Inferred type of {@link AssignedOrgSchema}. @deprecated */
export type AssignedOrgType = z.infer<typeof AssignedOrgSchema>;
/** Inferred type of {@link AssignmentAssessmentSchema}. @deprecated */
export type AssignmentAssessmentType = z.infer<
  typeof AssignmentAssessmentSchema
>;
/** Inferred type of {@link ClassSchema}. @deprecated */
export type ClassType = z.infer<typeof ClassSchema>;
/** Inferred type of {@link CreateClassSchema}. @deprecated */
export type CreateClassType = z.infer<typeof CreateClassSchema>;
/** Inferred type of {@link CreateDistrictSchema}. @deprecated */
export type CreateDistrictType = z.infer<typeof CreateDistrictSchema>;
/** Inferred type of {@link CreateGroupSchema}. @deprecated */
export type CreateGroupType = z.infer<typeof CreateGroupSchema>;
/** Inferred type of {@link CreateOrgSchema}. @deprecated */
export type CreateOrgType = z.infer<typeof CreateOrgSchema>;
/** Inferred type of {@link CreateSchoolSchema}. @deprecated */
export type CreateSchoolType = z.infer<typeof CreateSchoolSchema>;
export type {
  CreateTaskVariantError,
  CreateTaskVariantParams,
  CreateTaskVariantResult,
} from './firebase-functions/tasks/create-task-variant';
export {
  CreateTaskVariantErrorSchema,
  CreateTaskVariantParamsSchema,
} from './firebase-functions/tasks/create-task-variant';
export type {
  GetTasksError,
  GetTasksParams,
  GetTasksResult,
} from './firebase-functions/tasks/get-tasks';
export {
  GetTasksErrorSchema,
  GetTasksParamsSchema,
} from './firebase-functions/tasks/get-tasks';
export type {
  CreateUsersError,
  CreateUsersParams,
  CreateUsersResult,
} from './firebase-functions/users/create-users';
export {
  CreateUsersErrorSchema,
  CreateUsersParamsSchema,
} from './firebase-functions/users/create-users';
/** Inferred type of {@link DistrictSchema}. @deprecated */
export type DistrictType = z.infer<typeof DistrictSchema>;
export type { CoarseLocation, H3Cell } from './domain/location';
export { CoarseLocationSchema, H3CellSchema } from './domain/location';
export type {
  GetOrgInformationStatusError,
  GetOrgInformationStatusParams,
  GetOrgInformationStatusResult,
} from './firebase-functions/get-org-information-status';
export {
  GetOrgInformationStatusErrorSchema,
  GetOrgInformationStatusParamsSchema,
} from './firebase-functions/get-org-information-status';
export type {
  GetSiteOverviewError,
  GetSiteOverviewParams,
  GetSiteOverviewResult,
} from './firebase-functions/get-site-overview';
export {
  GetSiteOverviewErrorSchema,
  GetSiteOverviewParamsSchema,
} from './firebase-functions/get-site-overview';
export type {
  GetSyncStatusError,
  GetSyncStatusParams,
  GetSyncStatusResult,
} from './firebase-functions/get-sync-status';
export {
  GetSyncStatusErrorSchema,
  GetSyncStatusParamsSchema,
} from './firebase-functions/get-sync-status';
export type {
  FormSectionInfo,
  InformationFormField,
  LoadFormDefinitionsError,
  LoadFormDefinitionsParams,
  LoadFormDefinitionsResult,
  SavedFormResponse,
} from './firebase-functions/load-form-definitions';
export {
  LoadFormDefinitionsErrorSchema,
  LoadFormDefinitionsParamsSchema,
} from './firebase-functions/load-form-definitions';
export type {
  SaveOrgInformationError,
  SaveOrgInformationParams,
  SaveOrgInformationResult,
} from './firebase-functions/save-org-information';
export {
  SaveOrgInformationErrorSchema,
  SaveOrgInformationParamsSchema,
} from './firebase-functions/save-org-information';
export type {
  SaveSurveyResponsesParams,
  SaveSurveyResponsesResult,
  SurveyResponseScalar,
  SurveyResponseValue,
} from './firebase-functions/save-survey-responses';
export {
  SaveSurveyResponsesParamsSchema,
  SurveyResponseValueSchema,
} from './firebase-functions/save-survey-responses';
export type {
  GetTaskVariantRevisionsError,
  GetTaskVariantRevisionsParams,
  GetTaskVariantRevisionsResult,
} from './firebase-functions/tasks/get-task-variant-revisions';
export {
  GetTaskVariantRevisionsErrorSchema,
  GetTaskVariantRevisionsParamsSchema,
} from './firebase-functions/tasks/get-task-variant-revisions';
export type {
  GetTaskVariantsError,
  GetTaskVariantsParams,
  GetTaskVariantsResult,
} from './firebase-functions/tasks/get-task-variants';
export {
  GetTaskVariantsErrorSchema,
  GetTaskVariantsParamsSchema,
} from './firebase-functions/tasks/get-task-variants';
export type {
  GetVariantParamSpecsError,
  GetVariantParamSpecsParams,
  GetVariantParamSpecsResult,
} from './firebase-functions/tasks/get-variant-param-specs';
export {
  GetVariantParamSpecsErrorSchema,
  GetVariantParamSpecsParamsSchema,
} from './firebase-functions/tasks/get-variant-param-specs';
export type {
  GetUserOverviewError,
  GetUserOverviewParams,
  GetUserOverviewResult,
} from './firebase-functions/users/get-user-overview';
export {
  GetUserOverviewErrorSchema,
  GetUserOverviewParamsSchema,
} from './firebase-functions/users/get-user-overview';
export type {
  GetUsersByOrgError,
  GetUsersByOrgParams,
  GetUsersByOrgResult,
} from './firebase-functions/users/get-users-by-org';
export {
  GetUsersByOrgErrorSchema,
  GetUsersByOrgParamsSchema,
} from './firebase-functions/users/get-users-by-org';
export type {
  Iso6391Alpha2,
  LanguageSelection,
} from './languages/language-selection';
export {
  Iso6391Alpha2Schema,
  LANGUAGE_OTHER,
  LanguageSelectionSchema,
} from './languages/language-selection';
/** Inferred type of {@link GroupSchema}. @deprecated */
export type GroupType = z.infer<typeof GroupSchema>;
/** Inferred type of {@link LegalInfoSchema}. @deprecated */
export type LegalInfoType = z.infer<typeof LegalInfoSchema>;
/** Inferred type of {@link LegalSchema}. @deprecated */
export type LegalType = z.infer<typeof LegalSchema>;
export type {
  LinkUsersError,
  LinkUsersParams,
  LinkUsersResult,
} from './firebase-functions/users/link-users';
export {
  LinkUsersErrorSchema,
  LinkUsersParamsSchema,
} from './firebase-functions/users/link-users';
/** Inferred type of {@link OrgAssociationMapSchema}. @deprecated */
export type OrgAssociationMapType = z.infer<typeof OrgAssociationMapSchema>;
/** Inferred type of {@link OrgRefMapSchema}. @deprecated */
export type OrgRefMapType = z.infer<typeof OrgRefMapSchema>;
/** Inferred type of {@link OrgSchema}. @deprecated */
export type OrgType = z.infer<typeof OrgSchema>;
export type {
  ParsedFirebaseError,
  ParsedFunctionsError,
} from './firebase-functions/error';
/** Inferred type of {@link ReadOrgSchema}. @deprecated */
export type ReadOrgType = z.infer<typeof ReadOrgSchema>;
/** Inferred type of {@link SchoolSchema}. @deprecated */
export type SchoolType = z.infer<typeof SchoolSchema>;
export type {
  SerializedTask,
  SerializedTaskVariant,
  SerializedTaskVariantRevision,
  SerializedVariantParamSpec,
} from './firebase-functions/firestore';
/** Inferred type of {@link StatSchema}. @deprecated */
export type StatType = z.infer<typeof StatSchema>;
/** Inferred type of {@link TimestampSchema}. @deprecated */
export type TimestampType = z.infer<typeof TimestampSchema>;
export type {
  UpdateTaskVariantError,
  UpdateTaskVariantParams,
  UpdateTaskVariantResult,
} from './firebase-functions/tasks/update-task-variant';
export {
  UpdateTaskVariantErrorSchema,
  UpdateTaskVariantParamsSchema,
} from './firebase-functions/tasks/update-task-variant';
export type {
  UpsertTaskError,
  UpsertTaskParams,
  UpsertTaskResult,
} from './firebase-functions/tasks/upsert-task';
export {
  UpsertTaskErrorSchema,
  UpsertTaskParamsSchema,
} from './firebase-functions/tasks/upsert-task';
export type {
  UpsertVariantParamSpecError,
  UpsertVariantParamSpecParams,
  UpsertVariantParamSpecResult,
} from './firebase-functions/tasks/upsert-variant-param-spec';
export {
  UpsertVariantParamSpecErrorSchema,
  UpsertVariantParamSpecParamsSchema,
} from './firebase-functions/tasks/upsert-variant-param-spec';
export type {
  UpdateUsersInfoError,
  UpdateUsersInfoParams,
  UpdateUsersInfoResult,
} from './firebase-functions/users/update-users-info';
export {
  UpdateUsersInfoErrorSchema,
  UpdateUsersInfoParamsSchema,
} from './firebase-functions/users/update-users-info';
export { makeCustomIssue } from './util/issues';
/** Inferred type of {@link UserLegalSchema}. @deprecated */
export type UserLegalType = z.infer<typeof UserLegalSchema>;
/** Inferred type of {@link UserSchema}. @deprecated */
export type UserType = z.infer<typeof UserSchema>;
export type ZodIssue = z.core.$ZodIssue;
export type { ZodType } from 'zod';
