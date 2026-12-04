import { useState } from 'react';
import { generateQuiz, submitQuiz } from '../services/QuizService';

const SUBJECTS = ['Maths', 'Science', 'History'];
const DUMMY_QUIZ = [
  { q: '2 + 2 = ?', options: ['3', '4', '5', '6'], correct: 1 },
  { q: 'Water ka formula kya hai?', options: ['CO2', 'H2O', 'O2', 'NaCl'], correct: 1 },
  { q: 'India ki capital kya hai?', options: ['Mumbai', 'Delhi', 'Kolkata', 'Chennai'], correct: 1 },
];

export default function QuizPage() {
  const [subject, setSubject] = useState('Maths');
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState('');
  const [quizId, setQuizId] = useState(null);

  const handleStart = async () => {
    setStatus('Quiz ban raha hai...');
    setResult(null);
    setAnswers({});
    setIdx(0);
    try {
      const res = await generateQuiz(subject, 5);
      const data = res.data.questions || res.data.quiz?.questions || res.data || [];
      if (data.length > 0) {
        setQuestions(data);
        setQuizId(res.data.quizId || res.data._id || null);
        setStarted(true);
        setStatus('');
      } else {
        throw new Error('Empty');
      }
    } catch (err) {
      console.log('Quiz API fail, Dummy dikha raha hu:', err);
      setQuestions(DUMMY_QUIZ);
      setQuizId(null);
      setStarted(true);
      setStatus('Backend se Quiz nahi aaya - Dummy Quiz chal raha hai');
    }
  };

  const selectOption = (optIdx) => {
    setAnswers({ ...answers, [idx]: optIdx });
  };

  const handleSubmit = async () => {
    let score = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correct) score++;
    });
    setResult({ score, total: questions.length });

    // Backend ko bhi bhejo, fail ho to bhi result dikhao
    if (quizId) {
      try {
        await submitQuiz(quizId, answers);
      } catch (e) {
        console.log('Submit fail:', e);
      }
    }
  };

  if (!started) {
    return (
      <div className="card max-w-2xl mx-auto text-center">
        <h1 className="text-xl font-bold">Quiz</h1>
        <p className="text-sm text-gray-500 mt-1">Subject-wise Quiz - Uploaded subjects se</p>
        <div className="flex gap-2 justify-center mt-4">
          {SUBJECTS.map(s => (
            <button key={s} onClick={() => setSubject(s)} className={`card !py-2 !px-4 ${subject === s ? '!bg-black !text-white' : ''}`}>{s}</button>
          ))}
        </div>
        <button className="btn-primary mt-6" onClick={handleStart}>Quiz Start Karo - {subject}</button>
        {status && <p className="mt-3 text-sm">{status}</p>}
      </div>
    );
  }

  if (result) {
    return (
      <div className="card max-w-2xl mx-auto">
        <h1 className="text-xl font-bold text-center">Result: {result.score} / {result.total} ✅</h1>
        <div className="mt-4 space-y-3">
          {questions.map((q, i) => (
            <div key={i} className="card">
              <p className="font-medium">{i + 1}. {q.q}</p>
              <p className="text-sm mt-1">Tera answer: {q.options[answers[i]] || 'Not answered'} {answers[i] === q.correct ? '✅' : '❌'}</p>
              {answers[i] !== q.correct && <p className="text-sm text-green-600">Correct: {q.options[q.correct]}</p>}
            </div>
          ))}
        </div>
        <button className="btn-primary w-full mt-4" onClick={() => { setStarted(false); setResult(null); }}>Dobara Quiz Do</button>
      </div>
    );
  }

  const q = questions[idx];

  return (
    <div className="card max-w-2xl mx-auto">
      <p className="text-sm text-gray-500">{subject} - Question {idx + 1} / {questions.length}</p>
      <h2 className="font-semibold text-lg mt-2">{q?.q}</h2>
      <div className="space-y-2 mt-4">
        {q?.options?.map((o, i) => (
          <button key={i} onClick={() => selectOption(i)} className={`w-full text-left p-3 rounded-xl border ${answers[idx] === i ? 'bg-black text-white' : 'bg-white'}`}>{o}</button>
        ))}
      </div>
      {status && <p className="mt-3 text-sm text-center">{status}</p>}
      <div className="flex justify-between mt-6">
        <button className="card !py-2" onClick={() => setIdx(Math.max(0, idx - 1))}>← Previous</button>
        {idx === questions.length - 1 ? (
          <button className="btn-primary !py-2" onClick={handleSubmit}>Submit</button>
        ) : (
          <button className="card !py-2" onClick={() => setIdx(idx + 1)}>Next →</button>
        )}
      </div>
    </div>
  );
}