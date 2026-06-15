import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckSquare } from 'lucide-react';
import { useCardAnimate } from '../../hooks/useCardAnimate';

// Subject Test Components & Data
import SubjectTestConfig  from '../../components/subjects/SubjectTestConfig';
import SubjectTestSession from '../../components/subjects/SubjectTestSession';
import SubjectTestResult  from '../../components/subjects/SubjectTestResult';
import { useSubjectStore } from '../../store/subjectStore';
import { getTopicById as getSubjectTopicById } from '../../data/subjects/topics';

// Aptitude Test Components & Data
import AptitudeTestConfig  from '../../components/aptitude/TestConfig';
import AptitudeTestSession from '../../components/aptitude/TestSession';
import AptitudeTestResult  from '../../components/aptitude/TestResult';
import { useAptitudeStore } from '../../store/aptitudeStore';
import { getTopicById as getAptitudeTopicById } from '../../data/aptitude/topics';

// Interview Test Components & Data
import InterviewTestConfig  from '../../components/interview/InterviewTestConfig';
import InterviewTestSession from '../../components/interview/InterviewTestSession';
import InterviewTestResult  from '../../components/interview/InterviewTestResult';
import { useInterviewStore } from '../../store/interviewStore';
import { getInterviewTopicById } from '../../data/interview/topics';

