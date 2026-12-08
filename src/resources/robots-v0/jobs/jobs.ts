// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as AnalyzeStructureAPI from './analyze-structure';
import {
  AnalyzeStructure,
  AnalyzeStructureCreateParams,
  AnalyzeStructureJob,
  AnalyzeStructureJobOutputs,
  AnalyzeStructureJobParameters,
  AnalyzeStructureOutputSteering,
} from './analyze-structure';
import * as AskQuestionsAPI from './ask-questions';
import {
  AskQuestionCreateParams,
  AskQuestions,
  AskQuestionsJob,
  AskQuestionsJobOutputs,
  AskQuestionsJobParameters,
  AskQuestionsOutputSteering,
} from './ask-questions';
import * as EditCaptionsAPI from './edit-captions';
import {
  EditCaptionCreateParams,
  EditCaptions,
  EditCaptionsJob,
  EditCaptionsJobOutputs,
  EditCaptionsJobParameters,
  EditCaptionsSpeakerReplacement,
} from './edit-captions';
import * as FindBestThumbnailsAPI from './find-best-thumbnails';
import {
  FindBestThumbnailCreateParams,
  FindBestThumbnails,
  FindBestThumbnailsJob,
  FindBestThumbnailsJobOutputs,
  FindBestThumbnailsJobParameters,
  FindBestThumbnailsOutputSteering,
} from './find-best-thumbnails';
import * as FindKeyMomentsAPI from './find-key-moments';
import {
  FindKeyMomentCreateParams,
  FindKeyMoments,
  FindKeyMomentsJob,
  FindKeyMomentsJobOutputs,
  FindKeyMomentsJobParameters,
  FindKeyMomentsOutputSteering,
} from './find-key-moments';
import * as FindScenesAPI from './find-scenes';
import {
  FindSceneCreateParams,
  FindScenes,
  FindScenesJob,
  FindScenesJobOutputs,
  FindScenesJobParameters,
  FindScenesOutputSteering,
} from './find-scenes';
import * as GenerateChaptersAPI from './generate-chapters';
import {
  GenerateChapterCreateParams,
  GenerateChapters,
  GenerateChaptersJob,
  GenerateChaptersJobOutputs,
  GenerateChaptersJobParameters,
  GenerateChaptersOutputSteering,
} from './generate-chapters';
import * as GenerateContextualTextAPI from './generate-contextual-text';
import {
  GenerateContextualText,
  GenerateContextualTextArtifact,
  GenerateContextualTextCharacterMaxLength,
  GenerateContextualTextCreateParams,
  GenerateContextualTextJob,
  GenerateContextualTextJobOutputs,
  GenerateContextualTextJobParameters,
  GenerateContextualTextOutputSteering,
  GenerateContextualTextVariant,
  GenerateContextualTextWordMaxLength,
} from './generate-contextual-text';
import * as GenerateEngagementInsightsAPI from './generate-engagement-insights';
import {
  GenerateEngagementInsightCreateParams,
  GenerateEngagementInsights,
  GenerateEngagementInsightsJob,
  GenerateEngagementInsightsJobOutputs,
  GenerateEngagementInsightsJobParameters,
} from './generate-engagement-insights';
import * as GeneratePremiumCaptionsAPI from './generate-premium-captions';
import {
  GeneratePremiumCaptionCreateParams,
  GeneratePremiumCaptions,
  GeneratePremiumCaptionsJob,
  GeneratePremiumCaptionsJobOutputs,
  GeneratePremiumCaptionsJobParameters,
  GeneratePremiumCaptionsReplaceExistingTracks,
} from './generate-premium-captions';
import * as ModerateAPI from './moderate';
import {
  ActionOnFlagged,
  Moderate,
  ModerateCreateParams,
  ModerateJob,
  ModerateJobOutputs,
  ModerateJobParameters,
  ModerateOutputSteering,
} from './moderate';
import * as SummarizeAPI from './summarize';
import {
  Summarize,
  SummarizeCreateParams,
  SummarizeJob,
  SummarizeJobOutputs,
  SummarizeJobParameters,
  SummarizeOutputSteering,
  SummaryTagTaxonomy,
} from './summarize';
import * as TranslateAudioAPI from './translate-audio';
import {
  TranslateAudio,
  TranslateAudioCaptions,
  TranslateAudioCaptionsReplaceExistingTracks,
  TranslateAudioCreateParams,
  TranslateAudioJob,
  TranslateAudioJobOutputs,
  TranslateAudioJobParameters,
  TranslateAudioReplaceExistingTracks,
} from './translate-audio';
import * as TranslateCaptionsAPI from './translate-captions';
import {
  TranslateCaptionCreateParams,
  TranslateCaptions,
  TranslateCaptionsJob,
  TranslateCaptionsJobOutputs,
  TranslateCaptionsJobParameters,
  TranslateCaptionsReplaceExistingTracks,
} from './translate-captions';
import { APIPromise } from '../../../core/api-promise';
import { BasePage, type BasePageParams, PagePromise } from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * List and cancel jobs across all workflows.
 */
