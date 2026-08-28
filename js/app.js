import { getState, setQuiz, updateSettings } from './state.js';
import { generateQuiz } from './quiz-generator.js';
import { validateSettings } from './validation.js';
import { renderStatus } from './ui.js';

const form = document.querySelector('#quiz-form');
const statusElement = document.querySelector('#quiz-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const settings = {
    topic: formData.get('topic').trim(),
    difficulty: formData.get('difficulty'),
    questionCount: Number(formData.get('questionCount')),
    language: formData.get('language')
  };
  const errors = validateSettings(settings);
  if (errors.length > 0) {
    renderStatus(statusElement, getState(), errors.join(' '));
    return;
  }
  updateSettings(settings);
  setQuiz(generateQuiz(settings));
  renderStatus(statusElement, getState());
});
