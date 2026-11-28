import { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import { Context } from './types';
import { ObjectId } from "bson";
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  JSON: { input: any; output: any; }
  ObjectId: { input: ObjectId; output: ObjectId; }
  Timestamp: { input: Date; output: Date; }
};

export type AccessToken = {
  __typename?: 'AccessToken';
  _id: Scalars['ObjectId']['output'];
  class: Maybe<ClassSummary>;
  created_on: Scalars['Timestamp']['output'];
  permission: Scalars['String']['output'];
  resource_id: Scalars['ObjectId']['output'];
  secret: Scalars['String']['output'];
};

export type AnswerItem = {
  __typename?: 'AnswerItem';
  answer: Maybe<Scalars['Int']['output']>;
  correct_answer: Maybe<Scalars['Int']['output']>;
  note_id: Scalars['ObjectId']['output'];
  permutation: Maybe<Array<Scalars['Int']['output']>>;
};

export type AnswerItemInput = {
  answer: InputMaybe<Scalars['Int']['input']>;
  note_id: Scalars['ObjectId']['input'];
};

export type Class = {
  __typename?: 'Class';
  _id: Scalars['ObjectId']['output'];
  academic_year: Maybe<Scalars['String']['output']>;
  active: Scalars['Boolean']['output'];
  created_on: Scalars['Timestamp']['output'];
  description: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  notes: Array<Note>;
  owner: User;
  owner_id: Scalars['ObjectId']['output'];
  student_enrollment_url: Maybe<Scalars['String']['output']>;
  students: Array<User>;
  teacher_enrollment_url: Maybe<Scalars['String']['output']>;
  teachers: Array<User>;
  tests: Array<Test>;
};

export type ClassSummary = {
  __typename?: 'ClassSummary';
  academic_year: Maybe<Scalars['String']['output']>;
  description: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
};

export type ExerciseStats = {
  __typename?: 'ExerciseStats';
  average_score: Maybe<Scalars['Float']['output']>;
  correct_answers: Scalars['Int']['output'];
  correlation_to_total: Maybe<Scalars['Float']['output']>;
  empty_answers: Scalars['Int']['output'];
  note_id: Scalars['ObjectId']['output'];
  title: Maybe<Scalars['String']['output']>;
  total_answers: Scalars['Int']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  addStudentToClass: Maybe<Scalars['Boolean']['output']>;
  addTeacherToClass: Maybe<Scalars['Boolean']['output']>;
  cloneNote: Scalars['ObjectId']['output'];
  deleteAccessToken: Maybe<Scalars['Boolean']['output']>;
  deleteClass: Maybe<Scalars['Boolean']['output']>;
  deleteEnrollmentCode: Maybe<Scalars['Boolean']['output']>;
  deleteNote: Maybe<Scalars['Boolean']['output']>;
  deleteSubmission: Maybe<Scalars['Boolean']['output']>;
  deleteTest: Maybe<Scalars['Boolean']['output']>;
  enrollWithCode: Scalars['ObjectId']['output'];
  fixSubmissions: Scalars['Int']['output'];
  generateEnrollmentCode: Maybe<Scalars['String']['output']>;
  newAccessToken: AccessToken;
  newClass: Scalars['ObjectId']['output'];
  newNote: Scalars['ObjectId']['output'];
  newSubmission: Scalars['ObjectId']['output'];
  newTest: Maybe<Scalars['Boolean']['output']>;
  recalculateTestScores: Scalars['Int']['output'];
  removeStudentFromClass: Maybe<Scalars['Boolean']['output']>;
  removeTeacherFromClass: Maybe<Scalars['Boolean']['output']>;
  reopenAllSubmissions: Scalars['Int']['output'];
  updateClass: Maybe<Class>;
  updateNote: Maybe<Note>;
  updateSubmission: Maybe<Scalars['Boolean']['output']>;
  updateTest: Maybe<Test>;
};


export type MutationAddStudentToClassArgs = {
  class_id: Scalars['ObjectId']['input'];
  user_id: Scalars['ObjectId']['input'];
};


export type MutationAddTeacherToClassArgs = {
  class_id: Scalars['ObjectId']['input'];
  user_id: Scalars['ObjectId']['input'];
};


export type MutationCloneNoteArgs = {
  note_id: Scalars['ObjectId']['input'];
};


export type MutationDeleteAccessTokenArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type MutationDeleteClassArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type MutationDeleteEnrollmentCodeArgs = {
  class_id: Scalars['ObjectId']['input'];
  role: Scalars['String']['input'];
};


export type MutationDeleteNoteArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type MutationDeleteSubmissionArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type MutationDeleteTestArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type MutationEnrollWithCodeArgs = {
  code: Scalars['String']['input'];
};


export type MutationFixSubmissionsArgs = {
  new_answer: InputMaybe<Scalars['Int']['input']>;
  old_answer: InputMaybe<Scalars['Int']['input']>;
  question_index: Scalars['Int']['input'];
  test_id: Scalars['ObjectId']['input'];
};


export type MutationGenerateEnrollmentCodeArgs = {
  class_id: Scalars['ObjectId']['input'];
  role: Scalars['String']['input'];
};


export type MutationNewAccessTokenArgs = {
  permission: Scalars['String']['input'];
  resource_id: Scalars['ObjectId']['input'];
};


export type MutationNewClassArgs = {
  academic_year: InputMaybe<Scalars['String']['input']>;
  description: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
};


export type MutationNewNoteArgs = {
  class_id: InputMaybe<Scalars['ObjectId']['input']>;
  delta: InputMaybe<Scalars['JSON']['input']>;
  hide_title: InputMaybe<Scalars['Boolean']['input']>;
  private: InputMaybe<Scalars['Boolean']['input']>;
  title: InputMaybe<Scalars['String']['input']>;
  variant: InputMaybe<Scalars['String']['input']>;
};


export type MutationNewSubmissionArgs = {
  test_id: Scalars['ObjectId']['input'];
};


export type MutationNewTestArgs = {
  class_id: InputMaybe<Scalars['ObjectId']['input']>;
  note_id: Scalars['ObjectId']['input'];
  private: InputMaybe<Scalars['Boolean']['input']>;
  title: InputMaybe<Scalars['String']['input']>;
};


export type MutationRecalculateTestScoresArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type MutationRemoveStudentFromClassArgs = {
  class_id: Scalars['ObjectId']['input'];
  user_id: Scalars['ObjectId']['input'];
};


export type MutationRemoveTeacherFromClassArgs = {
  class_id: Scalars['ObjectId']['input'];
  user_id: Scalars['ObjectId']['input'];
};


export type MutationReopenAllSubmissionsArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type MutationUpdateClassArgs = {
  _id: Scalars['ObjectId']['input'];
  academic_year: InputMaybe<Scalars['String']['input']>;
  active: InputMaybe<Scalars['Boolean']['input']>;
  description: InputMaybe<Scalars['String']['input']>;
  name: InputMaybe<Scalars['String']['input']>;
};


export type MutationUpdateNoteArgs = {
  _id: Scalars['ObjectId']['input'];
  class_id: InputMaybe<Scalars['ObjectId']['input']>;
  delta: InputMaybe<Scalars['JSON']['input']>;
  hide_title: InputMaybe<Scalars['Boolean']['input']>;
  private: InputMaybe<Scalars['Boolean']['input']>;
  title: InputMaybe<Scalars['String']['input']>;
  variant: InputMaybe<Scalars['String']['input']>;
};


