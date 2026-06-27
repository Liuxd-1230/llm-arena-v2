import { LONG_DOCS } from '../../data/longcontext';

// Map question names to document keys
const QUESTION_TO_DOC: Record<string, string> = {
  '信息提取': 'doc_python',
  '长文总结': 'doc_microservices',
  '矛盾检测': 'doc_ceo_combined',
  '跨文档综合投资建议': 'investment_bundle',
};

export function getLongDocForQuestion(questionName: string): string | null {
  const docKey = QUESTION_TO_DOC[questionName];
  if (!docKey) return null;

  // For investment_bundle, combine multiple docs
  if (docKey === 'investment_bundle') {
    const docs = Object.entries(LONG_DOCS)
      .filter(
        ([key]) =>
          key !== 'doc_python' &&
          key !== 'doc_microservices' &&
          key !== 'doc_ceo_jan' &&
          key !== 'doc_ceo_jun'
      )
      .map(([, doc]) => doc.content);
    return docs.join('\n\n---\n\n');
  }

  // For contradiction detection, combine both CEO speeches
  if (docKey === 'doc_ceo_combined') {
    return (
      LONG_DOCS.doc_ceo_jan.content +
      '\n\n---\n\n' +
      LONG_DOCS.doc_ceo_jun.content
    );
  }

  return (LONG_DOCS as Record<string, { content: string }>)[docKey]?.content || null;
}

export function buildFullPrompt(
  questionPrompt: string,
  questionName: string
): string {
  const doc = getLongDocForQuestion(questionName);
  if (!doc) return questionPrompt;
  return `${questionPrompt}\n\n---\n\n以下是需要阅读的文档：\n\n${doc}`;
}
