export function validateSettings(settings) {
  const errors = [];
  if (!settings.topic) errors.push('Mavzuni tanlang.');
  if (!settings.difficulty) errors.push('Qiyinlik darajasini tanlang.');
  if (![5, 10, 15].includes(settings.questionCount)) {
    errors.push('Savollar soni 5, 10 yoki 15 bo\'lishi kerak.');
  }
  if (!settings.language) errors.push('Tilni tanlang.');
  return errors;
}