export type MutationUpdateSubmissionArgs = {
  _id: Scalars['ObjectId']['input'];
  answers: InputMaybe<Array<AnswerItemInput>>;
  completed: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdateTestArgs = {
  _id: Scalars['ObjectId']['input'];
  class_id: InputMaybe<Scalars['ObjectId']['input']>;
  close_on: InputMaybe<Scalars['Timestamp']['input']>;
  open_on: InputMaybe<Scalars['Timestamp']['input']>;
  private: InputMaybe<Scalars['Boolean']['input']>;
  title: InputMaybe<Scalars['String']['input']>;
};

export type Note = {
  __typename?: 'Note';
  _id: Scalars['ObjectId']['output'];
  author: User;
  author_id: Scalars['ObjectId']['output'];
  class: Maybe<Class>;
  class_id: Maybe<Scalars['ObjectId']['output']>;
  /** Nota da cui questa è stata clonata */
  cloned_from_note_id: Maybe<Scalars['ObjectId']['output']>;
  created_on: Scalars['Timestamp']['output'];
  delta: Maybe<Scalars['JSON']['output']>;
  hide_title: Scalars['Boolean']['output'];
  note_version_id: Scalars['ObjectId']['output'];
  original_author: Maybe<User>;
  /** Autore della versione radice: chi ha scritto la nota per primo */
  original_author_id: Maybe<Scalars['ObjectId']['output']>;
  private: Scalars['Boolean']['output'];
  tests: Maybe<Array<Test>>;
  title: Scalars['String']['output'];
  updated_on: Scalars['Timestamp']['output'];
  variant: Maybe<Scalars['String']['output']>;
  version_author: Maybe<User>;
  /** Autore della versione corrente: chi ha scritto il contenuto attuale */
  version_author_id: Maybe<Scalars['ObjectId']['output']>;
};

export type NoteVersion = {
  __typename?: 'NoteVersion';
  _id: Scalars['ObjectId']['output'];
  author: Maybe<User>;
  author_id: Scalars['ObjectId']['output'];
  created_on: Scalars['Timestamp']['output'];
  message: Maybe<Scalars['String']['output']>;
  original_author_id: Maybe<Scalars['ObjectId']['output']>;
  parent_version_id: Maybe<Scalars['ObjectId']['output']>;
  second_parent_version_id: Maybe<Scalars['ObjectId']['output']>;
  title: Scalars['String']['output'];
};

export type Profile = {
  __typename?: 'Profile';
  _id: Scalars['ObjectId']['output'];
  email: Maybe<Scalars['String']['output']>;
  image: Maybe<Scalars['String']['output']>;
  name: Maybe<Scalars['String']['output']>;
};

export type Query = {
  __typename?: 'Query';
  accessToken: AccessToken;
  accessTokens: Array<AccessToken>;
  class: Maybe<Class>;
  classes: Array<Class>;
  hello: Scalars['String']['output'];
  note: Maybe<Note>;
  noteBacklinks: Array<Note>;
  /** Versione corrente e antenati della nota, dalla più recente */
  noteHistory: Array<NoteVersion>;
  noteVersion: Maybe<NoteVersion>;
  notes: Array<Note>;
  parentVersions: Array<NoteVersion>;
  profile: Maybe<Profile>;
  submission: Maybe<Submission>;
  test: Maybe<Test>;
  tests: Array<Test>;
};


export type QueryAccessTokenArgs = {
  secret: Scalars['String']['input'];
};


export type QueryAccessTokensArgs = {
  resource_id: Scalars['ObjectId']['input'];
};


export type QueryClassArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type QueryNoteArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type QueryNoteBacklinksArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type QueryNoteHistoryArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type QueryNoteVersionArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type QueryNotesArgs = {
  class_id: InputMaybe<Scalars['ObjectId']['input']>;
  limit: InputMaybe<Scalars['Int']['input']>;
  mine: InputMaybe<Scalars['Boolean']['input']>;
  private: InputMaybe<Scalars['Boolean']['input']>;
  skip: InputMaybe<Scalars['Int']['input']>;
  title: InputMaybe<Scalars['String']['input']>;
  variant: InputMaybe<Scalars['String']['input']>;
};


export type QueryParentVersionsArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type QuerySubmissionArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type QueryTestArgs = {
  _id: Scalars['ObjectId']['input'];
};


export type QueryTestsArgs = {
  class_id: InputMaybe<Scalars['ObjectId']['input']>;
  limit: InputMaybe<Scalars['Int']['input']>;
  mine: InputMaybe<Scalars['Boolean']['input']>;
  open: InputMaybe<Scalars['Boolean']['input']>;
};

export type ScoreDistributionEntry = {
  __typename?: 'ScoreDistributionEntry';
  count: Scalars['Int']['output'];
  score_max: Scalars['Float']['output'];
  score_min: Scalars['Float']['output'];
};

export type Submission = {
  __typename?: 'Submission';
  _id: Scalars['ObjectId']['output'];
  answers: Array<AnswerItem>;
  author: User;
  author_id: Scalars['ObjectId']['output'];
  completed_on: Maybe<Scalars['Timestamp']['output']>;
  document: Scalars['JSON']['output'];
  score: Maybe<Scalars['Float']['output']>;
  started_on: Scalars['Timestamp']['output'];
  test: Test;
  test_id: Scalars['ObjectId']['output'];
};

export type Test = {
  __typename?: 'Test';
  _id: Scalars['ObjectId']['output'];
  author: User;
  author_id: Scalars['ObjectId']['output'];
  class: Maybe<Class>;
  class_id: Maybe<Scalars['ObjectId']['output']>;
  close_on: Maybe<Scalars['Timestamp']['output']>;
  created_on: Scalars['Timestamp']['output'];
  note: Note;
  note_id: Scalars['ObjectId']['output'];
  open_on: Maybe<Scalars['Timestamp']['output']>;
  private: Scalars['Boolean']['output'];
  stats: TestStats;
  submissions: Maybe<Array<Submission>>;
  title: Maybe<Scalars['String']['output']>;
};

export type TestStats = {
  __typename?: 'TestStats';
  completed_submissions: Scalars['Int']['output'];
  exercises: Array<ExerciseStats>;
  incompleted_submissions: Scalars['Int']['output'];
  min_submissions_for_stats: Scalars['Int']['output'];
  score_distribution: Array<ScoreDistributionEntry>;
};

export type User = {
  __typename?: 'User';
  _id: Scalars['ObjectId']['output'];
  email: Maybe<Scalars['String']['output']>;
  image: Maybe<Scalars['String']['output']>;
  name: Maybe<Scalars['String']['output']>;
};

export type WithIndex<TObject> = TObject & Record<string, any>;
export type ResolversObject<TObject> = WithIndex<TObject>;

export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = Record<PropertyKey, never>, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;





/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  AccessToken: ResolverTypeWrapper<AccessToken>;
  AnswerItem: ResolverTypeWrapper<AnswerItem>;
  AnswerItemInput: AnswerItemInput;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  Class: ResolverTypeWrapper<Class>;
  ClassSummary: ResolverTypeWrapper<ClassSummary>;
  ExerciseStats: ResolverTypeWrapper<ExerciseStats>;
  Float: ResolverTypeWrapper<Scalars['Float']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  JSON: ResolverTypeWrapper<Scalars['JSON']['output']>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Note: ResolverTypeWrapper<Note>;
  NoteVersion: ResolverTypeWrapper<NoteVersion>;
  ObjectId: ResolverTypeWrapper<Scalars['ObjectId']['output']>;
  Profile: ResolverTypeWrapper<Profile>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  ScoreDistributionEntry: ResolverTypeWrapper<ScoreDistributionEntry>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Submission: ResolverTypeWrapper<Submission>;
  Test: ResolverTypeWrapper<Test>;
  TestStats: ResolverTypeWrapper<TestStats>;
  Timestamp: ResolverTypeWrapper<Scalars['Timestamp']['output']>;
  User: ResolverTypeWrapper<User>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  AccessToken: AccessToken;
  AnswerItem: AnswerItem;
  AnswerItemInput: AnswerItemInput;
  Boolean: Scalars['Boolean']['output'];
  Class: Class;
  ClassSummary: ClassSummary;
  ExerciseStats: ExerciseStats;
  Float: Scalars['Float']['output'];
  Int: Scalars['Int']['output'];
  JSON: Scalars['JSON']['output'];
  Mutation: Record<PropertyKey, never>;
  Note: Note;
  NoteVersion: NoteVersion;
  ObjectId: Scalars['ObjectId']['output'];
  Profile: Profile;
  Query: Record<PropertyKey, never>;
  ScoreDistributionEntry: ScoreDistributionEntry;
  String: Scalars['String']['output'];
  Submission: Submission;
  Test: Test;
  TestStats: TestStats;
  Timestamp: Scalars['Timestamp']['output'];
  User: User;
}>;

