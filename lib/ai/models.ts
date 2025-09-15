export const DEFAULT_CHAT_MODEL: string = 'chat-model';

export interface ChatModel {
  id: string;
  name: string;
  description: string;
}

export const chatModels: Array<ChatModel> = [
  {
    id: 'chat-model',
    name: 'GLM-4.5V (Default)',
    description: 'Advanced multimodal model with vision, text capabilities and tool use',
  },
  {
    id: 'deepseek-chat',
    name: 'DeepSeek Chat V3.1',
    description: 'High-performance reasoning model with advanced tool use capabilities',
  },
  {
    id: 'openai-gpt-oss',
    name: 'GPT OSS 120B',
    description: 'Large-scale open-source model with comprehensive tool support',
  },
  {
    id: 'z-ai-glm',
    name: 'GLM-4.5',
    description: 'Efficient model with strong tool use and reasoning capabilities',
  },
  {
    id: 'chat-model-reasoning',
    name: 'GLM-4.5V Reasoning',
    description: 'Uses advanced chain-of-thought reasoning for complex problems',
  },
];
