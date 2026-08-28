const state = {
  settings: {
    topic: 'html',
    difficulty: 'easy',
    questionCount: 3,
    language: 'uz'
  },
  quiz: [],
  status: 'idle'
};

export function getState() {
  return state;
}

export function updateSettings(settings) {
  state.settings = { ...state.settings, ...settings };
}

export function setQuiz(quiz) {
  state.quiz = quiz;
  state.status = 'ready';
}
