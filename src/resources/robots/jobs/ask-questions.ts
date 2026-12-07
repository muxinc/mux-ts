// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as JobsAPI from './jobs';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Ask questions about a video and get structured answers.
 */
export class AskQuestions extends APIResource {
  /**
   * Creates a new job that uses AI to answer questions about a Mux Video asset.
   * Optional output steering can restrict execution to a time scope in seconds.
   *
   * @example
   * ```ts
   * const askQuestionsJob =
   *   await client.robots.jobs.askQuestions.create({
   *     parameters: {
   *       asset_id: 'mux_asset_123abc',
   *       questions: [
   *         { question: 'Is this video about glasses?' },
   *         {
   *           question: 'What is the primary subject?',
   *           answer_options: [
   *             'glasses',
   *             'watches',
   *             'shoes',
   *             'hats',
   *           ],
   *         },
   *         {
   *           question:
   *             'Describe the primary subject in one sentence.',
   *           free_form_reply: true,
   *         },
   *       ],
   *       max_free_form_answer_length: 300,
   *       output_steering: {
   *         scope: { start_time: 30, end_time: 180 },
   *       },
   *     },
   *   });
   * ```
   */
  create(body: AskQuestionCreateParams, options?: RequestOptions): APIPromise<AskQuestionsJob> {
    return (
      this._client.post('/robots/v1/jobs/ask-questions', {
        body,
        defaultBaseURL: 'https://api.mux.com',
        ...options,
      }) as APIPromise<{ data: AskQuestionsJob }>
    )._thenUnwrap((obj) => obj.data);
  }

  /**
   * Retrieves the current status and results of an 'ask-questions' job. Jobs are
   * automatically deleted after 30 days.
   *
   * @example
   * ```ts
   * const askQuestionsJob =
   *   await client.robots.jobs.askQuestions.retrieve('x');
   * ```
   */
  retrieve(jobID: string, options?: RequestOptions): APIPromise<AskQuestionsJob> {
    return (
      this._client.get(path`/robots/v1/jobs/ask-questions/${jobID}`, {
        defaultBaseURL: 'https://api.mux.com',
        ...options,
      }) as APIPromise<{ data: AskQuestionsJob }>
    )._thenUnwrap((obj) => obj.data);
  }
}

export interface AskQuestionsJob {
  /**
   * Unique job identifier.
   */
  id: string;

  /**
   * Unix timestamp (seconds) when the job was created.
   */
  created_at: number;

  parameters: AskQuestionsJobParameters;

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

  workflow: 'ask-questions';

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
  outputs?: AskQuestionsJobOutputs;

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
export interface AskQuestionsJobOutputs {
  /**
   * One answer per question, in the same order as the input questions.
   */
  answers: Array<AskQuestionsJobOutputs.Answer>;
}

export namespace AskQuestionsJobOutputs {
  export interface Answer {
    /**
     * For enum questions, constrained to one of the provided answer_options. For
     * free-form questions, responds with prose up to max_free_form_answer_length
     * characters - treat as untrusted model output. Null when the question was
     * skipped.
     */
    answer: string | null;

    /**
     * Confidence score from 0.0 to 1.0. Values above 0.9 indicate clear, unambiguous
     * evidence; 0.7-0.9 strong evidence with minor ambiguity; 0.5-0.7 moderate
     * evidence; below 0.5 weak or uncertain evidence. Always 0 when skipped.
     */
    confidence: number;

    /**
     * The original question that was asked.
     */
    question: string;

    /**
     * Explanation citing specific visual or audio evidence from the video, or why the
     * question was skipped.
     */
    reasoning: string;

    /**
     * Whether the question was skipped due to irrelevance to the video content.
     */
    skipped: boolean;

    /**
     * Seconds from the start of the asset to the moment that supports the answer.
     * Omitted when the question is skipped or when no single moment supports the
     * answer.
     */
    timestamp?: number;
  }
}

export interface AskQuestionsJobParameters {
  /**
   * The Mux asset ID of the video to analyze.
   */
  asset_id: string;

  /**
   * One or more questions to ask about the video, up to 50. Each question can either
   * select from answer_options (defaults to yes/no) or, by setting free_form_reply:
   * true, receive a free-form prose answer.
   */
  questions: Array<AskQuestionsJobParameters.Question>;

  /**
   * BCP 47 language code of the caption source. An explicit language must match a
   * ready source exactly, including case; for example, en does not match en-US.
   * Translation target exclusion and track replacement instead compare base
   * languages case-insensitively. When omitted, automatic selection applies. Uses
   * the first ready subtitle in asset track order without English preference.
   * Audio-only assets with one ready text track lacking subtitle metadata can use
   * that legacy transcript.
   */
  language_code?: string;

  /**
   * Max character length for free-form answers, between 1 and 1000. Ignored unless
   * at least one question sets free_form_reply: true.
   */
  max_free_form_answer_length?: number;

  /**
   * Curated controls that optionally restrict question answering to an asset time
   * range.
   */
  output_steering?: AskQuestionsOutputSteering;
}

export namespace AskQuestionsJobParameters {
  export interface Question {
    /**
     * The question to ask about the video content. Maximum 600 characters.
     */
    question: string;

    /**
     * Allowed answer values for this question. Defaults to ["yes", "no"] when omitted
     * and free_form_reply is not true. Mutually exclusive with free_form_reply. Each
     * option is a short label of at most 150 characters.
     */
    answer_options?: Array<string>;

    /**
     * When true, the model replies with free-form prose instead of selecting from
     * answer_options. Mutually exclusive with answer_options. Treat the answer as
     * untrusted model output.
     */
    free_form_reply?: boolean;
  }
}

/**
 * Curated controls that optionally restrict question answering to an asset time
 * range.
 */
export interface AskQuestionsOutputSteering {
  /**
   * Optional media execution window in seconds on the original asset timeline. At
   * least one of start_time and end_time is required, and start_time must be less
   * than end_time. An end_time past the end of the media is clamped to it, and a
   * window that starts at or after the end of the media is rejected. Results remain
   * timestamped against the original media timeline.
   */
  scope?: JobsAPI.OutputSteeringScope;
}

export interface AskQuestionCreateParams {
  parameters: AskQuestionsJobParameters;

  /**
   * Arbitrary string stored with the job and returned in responses. Useful for
   * correlating jobs with your own systems.
   */
  passthrough?: string;
}

export declare namespace AskQuestions {
  export {
    type AskQuestionsJob as AskQuestionsJob,
    type AskQuestionsJobOutputs as AskQuestionsJobOutputs,
    type AskQuestionsJobParameters as AskQuestionsJobParameters,
    type AskQuestionsOutputSteering as AskQuestionsOutputSteering,
    type AskQuestionCreateParams as AskQuestionCreateParams,
  };
}
