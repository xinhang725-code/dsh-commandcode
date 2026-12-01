/** Proxy and HTTP transport, cancellation, bounded reads and redacted Command Code errors. */
import { buildConnector } from 'undici';
/** Cancel a wait even when an external service does not observe its signal. */
export declare function waitWithSignal<T>(work: () => PromiseLike<T>, signal?: AbortSignal): Promise<T>;
/**
 * Strip brackets around IPv6 literal proxy hostnames before `net.connect`
 * (works around undici Socks5ProxyAgent forwarding `[::1]` verbatim).
 */
export declare function bareHostConnector(connector: buildConnector.connector): buildConnector.connector;
/** Per-mount transport. Fetch closures retain their address across settings changes. */
export declare class ProxyTransport {
    private current;
    private readonly retired;
    private disposed;
    forProxy(raw?: string): typeof globalThis.fetch | undefined;
    private retire;
    dispose(): Promise<void>;
}
/** Describe transport failures without echoing credentials or upstream response text. */
export declare function transportFailure(error: unknown): string;
/** Keep the endpoint useful in diagnostics without user information or query secrets. */
export declare function diagnosticURL(raw: string): string;
/** The caller's signal covers both attempts, the retry delay, and all response reads. */
export declare function fetchJsonResponse(url: string, init: RequestInit, maxBytes: number, encoding?: 'identity' | 'gzip', fetcher?: typeof globalThis.fetch, readError?: (response: Response) => Promise<unknown>): Promise<{
    response: Response;
    body: unknown;
}>;
export declare function readJsonResponse(response: Response, maxBytes: number, options?: {
    gzip?: boolean;
    signal?: AbortSignal | null;
}): Promise<unknown>;
interface GatewayContextBudget {
    contextWindow?: number;
    maxTokens?: number;
    estimatedContextTokens?: number;
}
/**
 * Classify Command Code Provider API error envelopes (OpenAI & Anthropic shapes)
 * including `unsupported_model`, `upgrade_required`, `model_region_unavailable`,
 * `content_policy_refused`, `upstream_refused`, `request_too_large` (413 32MiB),
 * `cmd_zdr_no_providers` (422), `rate_limit_error`, `overloaded_error`, and 502/5xx.
 */
export declare function classifyGatewayError(status: number, body: string, fallback: string, budget?: GatewayContextBudget): string;
export declare class GatewayDiagnostics {
    private readonly options;
    private retryAt;
    private transportFailed;
    private evidence;
    private code;
    private readonly secrets;
    constructor(options: GatewayContextBudget & {
        provider: string;
        model: string;
        apiKey: string;
        proxyURL?: string;
        fetch?: typeof globalThis.fetch;
        free?: boolean;
    });
    private redact;
    readonly fetch: typeof globalThis.fetch;
    failureCode(fallback: string): Promise<string>;
    retryDeadline(): number | undefined;
    failureMessage(original: string): Promise<string>;
}
interface UsageErrorOptions {
    apiKey: string;
    baseURL: string;
    proxyURL: string;
    signal: AbortSignal;
}
export declare function readUsageError(response: Response, options: UsageErrorOptions): Promise<string | undefined>;
export {};
