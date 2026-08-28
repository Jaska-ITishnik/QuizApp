export function renderStatus(element, state, message = '') {
  if (message) {
    element.innerHTML = `<h2>Tekshiruv</h2><p>${message}</p>`;
    return;
  }
  const settings = state.settings;
  element.innerHTML = `<h2>Holat</h2><p>${state.quiz.length} ta mock savol tayyor. Mavzu: ${settings.topic}; daraja: ${settings.difficulty}; til: ${settings.language}.</p>`;
}
