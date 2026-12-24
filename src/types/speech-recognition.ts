/**
 * SpeechRecognition type declarations — MediMind
 * Web Speech API types not included in TypeScript's default DOM lib.
 * MM-prefixed to avoid conflicts with browser DOM lib types.
 */

export interface MMSpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

export interface MMSpeechRecognitionResult {
  readonly length: number;
  item(index: number): MMSpeechRecognitionAlternative;
  readonly [index: number]: MMSpeechRecognitionAlternative;
  isFinal: boolean;
}

export interface MMSpeechRecognitionResultList {
  readonly length: number;
  item(index: number): MMSpeechRecognitionResult;
  readonly [index: number]: MMSpeechRecognitionResult;
}

export interface MMSpeechRecognitionEvent {
  readonly resultIndex: number;
  readonly results: MMSpeechRecognitionResultList;
}

export interface MMSpeechRecognitionErrorEvent {
  error: string;
  message: string;
}

export interface MMSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: MMSpeechRecognitionEvent) => void) | null;
  onerror: ((event: MMSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

export interface MMSpeechRecognitionStatic {
  new (): MMSpeechRecognition;
  prototype: MMSpeechRecognition;
}