export default function TakeTest() {
  const [searchParams] = useSearchParams();
  const animRef = useCardAnimate();

  // Category: 'subject', 'aptitude', 'interview'
  const initialCategory = searchParams.get('category') || 'subject';
  const [category, setCategory] = useState(initialCategory);

  // View: 'config', 'session', 'result'
  const [view, setView] = useState('config');
  
  const [testConfig, setTestConfig] = useState(null);
  const [testAnswers, setTestAnswers] = useState([]);
  const [savedResult, setSavedResult] = useState(null);

  // Stores
  const addSubjectResult = useSubjectStore(s => s.addResult);
  const addAptitudeResult = useAptitudeStore(s => s.addResult);
  const addInterviewResult = useInterviewStore(s => s.addResult);

  const handleStartTest = (config) => {
    setTestConfig(config);
    setTestAnswers([]);
    setSavedResult(null);
    setView('session');
    window.scrollTo(0, 0);
  };

  const handleTestComplete = async (answers) => {
    setTestAnswers(answers);
    const correctCount  = answers.filter(a => a.isCorrect).length;
    const wrongCount    = answers.filter(a => !a.isCorrect && !a.timedOut).length;
    const timedOutCount = answers.filter(a => a.timedOut).length;
    const score         = Math.round((correctCount / answers.length) * 100);
    const totalTimeSec  = answers.reduce((sum, a) => sum + (a.timeTakenSec ?? 0), 0);

    let result;
    if (category === 'subject') {
      const topicLabels = testConfig.selectedTopics.map(id => getSubjectTopicById(id)?.label ?? id);
      const areaIds     = [...new Set(testConfig.selectedTopics.map(id => getSubjectTopicById(id)?.areaId).filter(Boolean))];
      result = await addSubjectResult({
        config: { ...testConfig, topicLabels, areaIds },
        attempts: answers.map(a => ({
          questionId:     a.questionId,
          topicId:        a.topicId,
          topicLabel:     a.topicLabel,
          areaId:         a.areaId,
          difficulty:     a.difficulty,
          selectedOption: a.selectedOption,
          correctOption:  a.correctOption,
          isCorrect:      a.isCorrect,
          timedOut:       a.timedOut,
          timeTakenSec:   a.timeTakenSec,
        })),
        totalQuestions: answers.length,
        correctCount,
        wrongCount,
        timedOutCount,
        score,
        totalTimeSec,
      });
    } else if (category === 'aptitude') {
      const topicLabels = testConfig.selectedTopics.map(id => getAptitudeTopicById(id)?.label ?? id);
      const areaIds     = [...new Set(testConfig.selectedTopics.map(id => getAptitudeTopicById(id)?.areaId).filter(Boolean))];
      result = await addAptitudeResult({
        config: { ...testConfig, topicLabels, areaIds },
        attempts: answers.map(a => ({
          questionId:     a.questionId,
          topicId:        a.topicId,
          topicLabel:     a.topicLabel,
          areaId:         a.areaId,
          difficulty:     a.difficulty,
          selectedOption: a.selectedOption,
          correctOption:  a.correctOption,
          isCorrect:      a.isCorrect,
          timedOut:       a.timedOut,
          timeTakenSec:   a.timeTakenSec,
        })),
        totalQuestions: answers.length,
        correctCount,
        wrongCount,
        timedOutCount,
        score,
        totalTimeSec,
      });
    } else if (category === 'interview') {
      const topicLabels = testConfig.selectedTopics.map(id => getInterviewTopicById(id)?.label ?? id);
      const areaIds     = [...new Set(testConfig.selectedTopics.map(id => getInterviewTopicById(id)?.areaId).filter(Boolean))];
      result = await addInterviewResult({
        config: { ...testConfig, topicLabels, areaIds },
        attempts: answers.map(a => ({
          questionId:     a.questionId,
          topicId:        a.topicId,
          areaId:         a.areaId,
          difficulty:     a.difficulty,
          type:           a.type,
          selectedOption: a.selectedOption,
          correctOption:  a.correctOption,
          isCorrect:      a.isCorrect,
          timedOut:       a.timedOut,
          timeTakenSec:   a.timeTakenSec,
        })),
        totalQuestions: answers.length,
        correctCount,
        wrongCount,
        timedOutCount,
        score,
        totalTimeSec,
      });
    }

    setSavedResult(result);
    setView('result');
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setView('config');
    setTestConfig(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="space-y-6" ref={animRef}>
      {/* Top bar */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-500">
            <CheckSquare size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">
              {view === 'config' ? 'Take a Test' :
               view === 'session' ? 'Test in Progress' :
               'Test Result'}
            </h1>
            <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-0.5">
              {view === 'config' ? 'Select a category to customize and start your practice test' :
               view === 'session' ? 'Answer each question before time runs out' :
               'Review your performance and explanations'}
            </p>
          </div>
        </div>
      </div>

      {/* Category Filter (only visible in config mode) */}
      {view === 'config' && (
        <div className="flex bg-[#F8F9FC] dark:bg-[#13151E] border border-[#E2E6F0] dark:border-[#272A38] rounded-xl p-1 max-w-md">
          {[
            { id: 'subject', label: 'Subjects' },
            { id: 'aptitude', label: 'Aptitude' },
            { id: 'interview', label: 'Interview' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setCategory(tab.id);
                setTestConfig(null);
              }}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                category === tab.id
                  ? 'bg-white dark:bg-[#1e2340] text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-[#3d4468] dark:text-[#8890A8] hover:text-[#07090f] dark:hover:text-[#F0F2FF]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Test Rendering */}
      {category === 'subject' && (
        <>
          {view === 'config' && <SubjectTestConfig onStartTest={handleStartTest} onBack={() => {}} />}
          {view === 'session' && testConfig && <SubjectTestSession config={testConfig} onComplete={handleTestComplete} />}
          {view === 'result' && testAnswers.length > 0 && <SubjectTestResult answers={testAnswers} config={testConfig} savedResult={savedResult} onRetake={() => handleStartTest(testConfig)} onGoHome={goHome} />}
        </>
      )}

      {category === 'aptitude' && (
        <>
          {view === 'config' && <AptitudeTestConfig onStartTest={handleStartTest} onBack={() => {}} />}
          {view === 'session' && testConfig && <AptitudeTestSession config={testConfig} onComplete={handleTestComplete} />}
          {view === 'result' && testAnswers.length > 0 && <AptitudeTestResult answers={testAnswers} config={testConfig} savedResult={savedResult} onRetake={() => handleStartTest(testConfig)} onGoHome={goHome} />}
        </>
      )}

      {category === 'interview' && (
        <>
          {view === 'config' && <InterviewTestConfig onStartTest={handleStartTest} onBack={() => {}} />}
          {view === 'session' && testConfig && <InterviewTestSession config={testConfig} onComplete={handleTestComplete} />}
          {view === 'result' && testAnswers.length > 0 && <InterviewTestResult answers={testAnswers} config={testConfig} savedResult={savedResult} onRetake={() => handleStartTest(testConfig)} onGoHome={goHome} />}
        </>
      )}
    </div>
  );
}
