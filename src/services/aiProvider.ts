import { AIProviderConfig, GenerationResult, Locale, ToolId } from '../types/studio';

export interface OptionalAIResponse {
  handled: boolean;
  result?: GenerationResult;
  fallbackReason?: string;
}

/**
 * Optional AI Provider Interface.
 *
 * Designed strictly for zero-key-in-frontend security:
 * - When `config.mode === 'local-only'` or `config.endpointUrl` is blank,
 *   returns `{ handled: false }` immediately so local tools run with zero network calls.
 * - When configured with a server/serverless endpoint (e.g. `/.netlify/functions/ai-generate`),
 *   forwards the payload to that endpoint and gracefully falls back to the local
 *   template engine on timeout, quota exhaustion, or network error.
 */
export async function tryOptionalAIProvider(
  config: AIProviderConfig,
  toolId: ToolId,
  inputs: Record<string, string | number | boolean>,
  outputLocale: Locale
): Promise<OptionalAIResponse> {
  if (config.mode !== 'serverless-proxy') {
    return { handled: false };
  }

  const endpoint = config.endpointUrl.trim();
  if (!endpoint) {
    return { handled: false, fallbackReason: 'No serverless endpoint configured.' };
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        toolId,
        inputs,
        locale: outputLocale,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        handled: false,
        fallbackReason: `Endpoint returned HTTP ${response.status}; switched to local engine.`,
      };
    }

    const data = (await response.json()) as Partial<GenerationResult>;
    if (!data || !Array.isArray(data.blocks) || typeof data.rawText !== 'string') {
      return {
        handled: false,
        fallbackReason: 'Invalid response schema from endpoint; switched to local engine.',
      };
    }

    return {
      handled: true,
      result: {
        title: data.title || 'AI Output',
        blocks: data.blocks,
        rawText: data.rawText,
        csvRows: data.csvRows,
        engineUsed: 'remote-ai',
        note: config.providerLabel,
      },
    };
  } catch {
    return {
      handled: false,
      fallbackReason: 'Remote endpoint unavailable; switched to local engine.',
    };
  } finally {
    window.clearTimeout(timeout);
  }
}
