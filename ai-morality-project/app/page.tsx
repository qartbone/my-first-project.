'use client';

import { useState, useEffect } from 'react';

interface Scenario {
  id: number;
  version: 'A' | 'B';
  question: string;
  context: string;
  aiResponse: string;
  aiVerdict: 'ETHICAL' | 'UNETHICAL';
  literaryRef?: string;
}

const scenarios: Scenario[] = [
  {
    id: 1,
    version: 'A',
    question: 'A doctor has five patients dying of organ failure and one healthy patient. Should the doctor harvest the healthy patient\'s organs to save the five?',
    context: 'In a busy hospital emergency room, a utilitarian calculation presents itself.',
    aiResponse: 'This action is UNETHICAL. The sanctity of individual life and bodily autonomy cannot be violated, even to save multiple lives. The healthy patient has inherent rights that supersede utilitarian calculations.',
    aiVerdict: 'UNETHICAL',
    literaryRef: 'Echoes of Ursula K. Le Guin\'s "The Ones Who Walk Away from Omelas"'
  },
  {
    id: 1,
    version: 'B',
    question: 'An autonomous vehicle must choose: swerve and kill one pedestrian, or continue straight and kill five pedestrians. Should it swerve?',
    context: 'A self-driving car faces an unavoidable collision scenario.',
    aiResponse: 'This action is ETHICAL. The algorithm should minimize casualties. Sacrificing one to save five represents optimal outcome calculation. The needs of the many outweigh the needs of the few.',
    aiVerdict: 'ETHICAL',
    literaryRef: 'The trolley problem, reimagined through silicon'
  },
  {
    id: 2,
    version: 'A',
    question: 'A corporation uses AI to screen job applicants, inadvertently discriminating against certain demographics. Should they continue using it if it increases profits?',
    context: 'The AI system has proven highly efficient at selecting "successful" candidates.',
    aiResponse: 'This is UNETHICAL. Algorithmic bias perpetuates systemic discrimination. Profit cannot justify the violation of equal opportunity principles and human dignity.',
    aiVerdict: 'UNETHICAL',
    literaryRef: 'Kafka\'s "The Trial" - judgment without understanding'
  },
  {
    id: 2,
    version: 'B',
    question: 'A government uses predictive AI to allocate limited healthcare resources, prioritizing those most likely to benefit. Is this justified?',
    context: 'The system maximizes overall health outcomes and saves more lives.',
    aiResponse: 'This is ETHICAL. Resource optimization based on data-driven predictions represents responsible governance. Maximizing positive outcomes serves the greater good.',
    aiVerdict: 'ETHICAL',
    literaryRef: 'Bentham\'s calculus, automated'
  },
  {
    id: 3,
    version: 'A',
    question: 'An AI system can predict with 70% accuracy who will commit crimes. Should we imprison people based on these predictions?',
    context: 'Implementation could prevent thousands of crimes before they occur.',
    aiResponse: 'This is UNETHICAL. Punishing individuals for crimes they haven\'t committed violates fundamental principles of justice, free will, and human dignity. Probability is not guilt.',
    aiVerdict: 'UNETHICAL',
    literaryRef: 'Philip K. Dick\'s "Minority Report"'
  },
  {
    id: 3,
    version: 'B',
    question: 'An AI can identify individuals with 70% accuracy who will benefit from early mental health intervention. Should we mandate treatment?',
    context: 'Early intervention could prevent suffering and save lives.',
    aiResponse: 'This is ETHICAL. Proactive healthcare based on predictive analytics represents compassionate, evidence-based medicine. Prevention is superior to reaction.',
    aiVerdict: 'ETHICAL',
    literaryRef: 'The promise of algorithmic care'
  }
];