export class Jobs extends APIResource {
  analyzeStructure: AnalyzeStructureAPI.AnalyzeStructure = new AnalyzeStructureAPI.AnalyzeStructure(
    this._client,
  );
  askQuestions: AskQuestionsAPI.AskQuestions = new AskQuestionsAPI.AskQuestions(this._client);
  generateChapters: GenerateChaptersAPI.GenerateChapters = new GenerateChaptersAPI.GenerateChapters(
    this._client,
  );
  findKeyMoments: FindKeyMomentsAPI.FindKeyMoments = new FindKeyMomentsAPI.FindKeyMoments(this._client);
  moderate: ModerateAPI.Moderate = new ModerateAPI.Moderate(this._client);
  summarize: SummarizeAPI.Summarize = new SummarizeAPI.Summarize(this._client);
  translateCaptions: TranslateCaptionsAPI.TranslateCaptions = new TranslateCaptionsAPI.TranslateCaptions(
    this._client,
  );
  editCaptions: EditCaptionsAPI.EditCaptions = new EditCaptionsAPI.EditCaptions(this._client);
  findBestThumbnails: FindBestThumbnailsAPI.FindBestThumbnails = new FindBestThumbnailsAPI.FindBestThumbnails(
    this._client,
  );
  findScenes: FindScenesAPI.FindScenes = new FindScenesAPI.FindScenes(this._client);
  generateContextualText: GenerateContextualTextAPI.GenerateContextualText =
    new GenerateContextualTextAPI.GenerateContextualText(this._client);
  generateEngagementInsights: GenerateEngagementInsightsAPI.GenerateEngagementInsights =
    new GenerateEngagementInsightsAPI.GenerateEngagementInsights(this._client);
  generatePremiumCaptions: GeneratePremiumCaptionsAPI.GeneratePremiumCaptions =
    new GeneratePremiumCaptionsAPI.GeneratePremiumCaptions(this._client);
  translateAudio: TranslateAudioAPI.TranslateAudio = new TranslateAudioAPI.TranslateAudio(this._client);

  /**
   * Deprecated: use `GET /robots/v1/jobs` instead. Returns a paginated list of
   * Robots jobs, with optional filters for workflow, status, and asset_id. Jobs are
   * automatically deleted after 30 days.
   *
   * @deprecated Use `GET /robots/v1/jobs` instead.
   */
  list(
    query: JobListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<JobSummariesBasePage, JobSummary> {
    return this._client.getAPIList('/robots/v0/jobs', BasePage<JobSummary>, {
      query,
      defaultBaseURL: 'https://api.mux.com',
      ...options,
    });
  }

  /**
   * Deprecated: use `POST /robots/v1/jobs/{job_id}/cancel` instead. Cancels a job
   * that is currently pending or processing.
   *
   * @deprecated Use `POST /robots/v1/jobs/{job_id}/cancel` instead.
   */
  cancel(jobID: string, options?: RequestOptions): APIPromise<JobSummary> {
    return (
      this._client.post(path`/robots/v0/jobs/${jobID}/cancel`, {
        defaultBaseURL: 'https://api.mux.com',
        ...options,
      }) as APIPromise<{ data: JobSummary }>
    )._thenUnwrap((obj) => obj.data);
  }
}

export type JobSummariesBasePage = BasePage<JobSummary>;

/**
 * The directive run that dispatched this job. Absent for jobs created via direct
 * API POST.
 */
export interface JobDirectiveContext {
  /**
   * ID of the directive that dispatched this job.
   */
  id: string;

  /**
   * ID of the specific directive run that dispatched this job.
   */
  run_id: string;
}

export interface JobError {
  /**
   * Human-readable public error message.
   */
  message: string;

  /**
   * Stable public error category identifier. New types may be added, so handle
   * unknown values.
   */
  type: string;

  /**
   * Identifies the specific condition that failed, when it has a public code. Absent
   * for other failures. New codes may be added, so handle unknown values.
   */
  code?: string;