export type AccessTokenResolvers<ContextType = Context, ParentType extends ResolversParentTypes['AccessToken'] = ResolversParentTypes['AccessToken']> = ResolversObject<{
  _id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  class: Resolver<Maybe<ResolversTypes['ClassSummary']>, ParentType, ContextType>;
  created_on: Resolver<ResolversTypes['Timestamp'], ParentType, ContextType>;
  permission: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  resource_id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  secret: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type AnswerItemResolvers<ContextType = Context, ParentType extends ResolversParentTypes['AnswerItem'] = ResolversParentTypes['AnswerItem']> = ResolversObject<{
  answer: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  correct_answer: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  note_id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  permutation: Resolver<Maybe<Array<ResolversTypes['Int']>>, ParentType, ContextType>;
}>;

export type ClassResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Class'] = ResolversParentTypes['Class']> = ResolversObject<{
  _id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  academic_year: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  active: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  created_on: Resolver<ResolversTypes['Timestamp'], ParentType, ContextType>;
  description: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  name: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  notes: Resolver<Array<ResolversTypes['Note']>, ParentType, ContextType>;
  owner: Resolver<ResolversTypes['User'], ParentType, ContextType>;
  owner_id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  student_enrollment_url: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  students: Resolver<Array<ResolversTypes['User']>, ParentType, ContextType>;
  teacher_enrollment_url: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  teachers: Resolver<Array<ResolversTypes['User']>, ParentType, ContextType>;
  tests: Resolver<Array<ResolversTypes['Test']>, ParentType, ContextType>;
}>;

