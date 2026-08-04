const KIE_BASE = "https://api.kie.ai";

interface KIEResponse {
  code: number;
  msg: string;
  data?: {
    taskId: string;
    credits?: number;
  };
}

interface KIEResult {
  code: number;
  msg: string;
  data?: {
    taskId: string;
    model: string;
    state: "PENDING" | "RUNNING" | "SUCCESS" | "FAILED" | string;
    progress?: number;
    resultJson?: string;
  };
}

const MODELS = {
  "gpt-image-2": "gpt-image-2-text-to-image",
  "nano-banana-2": "nanobanana-2-text-to-image",
  "nano-banana-pro": "google/nano-banana-pro-text-to-image",
  "seedream-5-pro": "seedream/5-pro-text-to-image",
} as const;

export type ModelKey = keyof typeof MODELS;

function getModelName(model: ModelKey): string {
  return MODELS[model];
}

export async function createImageTask(
  model: ModelKey,
  prompt: string,
  options?: {
    aspectRatio?: string;
    resolution?: "1K" | "2K" | "4K";
  }
): Promise<{ taskId: string; credits?: number }> {
  const apiKey = process.env.KIE_API_KEY;
  if (!apiKey) throw new Error("KIE_API_KEY not set in environment");

  const body: Record<string, unknown> = {
    model: getModelName(model),
    input: {
      prompt,
      aspect_ratio: options?.aspectRatio || "16:9",
      resolution: options?.resolution || "1K",
    },
  };

  const res = await fetch(`${KIE_BASE}/api/v1/jobs/createTask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  const json: KIEResponse = await res.json();
  if (json.code !== 200 || !json.data?.taskId) {
    const errors: Record<number, string> = {
      401: "Authentication failed",
      402: "Insufficient credits",
      422: "Validation error",
      429: "Rate limited",
      433: "Daily limit exceeded",
      500: "Server error",
    };
    throw new Error(`KIE error ${json.code}: ${errors[json.code] || json.msg}`);
  }

  return { taskId: json.data.taskId, credits: json.data.credits };
}

export async function getTaskResult(taskId: string) {
  const apiKey = process.env.KIE_API_KEY;
  if (!apiKey) throw new Error("KIE_API_KEY not set");

  const res = await fetch(
    `${KIE_BASE}/api/v1/jobs/recordInfo?taskId=${taskId}`,
    { headers: { Authorization: `Bearer ${apiKey}` } }
  );

  const json: KIEResult = await res.json();
  if (json.code !== 200) {
    throw new Error(`KIE query failed: ${json.msg} (${json.code})`);
  }

  return json.data;
}

function extractImageUrls(resultJson: string): string[] {
  try {
    const parsed = JSON.parse(resultJson);
    if (Array.isArray(parsed.resultUrls)) return parsed.resultUrls;
    if (typeof parsed.resultUrls === "string") return [parsed.resultUrls];
    if (parsed.url) return [parsed.url];
    return [];
  } catch {
    return [];
  }
}

export async function pollForImage(
  taskId: string,
  maxWaitMs = 120_000
): Promise<string> {
  const start = Date.now();

  while (Date.now() - start < maxWaitMs) {
    const result = await getTaskResult(taskId);
    if (!result) throw new Error("No result data");

    if (result.state === "SUCCESS" || result.state === "success") {
      const urls = extractImageUrls(result.resultJson || "");
      if (urls.length > 0) return urls[0];
      throw new Error("Success but no image URL in resultJson");
    }

    if (result.state === "FAILED" || result.state === "failed") {
      throw new Error(`Task failed after ${Date.now() - start}ms`);
    }

    await new Promise((r) => setTimeout(r, 2000));
  }

  throw new Error(`Task timed out after ${maxWaitMs}ms`);
}

export async function generateImage(
  model: ModelKey,
  prompt: string,
  options?: { aspectRatio?: string; resolution?: "1K" | "2K" | "4K" },
  maxWaitMs = 120_000
): Promise<string> {
  const { taskId } = await createImageTask(model, prompt, options);
  return pollForImage(taskId, maxWaitMs);
}

export async function checkCredits(): Promise<number> {
  const apiKey = process.env.KIE_API_KEY;
  if (!apiKey) return 0;

  const res = await fetch(`${KIE_BASE}/api/v1/chat/credit`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });

  const json = await res.json();
  return json?.data?.credits || 0;
}