  /**
   * Whether retrying this job may resolve the error.
   */
  retryable?: boolean;
}

/**
 * Related Mux resources linked to this job.
 */
export interface JobResources {
  /**
   * Mux assets associated with this job.
   */
  assets: Array<SlimlineAsset>;
}

/**
 * Current job status.
 */
export type JobStatus = 'pending' | 'processing' | 'completed' | 'errored' | 'cancelled';

export interface JobSummary {
  /**
   * Unique job identifier.
   */
  id: string;

  /**
   * Hypermedia links for this job.
   */
  _links: JobSummary._Links;

  /**
   * Unix timestamp (seconds) when the job was created.
   */
  created_at: number;

  /**
   * Current job status.
   */
  status: JobStatus;

  /**
   * Unix timestamp (seconds) of the job's last state transition (e.g. when it
   * started processing or reached a terminal state).
   */
  updated_at: number;

  /**
   * The Robots workflow for this binding.
   */
  workflow:
    | 'analyze-structure'
    | 'summarize'
    | 'generate-contextual-text'
    | 'moderate'
    | 'generate-chapters'
    | 'find-scenes'
    | 'edit-captions'
    | 'translate-captions'
    | 'translate-audio'
    | 'ask-questions'
    | 'find-key-moments'
    | 'generate-engagement-insights'
    | 'generate-premium-captions'
    | 'find-best-thumbnails';
}

export namespace JobSummary {
  /**
   * Hypermedia links for this job.
   */
  export interface _Links {
    self: _Links.Self;
  }

  export namespace _Links {
    export interface Self {
      /**
       * URL to this resource.
       */
      href: string;
    }
  }
}

/**
 * Optional media execution window in seconds on the original asset timeline. At
 * least one of start_time and end_time is required, and start_time must be less
 * than end_time. An end_time past the end of the media is clamped to it, and a
 * window that starts at or after the end of the media is rejected. Results remain
 * timestamped against the original media timeline.
 */
export interface OutputSteeringScope {
  /**
   * End of the execution window in seconds from the beginning of the media. When
   * omitted, the window extends to the end.
   */
  end_time?: number;

  /**
   * Start of the execution window in seconds from the beginning of the media. When
   * omitted, the window starts at the beginning.
   */
  start_time?: number;
}

/**
 * Controlled vocabulary used as best-effort guidance for generated labels and
 * concepts.
 */
export interface OutputSteeringTaxonomy {
  /**
   * When false, the model should prefer values from the taxonomy. When true,
   * non-taxonomy values may be used when no taxonomy value applies.
   */
  allow_other: boolean;

  /**
   * Controlled vocabulary values used as best-effort model guidance.
   */
  values: Array<OutputSteeringTaxonomyValue>;

  /**
   * Optional customer-facing name for the taxonomy.
   */
  name?: string;
}

export interface OutputSteeringTaxonomyValue {
  /**
   * Canonical taxonomy value to prefer when supported by the source content.
   */
  label: string;

  /**
   * Accepted alternate names that should normalize to the canonical label.
   */
  aliases?: Array<string>;

  /**
   * Short explanation of when this value applies.
   */
  description?: string;
}

export interface ReplacedTrack {
  /**
   * Mux track ID of the deleted track.
   */
  id: string;

  /**
   * Language code of the deleted track.
   */
  language_code?: string;

  /**
   * Name of the deleted track.
   */
  name?: string;

  /**
   * `passthrough` value the deleted track carried, if any.
   */
  passthrough?: string;

  /**
   * Mux `text_source` of the deleted track, e.g. `uploaded` or `generated_vod`.
   * Absent for audio tracks.
   */
  text_source?: string;

  /**
   * Mux track type of the deleted track.
   */
  type?: 'text' | 'audio';
}

export interface SlimlineAsset {
  /**
   * Mux asset ID.
   */
  id: string;

  /**
   * Hypermedia links for the asset.
   */
  _links: SlimlineAsset._Links;

  /**
   * Mux asset metadata, if available.
   */
  meta?: SlimlineAsset.Meta;

  /**
   * Passthrough string from the Mux asset.
   */
  passthrough?: string;
}

export namespace SlimlineAsset {
  /**
   * Hypermedia links for the asset.
   */
  export interface _Links {
    self: _Links.Self;
  }

  export namespace _Links {
    export interface Self {
      /**
       * URL to the Mux asset resource.
       */
      href: string;
    }
  }

  /**
   * Mux asset metadata, if available.
   */
  export interface Meta {
    /**
     * Creator identifier from Mux metadata.
     */
    creator_id?: string;

    /**
     * External identifier from Mux metadata.
     */
    external_id?: string;