export type ClassSummaryResolvers<ContextType = Context, ParentType extends ResolversParentTypes['ClassSummary'] = ResolversParentTypes['ClassSummary']> = ResolversObject<{
  academic_year: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  description: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  name: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type ExerciseStatsResolvers<ContextType = Context, ParentType extends ResolversParentTypes['ExerciseStats'] = ResolversParentTypes['ExerciseStats']> = ResolversObject<{
  average_score: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  correct_answers: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  correlation_to_total: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  empty_answers: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  note_id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  title: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  total_answers: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export interface JsonScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['JSON'], any> {
  name: 'JSON';
}

export type MutationResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  addStudentToClass: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationAddStudentToClassArgs, 'class_id' | 'user_id'>>;
  addTeacherToClass: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationAddTeacherToClassArgs, 'class_id' | 'user_id'>>;
  cloneNote: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType, RequireFields<MutationCloneNoteArgs, 'note_id'>>;
  deleteAccessToken: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationDeleteAccessTokenArgs, '_id'>>;
  deleteClass: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationDeleteClassArgs, '_id'>>;
  deleteEnrollmentCode: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationDeleteEnrollmentCodeArgs, 'class_id' | 'role'>>;
  deleteNote: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationDeleteNoteArgs, '_id'>>;
  deleteSubmission: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationDeleteSubmissionArgs, '_id'>>;
  deleteTest: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationDeleteTestArgs, '_id'>>;
  enrollWithCode: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType, RequireFields<MutationEnrollWithCodeArgs, 'code'>>;
  fixSubmissions: Resolver<ResolversTypes['Int'], ParentType, ContextType, RequireFields<MutationFixSubmissionsArgs, 'question_index' | 'test_id'>>;
  generateEnrollmentCode: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType, RequireFields<MutationGenerateEnrollmentCodeArgs, 'class_id' | 'role'>>;
  newAccessToken: Resolver<ResolversTypes['AccessToken'], ParentType, ContextType, RequireFields<MutationNewAccessTokenArgs, 'permission' | 'resource_id'>>;
  newClass: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType, RequireFields<MutationNewClassArgs, 'name'>>;
  newNote: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType, MutationNewNoteArgs>;
  newSubmission: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType, RequireFields<MutationNewSubmissionArgs, 'test_id'>>;
  newTest: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationNewTestArgs, 'note_id'>>;
  recalculateTestScores: Resolver<ResolversTypes['Int'], ParentType, ContextType, RequireFields<MutationRecalculateTestScoresArgs, '_id'>>;
  removeStudentFromClass: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationRemoveStudentFromClassArgs, 'class_id' | 'user_id'>>;
  removeTeacherFromClass: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationRemoveTeacherFromClassArgs, 'class_id' | 'user_id'>>;
  reopenAllSubmissions: Resolver<ResolversTypes['Int'], ParentType, ContextType, RequireFields<MutationReopenAllSubmissionsArgs, '_id'>>;
  updateClass: Resolver<Maybe<ResolversTypes['Class']>, ParentType, ContextType, RequireFields<MutationUpdateClassArgs, '_id'>>;
  updateNote: Resolver<Maybe<ResolversTypes['Note']>, ParentType, ContextType, RequireFields<MutationUpdateNoteArgs, '_id'>>;
  updateSubmission: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType, RequireFields<MutationUpdateSubmissionArgs, '_id'>>;
  updateTest: Resolver<Maybe<ResolversTypes['Test']>, ParentType, ContextType, RequireFields<MutationUpdateTestArgs, '_id'>>;
}>;

export type NoteResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Note'] = ResolversParentTypes['Note']> = ResolversObject<{
  _id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  author: Resolver<ResolversTypes['User'], ParentType, ContextType>;
  author_id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  class: Resolver<Maybe<ResolversTypes['Class']>, ParentType, ContextType>;
  class_id: Resolver<Maybe<ResolversTypes['ObjectId']>, ParentType, ContextType>;
  cloned_from_note_id: Resolver<Maybe<ResolversTypes['ObjectId']>, ParentType, ContextType>;
  created_on: Resolver<ResolversTypes['Timestamp'], ParentType, ContextType>;
  delta: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType>;
  hide_title: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  note_version_id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  original_author: Resolver<Maybe<ResolversTypes['User']>, ParentType, ContextType>;
  original_author_id: Resolver<Maybe<ResolversTypes['ObjectId']>, ParentType, ContextType>;
  private: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  tests: Resolver<Maybe<Array<ResolversTypes['Test']>>, ParentType, ContextType>;
  title: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  updated_on: Resolver<ResolversTypes['Timestamp'], ParentType, ContextType>;
  variant: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  version_author: Resolver<Maybe<ResolversTypes['User']>, ParentType, ContextType>;
  version_author_id: Resolver<Maybe<ResolversTypes['ObjectId']>, ParentType, ContextType>;
}>;

