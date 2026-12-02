export interface Structure {
  id: string; name: string; category: string; kind: string; summary: string; aliases: string[];
  concept: string; scenarios: string[]; declaration: string;
  apis: {name: string; description: string; complexity: string}[];
  code: string; pitfalls: string[]; problems: number[];
}
export interface Algorithm {
  id: string; name: string; category: string; summary: string; aliases: string[];
  scenarios: string[]; steps: string[]; code: string; time: string; space: string;
  problems: number[]; structures: string[];
}
export interface Problem {
  id: number; name: string; category: string; difficulty: '简单'|'中等'|'困难';
  structures: string[]; stl: string[]; algorithms: string[]; techniques?: string[]; slug: string;
}