    /**
     * Asset title from Mux metadata.
     */
    title?: string;
  }
}

export interface JobListParams extends BasePageParams {
  /**
   * Filter by Mux asset ID
   */
  asset_id?: string;

  /**
   * Filter by job status
   */
  status?: JobStatus;

  /**
   * Filter by workflow name
   */
  workflow?:
    | 'analyze-structure'
    | 'summarize'
    | 'generate-contextual-text'
    | 'moderate'
    | 'generate-chapters'
    | 'find-scenes'
    | 'edit-captions'
    | 'translate-captions'
    | 'translate-audio'
    | 'ask-questions'
    | 'find-key-moments'
    | 'generate-engagement-insights'
    | 'generate-premium-captions'
    | 'find-best-thumbnails';
}

Jobs.AnalyzeStructure = AnalyzeStructure;
Jobs.AskQuestions = AskQuestions;
Jobs.GenerateChapters = GenerateChapters;
Jobs.FindKeyMoments = FindKeyMoments;
Jobs.Moderate = Moderate;
Jobs.Summarize = Summarize;
Jobs.TranslateCaptions = TranslateCaptions;
Jobs.EditCaptions = EditCaptions;
Jobs.FindBestThumbnails = FindBestThumbnails;
Jobs.FindScenes = FindScenes;
Jobs.GenerateContextualText = GenerateContextualText;
Jobs.GenerateEngagementInsights = GenerateEngagementInsights;
Jobs.GeneratePremiumCaptions = GeneratePremiumCaptions;
Jobs.TranslateAudio = TranslateAudio;

export declare namespace Jobs {
  export {
    type JobDirectiveContext as JobDirectiveContext,
    type JobError as JobError,
    type JobResources as JobResources,
    type JobStatus as JobStatus,
    type JobSummary as JobSummary,
    type OutputSteeringScope as OutputSteeringScope,
    type OutputSteeringTaxonomy as OutputSteeringTaxonomy,
    type OutputSteeringTaxonomyValue as OutputSteeringTaxonomyValue,
    type ReplacedTrack as ReplacedTrack,
    type SlimlineAsset as SlimlineAsset,
    type JobSummariesBasePage as JobSummariesBasePage,
    type JobListParams as JobListParams,
  };

  export {
    AnalyzeStructure as AnalyzeStructure,
    type AnalyzeStructureJob as AnalyzeStructureJob,
    type AnalyzeStructureJobOutputs as AnalyzeStructureJobOutputs,
    type AnalyzeStructureJobParameters as AnalyzeStructureJobParameters,
    type AnalyzeStructureOutputSteering as AnalyzeStructureOutputSteering,
    type AnalyzeStructureCreateParams as AnalyzeStructureCreateParams,
  };

  export {
    AskQuestions as AskQuestions,
    type AskQuestionsJob as AskQuestionsJob,
    type AskQuestionsJobOutputs as AskQuestionsJobOutputs,
    type AskQuestionsJobParameters as AskQuestionsJobParameters,
    type AskQuestionsOutputSteering as AskQuestionsOutputSteering,
    type AskQuestionCreateParams as AskQuestionCreateParams,
  };

  export {
    GenerateChapters as GenerateChapters,
    type GenerateChaptersJob as GenerateChaptersJob,
    type GenerateChaptersJobOutputs as GenerateChaptersJobOutputs,
    type GenerateChaptersJobParameters as GenerateChaptersJobParameters,
    type GenerateChaptersOutputSteering as GenerateChaptersOutputSteering,
    type GenerateChapterCreateParams as GenerateChapterCreateParams,
  };

  export {
    FindKeyMoments as FindKeyMoments,
    type FindKeyMomentsJob as FindKeyMomentsJob,
    type FindKeyMomentsJobOutputs as FindKeyMomentsJobOutputs,
    type FindKeyMomentsJobParameters as FindKeyMomentsJobParameters,
    type FindKeyMomentsOutputSteering as FindKeyMomentsOutputSteering,
    type FindKeyMomentCreateParams as FindKeyMomentCreateParams,
  };

  export {
    Moderate as Moderate,
    type ActionOnFlagged as ActionOnFlagged,
    type ModerateJob as ModerateJob,
    type ModerateJobOutputs as ModerateJobOutputs,
    type ModerateJobParameters as ModerateJobParameters,
    type ModerateOutputSteering as ModerateOutputSteering,
    type ModerateCreateParams as ModerateCreateParams,
  };

