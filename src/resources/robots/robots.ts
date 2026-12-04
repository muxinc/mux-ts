// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as DirectivesAPI from './directives/directives';
import {
  Directive,
  DirectiveAutomation,
  DirectiveBinding,
  DirectiveCondition,
  DirectiveConditionAnd,
  DirectiveConditionOr,
  DirectiveCreateParams,
  DirectiveLinks,
  DirectiveListParams,
  DirectiveListResponse,
  DirectiveListResponsesBasePage,
  DirectiveNumberPredicate,
  DirectiveSelfLink,
  DirectiveShotsResource,
  DirectiveStringPredicate,
  DirectiveSubject,
  DirectiveTrackResource,
  DirectiveUpdateParams,
  Directives,
} from './directives/directives';
import * as JobsAPI from './jobs/jobs';
import {
  JobDirectiveContext,
  JobError,
  JobListParams,
  JobResources,
  JobStatus,
  JobSummariesBasePage,
  JobSummary,
  Jobs,
  OutputSteeringScope,
  OutputSteeringTaxonomy,
  OutputSteeringTaxonomyValue,
  ReplacedTrackIDs,
  SlimlineAsset,
} from './jobs/jobs';

export class Robots extends APIResource {
  jobs: JobsAPI.Jobs = new JobsAPI.Jobs(this._client);
  directives: DirectivesAPI.Directives = new DirectivesAPI.Directives(this._client);
}

Robots.Jobs = Jobs;
Robots.Directives = Directives;

export declare namespace Robots {
  export {
    Jobs as Jobs,
    type JobDirectiveContext as JobDirectiveContext,
    type JobError as JobError,
    type JobResources as JobResources,
    type JobStatus as JobStatus,
    type JobSummary as JobSummary,
    type OutputSteeringScope as OutputSteeringScope,
    type OutputSteeringTaxonomy as OutputSteeringTaxonomy,
    type OutputSteeringTaxonomyValue as OutputSteeringTaxonomyValue,
    type ReplacedTrackIDs as ReplacedTrackIDs,
    type SlimlineAsset as SlimlineAsset,
    type JobSummariesBasePage as JobSummariesBasePage,
    type JobListParams as JobListParams,
  };

  export {
    Directives as Directives,
    type Directive as Directive,
    type DirectiveAutomation as DirectiveAutomation,
    type DirectiveBinding as DirectiveBinding,
    type DirectiveCondition as DirectiveCondition,
    type DirectiveConditionAnd as DirectiveConditionAnd,
    type DirectiveConditionOr as DirectiveConditionOr,
    type DirectiveLinks as DirectiveLinks,
    type DirectiveNumberPredicate as DirectiveNumberPredicate,
    type DirectiveSelfLink as DirectiveSelfLink,
    type DirectiveShotsResource as DirectiveShotsResource,
    type DirectiveStringPredicate as DirectiveStringPredicate,
    type DirectiveSubject as DirectiveSubject,
    type DirectiveTrackResource as DirectiveTrackResource,
    type DirectiveListResponse as DirectiveListResponse,
    type DirectiveListResponsesBasePage as DirectiveListResponsesBasePage,
    type DirectiveCreateParams as DirectiveCreateParams,
    type DirectiveListParams as DirectiveListParams,
    type DirectiveUpdateParams as DirectiveUpdateParams,
  };
}
