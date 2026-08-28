const questionBank = {
  html: [
    { difficulty: 'easy', question: 'HTML nimani belgilaydi?', answer: 'Sahifa tuzilmasini' },
    { difficulty: 'medium', question: 'Semantik elementga misol qaysi?', answer: '<article>' },
    { difficulty: 'hard', question: 'Formadagi label nimaga bog\'lanadi?', answer: 'Input id qiymatiga' }
  ],
  css: [
    { difficulty: 'easy', question: 'CSS nimani boshqaradi?', answer: 'Sahifa ko\'rinishini' },
    { difficulty: 'medium', question: 'Flex konteyner qaysi xususiyat bilan yoqiladi?', answer: 'display: flex' },
    { difficulty: 'hard', question: 'CSS o\'zgaruvchisi qanday belgilanadi?', answer: '--variable-name' }
  ],
  javascript: [
    { difficulty: 'easy', question: 'JavaScript nima uchun ishlatiladi?', answer: 'Interaktivlik uchun' },
    { difficulty: 'medium', question: 'const o\'zgaruvchisi qayta tayinlanadimi?', answer: 'Yo\'q' },
    { difficulty: 'hard', question: 'Modul eksporti uchun qaysi keyword ishlatiladi?', answer: 'export' }
  ]
};

export function generateQuiz({ topic, difficulty, questionCount }) {
  const questions = questionBank[topic] ?? [];
  const matchingQuestions = questions.filter((item) => item.difficulty === difficulty);
  return matchingQuestions.slice(0, questionCount);
}