export type NoteVersionResolvers<ContextType = Context, ParentType extends ResolversParentTypes['NoteVersion'] = ResolversParentTypes['NoteVersion']> = ResolversObject<{
  _id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  author: Resolver<Maybe<ResolversTypes['User']>, ParentType, ContextType>;
  author_id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  created_on: Resolver<ResolversTypes['Timestamp'], ParentType, ContextType>;
  message: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  original_author_id: Resolver<Maybe<ResolversTypes['ObjectId']>, ParentType, ContextType>;
  parent_version_id: Resolver<Maybe<ResolversTypes['ObjectId']>, ParentType, ContextType>;
  second_parent_version_id: Resolver<Maybe<ResolversTypes['ObjectId']>, ParentType, ContextType>;
  title: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export interface ObjectIdScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['ObjectId'], any> {
  name: 'ObjectId';
}

export type ProfileResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Profile'] = ResolversParentTypes['Profile']> = ResolversObject<{
  _id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  email: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  image: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  name: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  accessToken: Resolver<ResolversTypes['AccessToken'], ParentType, ContextType, RequireFields<QueryAccessTokenArgs, 'secret'>>;
  accessTokens: Resolver<Array<ResolversTypes['AccessToken']>, ParentType, ContextType, RequireFields<QueryAccessTokensArgs, 'resource_id'>>;
  class: Resolver<Maybe<ResolversTypes['Class']>, ParentType, ContextType, RequireFields<QueryClassArgs, '_id'>>;
  classes: Resolver<Array<ResolversTypes['Class']>, ParentType, ContextType>;
  hello: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  note: Resolver<Maybe<ResolversTypes['Note']>, ParentType, ContextType, RequireFields<QueryNoteArgs, '_id'>>;
  noteBacklinks: Resolver<Array<ResolversTypes['Note']>, ParentType, ContextType, RequireFields<QueryNoteBacklinksArgs, '_id'>>;
  noteHistory: Resolver<Array<ResolversTypes['NoteVersion']>, ParentType, ContextType, RequireFields<QueryNoteHistoryArgs, '_id'>>;
  noteVersion: Resolver<Maybe<ResolversTypes['NoteVersion']>, ParentType, ContextType, RequireFields<QueryNoteVersionArgs, '_id'>>;
  notes: Resolver<Array<ResolversTypes['Note']>, ParentType, ContextType, QueryNotesArgs>;
  parentVersions: Resolver<Array<ResolversTypes['NoteVersion']>, ParentType, ContextType, RequireFields<QueryParentVersionsArgs, '_id'>>;
  profile: Resolver<Maybe<ResolversTypes['Profile']>, ParentType, ContextType>;
  submission: Resolver<Maybe<ResolversTypes['Submission']>, ParentType, ContextType, RequireFields<QuerySubmissionArgs, '_id'>>;
  test: Resolver<Maybe<ResolversTypes['Test']>, ParentType, ContextType, RequireFields<QueryTestArgs, '_id'>>;
  tests: Resolver<Array<ResolversTypes['Test']>, ParentType, ContextType, QueryTestsArgs>;
}>;

