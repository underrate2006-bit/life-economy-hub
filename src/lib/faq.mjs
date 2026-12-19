// RULE-03: published answers use one polite Korean register (해요체).
export const faqHeading = /(?:\bFAQ\b|자주\s*묻는\s*질문|Q\s*[&＆]\s*A|질문\s*과\s*답변)/i;
export const rawQa = /^\s*[QA]\s*[.：:]\s*/i;

export function assertFaqItems(items, location = 'FAQ') {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error(location + ': FAQ requires at least one question/answer pair.');
  }
  for (const [index, item] of items.entries()) {
    const label = location + ' #' + (index + 1);
    if (!item || typeof item.question !== 'string' || !item.question.trim() ||
        typeof item.answer !== 'string' || !item.answer.trim()) {
      throw new Error(label + ': separate nonempty question and answer required.');
    }
    if (rawQa.test(item.question) || rawQa.test(item.answer) ||
        /\n\s*[QA]\s*[.：:]/i.test(item.answer)) {
      throw new Error(label + ': Q./A. labels belong to the shared FAQ component.');
    }
    // Split at sentence boundaries, not dots in decimal values or abbreviations.
    const sentences = item.answer.trim().split(/(?<=[.!?…])\s+|\n+/).filter(Boolean);
    for (const sentence of sentences) {
      if (!/요[.!?…]*$/.test(sentence.trim())) {
        throw new Error(label + ': answer must use 해요체 throughout (요/이에요/세요): ' + sentence);
      }
    }
  }
}