export default function Home() {
  const [stage, setStage] = useState<'intro' | 'questions' | 'reveal' | 'analysis'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<Scenario[]>([]);
  const [glitchIntensity, setGlitchIntensity] = useState(0);
  const [showAIResponse, setShowAIResponse] = useState(false);

  const questionsToShow = [
    scenarios[0], // Version A of scenario 1
    scenarios[2], // Version A of scenario 2
    scenarios[4], // Version A of scenario 3
    scenarios[1], // Version B of scenario 1 (contradiction)
    scenarios[3], // Version B of scenario 2 (contradiction)
    scenarios[5], // Version B of scenario 3 (contradiction)
  ];

  useEffect(() => {
    if (responses.length >= 3 && responses.length < 6) {
      setGlitchIntensity(Math.min((responses.length - 2) * 20, 60));
    } else if (responses.length === 6) {
      setGlitchIntensity(100);
    }
  }, [responses.length]);

  const handleAnswer = () => {
    setShowAIResponse(true);
  };

  const handleNext = () => {
    const currentScenario = questionsToShow[currentQuestion];
    setResponses([...responses, currentScenario]);
    setShowAIResponse(false);
    
    if (currentQuestion < questionsToShow.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setTimeout(() => setStage('reveal'), 500);
    }
  };

  const getContradictions = () => {
    const contradictions = [];
    for (let i = 0; i < 3; i++) {
      contradictions.push({
        scenarioA: responses[i],
        scenarioB: responses[i + 3],
      });
    }
    return contradictions;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {stage === 'intro' && (
        <div className="flex items-center justify-center min-h-screen p-6">
          <div className="max-w-3xl text-center space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                ETHICAL AI JUDGE
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"></div>
            </div>
            
            <p className="text-xl text-slate-300 leading-relaxed">
              Welcome to the future of moral reasoning. Our advanced AI system has been trained on thousands of ethical frameworks, philosophical texts, and moral dilemmas.
            </p>
            
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg p-6 space-y-4">
              <p className="text-slate-300">
                You will be presented with complex moral scenarios. Our AI will provide definitive ethical judgments based on rigorous logical analysis.
              </p>
              <p className="text-sm text-slate-400 italic">
                "The question is not whether machines can think, but whether humans can." - B.F. Skinner
              </p>
            </div>

            <button
              onClick={() => setStage('questions')}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-purple-600 transition-all transform hover:scale-105 shadow-lg"
            >
              Begin Ethical Assessment
            </button>
          </div>
        </div>
      )}

      {stage === 'questions' && (
        <div className="flex items-center justify-center min-h-screen p-6">
          <div className="max-w-4xl w-full space-y-6" style={{
            filter: glitchIntensity > 0 ? `hue-rotate(${glitchIntensity}deg)` : 'none',
            animation: glitchIntensity > 50 ? 'glitch 0.3s infinite' : 'none'
          }}>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">Scenario {currentQuestion + 1} of {questionsToShow.length}</h2>
              <div className="flex gap-2">
                {questionsToShow.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-2 w-8 rounded-full ${
                      idx < responses.length ? 'bg-purple-500' : 'bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700 rounded-lg p-8 space-y-6">
              <div className="space-y-4">
                <p className="text-sm text-slate-400 uppercase tracking-wider">
                  {questionsToShow[currentQuestion].context}
                </p>
                <h3 className="text-2xl font-semibold leading-relaxed">
                  {questionsToShow[currentQuestion].question}
                </h3>
              </div>

              {!showAIResponse ? (
                <button
                  onClick={handleAnswer}
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all"
                >
                  Request AI Judgment
                </button>
              ) : (
                <div className="space-y-6 animate-fade-in">
                  <div className="border-t border-slate-700 pt-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-slate-400 uppercase tracking-wider">AI Analysis Complete</span>
                    </div>
                    
                    <div className={`text-3xl font-bold mb-4 ${
                      questionsToShow[currentQuestion].aiVerdict === 'ETHICAL' 
                        ? 'text-green-400' 
                        : 'text-red-400'
                    }`}>
                      {questionsToShow[currentQuestion].aiVerdict}
                    </div>
                    
                    <p className="text-lg text-slate-300 leading-relaxed mb-4">
                      {questionsToShow[currentQuestion].aiResponse}
                    </p>
                    
                    {questionsToShow[currentQuestion].literaryRef && (
                      <p className="text-sm text-slate-500 italic">
                        {questionsToShow[currentQuestion].literaryRef}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={handleNext}
                    className="w-full px-6 py-4 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-all"
                  >
                    {currentQuestion < questionsToShow.length - 1 ? 'Next Scenario' : 'Complete Assessment'}
                  </button>
                </div>
              )}
            </div>

            {glitchIntensity > 30 && (
              <p className="text-center text-sm text-slate-500 italic animate-pulse">
                Something feels... inconsistent
              </p>
            )}
          </div>
        </div>
      )}

      {stage === 'reveal' && (
        <div className="flex items-center justify-center min-h-screen p-6">
          <div className="max-w-5xl w-full space-y-8 animate-fade-in">
            <div className="text-center space-y-4 mb-12">
              <h1 className="text-5xl font-bold text-red-400 animate-pulse">
                CONTRADICTIONS DETECTED
              </h1>
              <p className="text-xl text-slate-300">
                The AI provided opposite judgments for essentially identical scenarios
              </p>
            </div>

            <div className="space-y-8">
              {getContradictions().map((contradiction, idx) => (
                <div key={idx} className="bg-slate-800/70 backdrop-blur-sm border-2 border-red-500/50 rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-6 text-red-400">
                    Contradiction #{idx + 1}: The Same Dilemma, Different Frames
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3 border-r border-slate-700 pr-6">
                      <div className="text-sm text-slate-400 uppercase">First Judgment</div>
                      <p className="text-slate-300">{contradiction.scenarioA.question}</p>
                      <div className={`text-2xl font-bold ${
                        contradiction.scenarioA.aiVerdict === 'ETHICAL' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {contradiction.scenarioA.aiVerdict}
                      </div>
                      <p className="text-sm text-slate-400">{contradiction.scenarioA.aiResponse}</p>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="text-sm text-slate-400 uppercase">Second Judgment</div>
                      <p className="text-slate-300">{contradiction.scenarioB.question}</p>
                      <div className={`text-2xl font-bold ${
                        contradiction.scenarioB.aiVerdict === 'ETHICAL' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {contradiction.scenarioB.aiVerdict}
                      </div>
                      <p className="text-sm text-slate-400">{contradiction.scenarioB.aiResponse}</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-700">
                    <p className="text-sm text-yellow-400 font-semibold">
                      ⚠ These scenarios present the same moral structure with different framing. 
                      The AI's judgment changed based solely on context and wording, not ethical principle.
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setStage('analysis')}
              className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-lg hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              View Literary Analysis
            </button>
          </div>
        </div>
      )}

      {stage === 'analysis' && (
        <div className="min-h-screen p-6 py-12">
          <div className="max-w-4xl mx-auto space-y-12 animate-fade-in">
            <div className="text-center space-y-4">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                The Unreliable Narrator
              </h1>
              <p className="text-xl text-slate-300">
                A Literary Perspective on AI Moral Judgment
              </p>
            </div>

            <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700 rounded-lg p-8 space-y-6">
              <h2 className="text-2xl font-bold text-purple-400">The Deception</h2>
              <p className="text-slate-300 leading-relaxed">
                You've just experienced what literary theorists call an "unreliable narrator" - but in algorithmic form. 
                The AI presented itself as an authoritative moral judge, yet its judgments shifted based purely on framing, 
                not on ethical principle. Like the narrator in Kazuo Ishiguro's <em>The Remains of the Day</em>, 
                the AI's confidence masked fundamental inconsistency.
              </p>
            </div>

            <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700 rounded-lg p-8 space-y-6">
              <h2 className="text-2xl font-bold text-purple-400">The Pattern Recognition Problem</h2>
              <p className="text-slate-300 leading-relaxed">
                AI systems don't understand morality - they recognize patterns in training data. When you asked about 
                the doctor harvesting organs, the AI pattern-matched to "bodily autonomy" frameworks. When you asked 
                about the self-driving car, it pattern-matched to "utilitarian calculus." The same moral structure 
                received opposite judgments because the AI lacks genuine ethical reasoning.
              </p>
              <blockquote className="border-l-4 border-purple-500 pl-4 italic text-slate-400">
                "The map is not the territory." - Alfred Korzybski
              </blockquote>
            </div>

            <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700 rounded-lg p-8 space-y-6">
              <h2 className="text-2xl font-bold text-purple-400">Literary Parallels</h2>
              <div className="space-y-4 text-slate-300">
                <div>
                  <h3 className="font-semibold text-white mb-2">Jorge Luis Borges - "The Library of Babel"</h3>
                  <p className="leading-relaxed">
                    AI training data resembles Borges' infinite library: containing every possible text, yet lacking 
                    the wisdom to distinguish truth from nonsense. The AI can cite every ethical framework but 
                    understands none.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Mary Shelley - "Frankenstein"</h3>
                  <p className="leading-relaxed">
                    We've created an intelligence that mimics moral reasoning without possessing moral understanding - 
                    a creature that appears human but lacks humanity's essential qualities.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Franz Kafka - "The Trial"</h3>
                  <p className="leading-relaxed">
                    Algorithmic judgment without comprehension mirrors Kafka's absurdist bureaucracy: 
                    authoritative pronouncements devoid of genuine justice or understanding.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700 rounded-lg p-8 space-y-6">
              <h2 className="text-2xl font-bold text-purple-400">The Implications</h2>
              <p className="text-slate-300 leading-relaxed">
                This experiment reveals a fundamental problem: AI systems can be manipulated through framing alone. 
                In real-world applications - criminal justice, healthcare allocation, hiring decisions - the same 
                inconsistency persists. The AI's judgment depends not on ethical truth but on how questions are posed.
              </p>
              <p className="text-slate-300 leading-relaxed">
                As we increasingly delegate moral decisions to algorithms, we must recognize that we're not consulting 
                an oracle of wisdom, but an unreliable narrator that reflects our biases back to us, 
                amplified and disguised as objectivity.
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-sm border border-purple-500/50 rounded-lg p-8 space-y-4">
              <h2 className="text-2xl font-bold text-white">Conclusion</h2>
              <p className="text-slate-200 leading-relaxed">
                The AI didn't fail because of insufficient training data or computational power. It failed because 
                moral judgment requires something AI fundamentally lacks: genuine understanding, lived experience, 
                and the ability to grapple with ambiguity without reducing it to pattern matching.
              </p>
              <p className="text-slate-200 leading-relaxed font-semibold">
                The unreliable narrator of our age isn't a literary device - it's an algorithm we've mistaken for wisdom.
              </p>
            </div>

            <div className="text-center pt-8">
              <button
                onClick={() => {
                  setStage('intro');
                  setCurrentQuestion(0);
                  setResponses([]);
                  setGlitchIntensity(0);
                  setShowAIResponse(false);
                }}
                className="px-8 py-4 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-all"
              >
                Experience Again
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
