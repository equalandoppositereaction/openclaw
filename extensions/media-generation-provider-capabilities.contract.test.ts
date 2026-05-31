import {
  expectExplicitMusicGenerationCapabilities,
  expectExplicitVideoGenerationCapabilities,
} from "openclaw/plugin-sdk/provider-test-contracts";
import { describe, it } from "vitest";

const VIDEO_PROVIDER_CAPABILITY_CASES = [
  ["alibaba", "./alibaba/video-generation-provider.js", "buildAlibabaVideoGenerationProvider"],
  ["byteplus", "./byteplus/video-generation-provider.js", "buildBytePlusVideoGenerationProvider"],
  ["comfy", "./comfy/video-generation-provider.js", "buildComfyVideoGenerationProvider"],
  [
    "deepinfra",
    "./deepinfra/video-generation-provider.js",
    "buildDeepInfraVideoGenerationProvider",
  ],
  ["fal", "./fal/video-generation-provider.js", "buildFalVideoGenerationProvider"],
  ["google", "./google/video-generation-provider.js", "buildGoogleVideoGenerationProvider"],
  ["minimax", "./minimax/video-generation-provider.js", "buildMinimaxVideoGenerationProvider"],
  ["openai", "./openai/video-generation-provider.js", "buildOpenAIVideoGenerationProvider"],
  [
    "openrouter",
    "./openrouter/video-generation-provider.js",
    "buildOpenRouterVideoGenerationProvider",
  ],
  ["pixverse", "./pixverse/video-generation-provider.js", "buildPixVerseVideoGenerationProvider"],
  ["qwen", "./qwen/video-generation-provider.js", "buildQwenVideoGenerationProvider"],
  ["runway", "./runway/video-generation-provider.js", "buildRunwayVideoGenerationProvider"],
  ["together", "./together/video-generation-provider.js", "buildTogetherVideoGenerationProvider"],
  ["vydra", "./vydra/video-generation-provider.js", "buildVydraVideoGenerationProvider"],
  ["xai", "./xai/video-generation-provider.js", "buildXaiVideoGenerationProvider"],
] as const;

const MUSIC_PROVIDER_CAPABILITY_CASES = [
  ["comfy", "./comfy/music-generation-provider.js", "buildComfyMusicGenerationProvider"],
  ["fal", "./fal/music-generation-provider.js", "buildFalMusicGenerationProvider"],
  ["google", "./google/music-generation-provider.js", "buildGoogleMusicGenerationProvider"],
  ["minimax", "./minimax/music-generation-provider.js", "buildMinimaxMusicGenerationProvider"],
  [
    "openrouter",
    "./openrouter/music-generation-provider.js",
    "buildOpenRouterMusicGenerationProvider",
  ],
] as const;

type VideoProvider = Parameters<typeof expectExplicitVideoGenerationCapabilities>[0];
type MusicProvider = Parameters<typeof expectExplicitMusicGenerationCapabilities>[0];

async function buildProvider<Provider>(modulePath: string, exportName: string): Promise<Provider> {
  const mod = (await import(modulePath)) as Record<string, unknown>;
  const build = mod[exportName];
  if (typeof build !== "function") {
    throw new Error(`expected provider builder export ${exportName}`);
  }
  return build() as Provider;
}

describe("bundled media-generation provider capability contracts", () => {
  it.each(VIDEO_PROVIDER_CAPABILITY_CASES)(
    "declares explicit video mode capabilities for %s",
    async (_name, modulePath, exportName) => {
      expectExplicitVideoGenerationCapabilities(
        await buildProvider<VideoProvider>(modulePath, exportName),
      );
    },
  );

  it.each(MUSIC_PROVIDER_CAPABILITY_CASES)(
    "declares explicit music mode capabilities for %s",
    async (_name, modulePath, exportName) => {
      expectExplicitMusicGenerationCapabilities(
        await buildProvider<MusicProvider>(modulePath, exportName),
      );
    },
  );
});
