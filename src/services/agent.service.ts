export class AgentService {
  testReply(input?: string): { ok: boolean; message: string } {
    const prompt = input?.trim() || 'No message provided';

    return {
      ok: true,
      message: `Agent test received: ${prompt}`
    };
  }
}

export const agentService = new AgentService();
