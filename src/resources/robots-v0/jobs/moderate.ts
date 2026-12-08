// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as JobsAPI from './jobs';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Analyze a video for inappropriate content.
 */
export class Moderate extends APIResource {
  /**
   * Deprecated: use `POST /robots/v1/jobs/moderate` instead. Creates a new job that
   * uses AI to analyze a Mux Video asset for inappropriate content. Optional output
   * steering can restrict execution to a time scope in seconds.
   *
   * @deprecated Use `POST /robots/v1/jobs/moderate` instead.
   */
  create(body: ModerateCreateParams, options?: RequestOptions): APIPromise<ModerateJob> {
    return (
      this._client.post('/robots/v0/jobs/moderate', {
        body,
        defaultBaseURL: 'https://api.mux.com',
        ...options,
      }) as APIPromise<{ data: ModerateJob }>
    )._thenUnwrap((obj) => obj.data);
  }

  /**
   * Deprecated: use `GET /robots/v1/jobs/moderate/{job_id}` instead. Retrieves the
   * current status and results of a 'moderate' job. Jobs are automatically deleted
   * after 30 days.
   *
   * @deprecated Use `GET /robots/v1/jobs/moderate/{job_id}` instead.
   */
  retrieve(jobID: string, options?: RequestOptions): APIPromise<ModerateJob> {
    return (
      this._client.get(path`/robots/v0/jobs/moderate/${jobID}`, {
        defaultBaseURL: 'https://api.mux.com',
        ...options,
      }) as APIPromise<{ data: ModerateJob }>
    )._thenUnwrap((obj) => obj.data);
  }
}

/**
 * Optional action taken automatically when exceeds_threshold is true. When
 * omitted, the job only reports scores and takes no action. Note: in a directive
 * run that targets the same asset with other workflows, deleting playback IDs can
 * break sibling workflows that need a playback ID.
 */
export interface ActionOnFlagged {
  /**
   * Action to take when exceeds_threshold is true. "delete_playback_ids" deletes
   * every playback ID on the asset, making it unplayable while preserving the
   * underlying asset so it can be re-published or reviewed.
   */
  action: 'delete_playback_ids';
}

export interface ModerateJob {
  /**
   * Unique job identifier.
   */
  id: string;

  /**
   * Unix timestamp (seconds) when the job was created.
   */
  created_at: number;

  parameters: ModerateJobParameters;

  /**
   * Current job status.
   */
  status: JobsAPI.JobStatus;

  /**
   * Number of Mux AI units consumed by this job.
   */
  units_consumed: number;

  /**
   * Unix timestamp (seconds) of the job's last state transition (e.g. when it
   * started processing or reached a terminal state).
   */
  updated_at: number;

  workflow: 'moderate';

  /**
   * The directive run that dispatched this job. Absent for jobs created via direct
   * API POST.
   */
  directive?: JobsAPI.JobDirectiveContext;

  /**
   * Error details. Present when status is 'errored'.
   */
  errors?: Array<JobsAPI.JobError>;

  /**
   * Workflow results. Present when status is 'completed'.
   */
  outputs?: ModerateJobOutputs;

  /**
   * Arbitrary string supplied at creation, returned as-is.
   */
  passthrough?: string;

  /**
   * Related Mux resources linked to this job.
   */
  resources?: JobsAPI.JobResources;
}

/**
 * Workflow results. Present when status is 'completed'.
 */
export interface ModerateJobOutputs {
  /**
   * True if any category's max score exceeds its configured threshold.
   */
  exceeds_threshold: boolean;

  /**
   * Highest scores across all thumbnails for each category.
   */
  max_scores: ModerateJobOutputs.MaxScores;

  /**
   * Per-thumbnail moderation scores.
   */
  thumbnail_scores: Array<ModerateJobOutputs.ThumbnailScore>;

  /**
   * Present only when on_flagged was set and exceeds_threshold was true. Records the
   * action taken and which playback IDs were deleted.
   */
  flagged_action?: ModerateJobOutputs.FlaggedAction;
}

export namespace ModerateJobOutputs {
  /**
   * Highest scores across all thumbnails for each category.
   */
  export interface MaxScores {
    sexual: number;

