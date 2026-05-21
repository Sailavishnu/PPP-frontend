import api from '../services/api';

export async function startInterview(mode, company) {
  const res = await api.post('/ai/interview/start', { mode, company });
  return res.data;
}

export async function sendAnswer(turns, currentAnswer, mode, company) {
  const res = await api.post('/ai/interview/answer', {
    turns,
    currentAnswer,
    mode,
    company,
  });
  return res.data;
}
