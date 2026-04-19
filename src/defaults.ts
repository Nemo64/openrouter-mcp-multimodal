export interface Defaults {
  chatModel: string;
  imageAnalysisModel: string;
  audioAnalysisModel: string;
  imageGenerationModel: string;
  audioGenerationModel: string;
  audioVoice: string;
  audioFormat: string;
}

const HARDCODED = {
  chat: 'nvidia/nemotron-nano-12b-v2-vl:free',
  audioAnalysis: 'google/gemini-2.5-flash',
  imageGeneration: 'google/gemini-2.5-flash-image',
  audioGeneration: 'openai/gpt-audio',
  audioVoice: 'alloy',
  audioFormat: 'pcm16',
} as const;

export function loadDefaults(env: NodeJS.ProcessEnv = process.env): Defaults {
  const generalDefault = env.OPENROUTER_DEFAULT_MODEL || env.DEFAULT_MODEL || HARDCODED.chat;

  return {
    chatModel: generalDefault,
    imageAnalysisModel: env.OPENROUTER_IMAGE_ANALYSIS_MODEL || generalDefault,
    audioAnalysisModel: env.OPENROUTER_AUDIO_ANALYSIS_MODEL || HARDCODED.audioAnalysis,
    imageGenerationModel: env.OPENROUTER_IMAGE_GENERATION_MODEL || HARDCODED.imageGeneration,
    audioGenerationModel: env.OPENROUTER_AUDIO_GENERATION_MODEL || HARDCODED.audioGeneration,
    audioVoice: env.OPENROUTER_AUDIO_VOICE || HARDCODED.audioVoice,
    audioFormat: env.OPENROUTER_AUDIO_FORMAT || HARDCODED.audioFormat,
  };
}
