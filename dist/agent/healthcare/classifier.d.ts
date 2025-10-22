import { TopicKey } from './knowledgeBase';
export interface ClassificationResult {
    topic: TopicKey | null;
    confidence: number;
    matchedTerms: string[];
}
export declare function classifyUserText(text: string): ClassificationResult;
