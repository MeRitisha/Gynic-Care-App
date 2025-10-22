import { AgentConfig, AgentResponse } from './types';
export declare class WomensHealthAgent {
    private readonly config;
    constructor(config?: AgentConfig);
    respond(userText: string): AgentResponse;
}