export type ScoreDistributionEntryResolvers<ContextType = Context, ParentType extends ResolversParentTypes['ScoreDistributionEntry'] = ResolversParentTypes['ScoreDistributionEntry']> = ResolversObject<{
  count: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  score_max: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  score_min: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
}>;

export type SubmissionResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Submission'] = ResolversParentTypes['Submission']> = ResolversObject<{
  _id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  answers: Resolver<Array<ResolversTypes['AnswerItem']>, ParentType, ContextType>;
  author: Resolver<ResolversTypes['User'], ParentType, ContextType>;
  author_id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  completed_on: Resolver<Maybe<ResolversTypes['Timestamp']>, ParentType, ContextType>;
  document: Resolver<ResolversTypes['JSON'], ParentType, ContextType>;
  score: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  started_on: Resolver<ResolversTypes['Timestamp'], ParentType, ContextType>;
  test: Resolver<ResolversTypes['Test'], ParentType, ContextType>;
  test_id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
}>;

export type TestResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Test'] = ResolversParentTypes['Test']> = ResolversObject<{
  _id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  author: Resolver<ResolversTypes['User'], ParentType, ContextType>;
  author_id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  class: Resolver<Maybe<ResolversTypes['Class']>, ParentType, ContextType>;
  class_id: Resolver<Maybe<ResolversTypes['ObjectId']>, ParentType, ContextType>;
  close_on: Resolver<Maybe<ResolversTypes['Timestamp']>, ParentType, ContextType>;
  created_on: Resolver<ResolversTypes['Timestamp'], ParentType, ContextType>;
  note: Resolver<ResolversTypes['Note'], ParentType, ContextType>;
  note_id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  open_on: Resolver<Maybe<ResolversTypes['Timestamp']>, ParentType, ContextType>;
  private: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  stats: Resolver<ResolversTypes['TestStats'], ParentType, ContextType>;
  submissions: Resolver<Maybe<Array<ResolversTypes['Submission']>>, ParentType, ContextType>;
  title: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type TestStatsResolvers<ContextType = Context, ParentType extends ResolversParentTypes['TestStats'] = ResolversParentTypes['TestStats']> = ResolversObject<{
  completed_submissions: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  exercises: Resolver<Array<ResolversTypes['ExerciseStats']>, ParentType, ContextType>;
  incompleted_submissions: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  min_submissions_for_stats: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  score_distribution: Resolver<Array<ResolversTypes['ScoreDistributionEntry']>, ParentType, ContextType>;
}>;

export interface TimestampScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Timestamp'], any> {
  name: 'Timestamp';
}

export type UserResolvers<ContextType = Context, ParentType extends ResolversParentTypes['User'] = ResolversParentTypes['User']> = ResolversObject<{
  _id: Resolver<ResolversTypes['ObjectId'], ParentType, ContextType>;
  email: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  image: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  name: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type Resolvers<ContextType = Context> = ResolversObject<{
  AccessToken: AccessTokenResolvers<ContextType>;
  AnswerItem: AnswerItemResolvers<ContextType>;
  Class: ClassResolvers<ContextType>;
  ClassSummary: ClassSummaryResolvers<ContextType>;
  ExerciseStats: ExerciseStatsResolvers<ContextType>;
  JSON: GraphQLScalarType;
  Mutation: MutationResolvers<ContextType>;
  Note: NoteResolvers<ContextType>;
  NoteVersion: NoteVersionResolvers<ContextType>;
  ObjectId: GraphQLScalarType;
  Profile: ProfileResolvers<ContextType>;
  Query: QueryResolvers<ContextType>;
  ScoreDistributionEntry: ScoreDistributionEntryResolvers<ContextType>;
  Submission: SubmissionResolvers<ContextType>;
  Test: TestResolvers<ContextType>;
  TestStats: TestStatsResolvers<ContextType>;
  Timestamp: GraphQLScalarType;
  User: UserResolvers<ContextType>;
}>;