    violence: number;
  }

  export interface ThumbnailScore {
    /**
     * Sexual content score from 0.0 to 1.0.
     */
    sexual: number;

    /**
     * Violence content score from 0.0 to 1.0.
     */
    violence: number;

    /**
     * Time in seconds of the thumbnail within the video. Absent for transcript
     * moderation.
     */
    time?: number;
  }

  /**
   * Present only when on_flagged was set and exceeds_threshold was true. Records the
   * action taken and which playback IDs were deleted.
   */
  export interface FlaggedAction {
    action: 'delete_playback_ids';

    /**
     * Playback IDs that were deleted from the asset because it exceeded the threshold.
     */
    deleted_playback_ids: Array<string>;
  }
}

export interface ModerateJobParameters {
  /**
   * The Mux asset ID of the video to moderate.
   */
  asset_id: string;

  /**
   * BCP 47 language code of the caption track to moderate. Used only for audio-only
   * assets; ignored for video assets. When omitted, an English subtitles track is
   * preferred and otherwise the first ready text track is used.
   */
  language_code?: string;

  /**
   * Maximum number of thumbnails to sample. Acts as a cap — if sampling_interval
   * produces fewer samples than this limit, the interval is respected; otherwise
   * samples are evenly distributed with first and last frames pinned.
   */
  max_samples?: number;

  /**
   * Optional action taken automatically when exceeds_threshold is true. When
   * omitted, the job only reports scores and takes no action. Note: in a directive
   * run that targets the same asset with other workflows, deleting playback IDs can
   * break sibling workflows that need a playback ID.
   */
  on_flagged?: ActionOnFlagged;

  /**
   * Curated controls that optionally restrict moderation to an asset time range.
   */
  output_steering?: ModerateOutputSteering;

  /**
   * Interval, in seconds, between sampled thumbnails. Minimum 5 seconds. When
   * max_samples is also set, the actual sampling density is the more restrictive of
   * the two constraints.
   */
  sampling_interval?: number;

  /**
   * Score thresholds that determine whether content is flagged. When combined with
   * sampling_interval or max_samples, the exceeds_threshold flag reflects whether
   * any category's highest observed score exceeds its configured threshold. Defaults
   * to {sexual: 0.7, violence: 0.8}.
   */
  thresholds?: ModerateJobParameters.Thresholds;
}

export namespace ModerateJobParameters {
  /**
   * Score thresholds that determine whether content is flagged. When combined with
   * sampling_interval or max_samples, the exceeds_threshold flag reflects whether
   * any category's highest observed score exceeds its configured threshold. Defaults
   * to {sexual: 0.7, violence: 0.8}.
   */
  export interface Thresholds {
    /**
     * Score threshold for sexual content. Content scoring above this value triggers
     * exceeds_threshold.
     */
    sexual?: number;

    /**
     * Score threshold for violent content. Content scoring above this value triggers
     * exceeds_threshold.
     */
    violence?: number;
  }
}

/**
 * Curated controls that optionally restrict moderation to an asset time range.
 */
export interface ModerateOutputSteering {
  /**
   * Optional media execution window in seconds on the original asset timeline. At
   * least one of start_time and end_time is required, and start_time must be less
   * than end_time. An end_time past the end of the media is clamped to it, and a
   * window that starts at or after the end of the media is rejected. Results remain
   * timestamped against the original media timeline.
   */
  scope?: JobsAPI.OutputSteeringScope;
}

export interface ModerateCreateParams {
  parameters: ModerateJobParameters;

  /**
   * Arbitrary string stored with the job and returned in responses. Useful for
   * correlating jobs with your own systems.
   */
  passthrough?: string;
}

export declare namespace Moderate {
  export {
    type ActionOnFlagged as ActionOnFlagged,
    type ModerateJob as ModerateJob,
    type ModerateJobOutputs as ModerateJobOutputs,
    type ModerateJobParameters as ModerateJobParameters,
    type ModerateOutputSteering as ModerateOutputSteering,
    type ModerateCreateParams as ModerateCreateParams,
  };
}