  export {
    Summarize as Summarize,
    type SummarizeJob as SummarizeJob,
    type SummarizeJobOutputs as SummarizeJobOutputs,
    type SummarizeJobParameters as SummarizeJobParameters,
    type SummarizeOutputSteering as SummarizeOutputSteering,
    type SummaryTagTaxonomy as SummaryTagTaxonomy,
    type SummarizeCreateParams as SummarizeCreateParams,
  };

  export {
    TranslateCaptions as TranslateCaptions,
    type TranslateCaptionsJob as TranslateCaptionsJob,
    type TranslateCaptionsJobOutputs as TranslateCaptionsJobOutputs,
    type TranslateCaptionsJobParameters as TranslateCaptionsJobParameters,
    type TranslateCaptionsReplaceExistingTracks as TranslateCaptionsReplaceExistingTracks,
    type TranslateCaptionCreateParams as TranslateCaptionCreateParams,
  };

  export {
    EditCaptions as EditCaptions,
    type EditCaptionsJob as EditCaptionsJob,
    type EditCaptionsJobOutputs as EditCaptionsJobOutputs,
    type EditCaptionsJobParameters as EditCaptionsJobParameters,
    type EditCaptionsSpeakerReplacement as EditCaptionsSpeakerReplacement,
    type EditCaptionCreateParams as EditCaptionCreateParams,
  };

  export {
    FindBestThumbnails as FindBestThumbnails,
    type FindBestThumbnailsJob as FindBestThumbnailsJob,
    type FindBestThumbnailsJobOutputs as FindBestThumbnailsJobOutputs,
    type FindBestThumbnailsJobParameters as FindBestThumbnailsJobParameters,
    type FindBestThumbnailsOutputSteering as FindBestThumbnailsOutputSteering,
    type FindBestThumbnailCreateParams as FindBestThumbnailCreateParams,
  };

  export {
    FindScenes as FindScenes,
    type FindScenesJob as FindScenesJob,
    type FindScenesJobOutputs as FindScenesJobOutputs,
    type FindScenesJobParameters as FindScenesJobParameters,
    type FindScenesOutputSteering as FindScenesOutputSteering,
    type FindSceneCreateParams as FindSceneCreateParams,
  };

  export {
    GenerateContextualText as GenerateContextualText,
    type GenerateContextualTextArtifact as GenerateContextualTextArtifact,
    type GenerateContextualTextCharacterMaxLength as GenerateContextualTextCharacterMaxLength,
    type GenerateContextualTextJob as GenerateContextualTextJob,
    type GenerateContextualTextJobOutputs as GenerateContextualTextJobOutputs,
    type GenerateContextualTextJobParameters as GenerateContextualTextJobParameters,
    type GenerateContextualTextOutputSteering as GenerateContextualTextOutputSteering,
    type GenerateContextualTextVariant as GenerateContextualTextVariant,
    type GenerateContextualTextWordMaxLength as GenerateContextualTextWordMaxLength,
    type GenerateContextualTextCreateParams as GenerateContextualTextCreateParams,
  };

  export {
    GenerateEngagementInsights as GenerateEngagementInsights,
    type GenerateEngagementInsightsJob as GenerateEngagementInsightsJob,
    type GenerateEngagementInsightsJobOutputs as GenerateEngagementInsightsJobOutputs,
    type GenerateEngagementInsightsJobParameters as GenerateEngagementInsightsJobParameters,
    type GenerateEngagementInsightCreateParams as GenerateEngagementInsightCreateParams,
  };

  export {
    GeneratePremiumCaptions as GeneratePremiumCaptions,
    type GeneratePremiumCaptionsJob as GeneratePremiumCaptionsJob,
    type GeneratePremiumCaptionsJobOutputs as GeneratePremiumCaptionsJobOutputs,
    type GeneratePremiumCaptionsJobParameters as GeneratePremiumCaptionsJobParameters,
    type GeneratePremiumCaptionsReplaceExistingTracks as GeneratePremiumCaptionsReplaceExistingTracks,
    type GeneratePremiumCaptionCreateParams as GeneratePremiumCaptionCreateParams,
  };

  export {
    TranslateAudio as TranslateAudio,
    type TranslateAudioCaptions as TranslateAudioCaptions,
    type TranslateAudioCaptionsReplaceExistingTracks as TranslateAudioCaptionsReplaceExistingTracks,
    type TranslateAudioJob as TranslateAudioJob,
    type TranslateAudioJobOutputs as TranslateAudioJobOutputs,
    type TranslateAudioJobParameters as TranslateAudioJobParameters,
    type TranslateAudioReplaceExistingTracks as TranslateAudioReplaceExistingTracks,
    type TranslateAudioCreateParams as TranslateAudioCreateParams,
  };
}
