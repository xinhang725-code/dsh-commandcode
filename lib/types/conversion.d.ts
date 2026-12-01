/** Request history, durable images, provider replay and stream conversion. */
import { type Message as HistoryMessage, type ReplayEnvelope, type RequestMessage as Message, type GenerateOptions, type ImageAttachmentAccessResolver, type FinishReason, type StreamChunk, type TokenUsage } from '@deepseek-ai/dsh-llm';
import type { Api, AssistantMessage, Usage as PiUsage, Context as PiContext, AssistantMessageEvent } from './sdk-types.ts';
import { type ImageAttachmentRef, type AttachmentStore, type ImageRequestTarget } from '@deepseek-ai/dsh-attachment';
export type PiAiReplayBlock = {
    type: 'text';
    textSignature?: string;
} | {
    type: 'reasoning';
    thinkingSignature?: string;
    redacted?: boolean;
} | {
    type: 'tool-call';
    thoughtSignature?: string;
};
export interface PiAiReplayResponse {
    kind: 'pi-ai';
    version: 2;
    api: Api;
    provider: string;
    sdkProvider?: string;
    model: string;
    responseModel?: string;
    responseId?: string;
    providerThinkingLevel?: string;
    stopReason: AssistantMessage['stopReason'];
    usage?: Pick<PiUsage, 'input' | 'output' | 'cacheRead' | 'cacheWrite' | 'totalTokens'>;
    usageContext?: string;
}
export declare function piContextUsageKey(context: PiContext, provider: string, model: string): string;
export declare function toPiReplayState(message: AssistantMessage, requestedModel?: string, requestedProvider?: string, usageContext?: string): ReplayEnvelope;
export declare function toPiAssistant(message: HistoryMessage, onDegrade?: (reason: string) => void): AssistantMessage;
interface ImageProjectionPolicy {
    maxImages?: number;
    maxBytes?: number;
    byteLength: (ref: ImageAttachmentRef) => number;
    placeholder: (ref: ImageAttachmentRef) => string;
    exact: boolean;
}
export declare function projectRequestImages(messages: readonly Message[], policy: ImageProjectionPolicy): readonly Message[];
export interface PiImageRequestContext {
    attachments: AttachmentStore;
    resolveImageAccess: ImageAttachmentAccessResolver;
    maxImages?: number;
    maxRequestImageBytes?: number;
    requestImagePolicy?: PiImageRequestBudget;
}
export interface PiImageRequestBudget {
    maxPixels: number;
    maxBytes: number;
}
export type CompatibleImageRequestTarget = ImageRequestTarget & {
    maxBytes: number;
    maxImageBytes: number;
    imageTargetBytes: number;
};
export declare function requestImageTargetFor(ref: ImageAttachmentRef, budget: PiImageRequestBudget): CompatibleImageRequestTarget & PiImageRequestBudget;
export declare function toPiContext(options: GenerateOptions, images?: undefined, onReplayDegrade?: (reason: string) => void): PiContext;
export declare function toPiContext(options: GenerateOptions, images: PiImageRequestContext, onReplayDegrade?: (reason: string) => void): Promise<PiContext>;
export declare function mapUsage(usage: PiUsage): TokenUsage;
export declare function mapStopReason(message: AssistantMessage, contextWindow?: number, reservedMaxTokens?: number): FinishReason;
export declare function toStreamChunks(events: AsyncIterable<AssistantMessageEvent>, contextWindow?: number, callerSignal?: AbortSignal, requestedModel?: string, requestedProvider?: string, reservedMaxTokens?: number, usageContext?: string): AsyncGenerator<StreamChunk>;
export { DEFAULT_MAX_REQUEST_IMAGE_BYTES, DEFAULT_REQUEST_IMAGE_MAX_BYTES, DEFAULT_REQUEST_IMAGE_PIXEL_BUDGET, } from './contracts.ts';
