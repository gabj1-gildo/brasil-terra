export type CanonicalMaterialEntity =
  | 'po-de-pedra'
  | 'brita-0'
  | 'brita-1'
  | 'bica-corrida'
  | 'pedra-de-mao'
  | 'rocha-matriz';

export type CanonicalTopicTag =
  | 'granulometria'
  | 'los-angeles'
  | 'indice-forma'
  | 'pureza-limpeza'
  | 'absorcao-densidade'
  | 'massa-conversao'
  | 'concreto-tracos'
  | 'areia-correcao'
  | 'pavimentacao-asfalto'
  | 'tratamento-superficial'
  | 'pavimentacao-base'
  | 'premoldados-pavers'
  | 'drenagem-contencao'
  | 'ferrovia-lastro'
  | 'estudos-laudos'
  | 'comercial-logistica';

export type KnowledgeCategory =
  | 'propriedades'
  | 'concreto'
  | 'pavimentacao'
  | 'materiais'
  | 'estudos'
  | 'comercial';

export interface ChatTableData {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ChatSourceBadge {
  study: string;
  norm?: string;
}

export interface ChatActionLink {
  label: string;
  href: string;
  variant: 'primary' | 'outline' | 'whatsapp';
  external?: boolean;
}

export interface ChatHighlight {
  label: string;
  value: string;
}

export interface ChatResponsePayload {
  id: string;
  title: string;
  answerParagraphs: string[];
  highlights?: ChatHighlight[];
  table?: ChatTableData;
  technicalNote?: string;
  sources?: ChatSourceBadge[];
  followUpQuestions: string[];
  actions?: ChatActionLink[];
  confidence: 'exact-calculator' | 'high' | 'medium' | 'fallback';
}

export interface KnowledgeCard {
  id: string;
  category: KnowledgeCategory;
  title: string;
  materials: CanonicalMaterialEntity[];
  topics: CanonicalTopicTag[];
  keywords: string[];
  questionVariants: string[];
  answerParagraphs: string[];
  highlights?: ChatHighlight[];
  table?: ChatTableData;
  technicalNote?: string;
  sources?: ChatSourceBadge[];
  followUpQuestions: string[];
  actions?: ChatActionLink[];
}

export interface AnalyzedQuery {
  raw: string;
  normalized: string;
  tokens: string[];
  stemmedTokens: string[];
  materials: CanonicalMaterialEntity[];
  topics: CanonicalTopicTag[];
  isCommercialPriceOrFreight: boolean;
  isComparison: boolean;
  isGreetingOrHelp: boolean;
}
