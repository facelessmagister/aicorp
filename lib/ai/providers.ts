import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from 'ai';
import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { isTestEnvironment } from '../constants';

// Create OpenRouter instance with API key
const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

// Fallback model configuration
const FALLBACK_MODEL = 'z-ai/glm-4.5v';

// Create model with fallback capability
const createModelWithFallback = (modelId: string) => {
  const primaryModel = openrouter(modelId);
  const fallbackModel = openrouter(FALLBACK_MODEL);
  
  return {
    ...primaryModel,
    async doGenerate(options: any) {
      try {
        return await primaryModel.doGenerate(options);
      } catch (error) {
        console.warn(`Model ${modelId} failed, falling back to ${FALLBACK_MODEL}:`, error);
        return await fallbackModel.doGenerate(options);
      }
    },
    async doStream(options: any) {
      try {
        return await primaryModel.doStream(options);
      } catch (error) {
        console.warn(`Model ${modelId} failed, falling back to ${FALLBACK_MODEL}:`, error);
        return await fallbackModel.doStream(options);
      }
    },
  };
};

export const myProvider = isTestEnvironment
  ? (() => {
      const {
        artifactModel,
        chatModel,
        reasoningModel,
        titleModel,
      } = require('./models.mock');
      return customProvider({
        languageModels: {
          'chat-model': chatModel,
          'chat-model-reasoning': reasoningModel,
          'title-model': titleModel,
          'artifact-model': artifactModel,
          'deepseek-chat': chatModel,
          'openai-gpt-oss': chatModel,
          'z-ai-glm': chatModel,
        },
      });
    })()
  : customProvider({
      languageModels: {
        'chat-model': createModelWithFallback('z-ai/glm-4.5v'),
        'chat-model-reasoning': wrapLanguageModel({
          model: createModelWithFallback('z-ai/glm-4.5v'),
          middleware: extractReasoningMiddleware({ tagName: 'think' }),
        }),
        'title-model': createModelWithFallback('z-ai/glm-4.5v'),
        'artifact-model': createModelWithFallback('z-ai/glm-4.5v'),
        // Additional model choices for chat selection
        'deepseek-chat': createModelWithFallback('deepseek/deepseek-chat-v3.1'),
        'openai-gpt-oss': createModelWithFallback('openai/gpt-oss-120b'),
        'z-ai-glm': createModelWithFallback('z-ai/glm-4.5'),
      },
    });
