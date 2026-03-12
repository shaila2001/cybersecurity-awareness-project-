/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Mail, 
  Lock, 
  Users, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  Info, 
  ShieldAlert, 
  Key, 
  FileText, 
  Lightbulb,
  ArrowLeft,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { THREATS, QUIZ_QUESTIONS, PHISHING_EXAMPLES } from './constants';
import { QuizQuestion, ThreatInfo, PhishingEmail } from './types';

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const tabs = [
    { id: 'threats', label: 'Threats', icon: Shield },
    { id: 'phishing', label: 'Phishing', icon: Mail },
    { id: 'passwords', label: 'Passwords', icon: Key },
    { id: 'quiz', label: 'Quiz', icon: CheckCircle2 },
    { id: 'reporting', label: 'Reporting', icon: AlertTriangle },
    { id: 'suggestions', label: 'Suggestions', icon: Lightbulb },
  ];

  return (
    <nav className="bg-zinc-900 text-white border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-emerald-500" />
            <span className="font-bold text-xl tracking-tight hidden sm:block">CyberAware</span>
          </div>
          <div className="flex space-x-1 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'bg-emerald-500/10 text-emerald-500' 
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

const ThreatCard = ({ threat }: { threat: ThreatInfo }) => {
  const Icon = { Mail, ShieldAlert, Lock, Users }[threat.icon] || Info;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-emerald-500/50 transition-all group"
    >
      <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-emerald-500" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{threat.title}</h3>
      <p className="text-zinc-400 text-sm mb-4 leading-relaxed">{threat.description}</p>
      
      <div className="space-y-4">
        <div>
          <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Common Examples</h4>
          <ul className="space-y-1">
            {threat.examples.map((ex, i) => (
              <li key={i} className="text-zinc-300 text-sm flex items-center gap-2">
                <div className="w-1 h-1 bg-emerald-500 rounded-full" />
                {ex}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Prevention Tips</h4>
          <ul className="space-y-1">
            {threat.prevention.map((tip, i) => (
              <li key={i} className="text-zinc-300 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

const PhishingSimulator = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const currentEmail = PHISHING_EXAMPLES[currentIndex];

  const handleGuess = (guess: boolean) => {
    setIsCorrect(guess === currentEmail.isPhishing);
    setShowResult(true);
  };

  const nextEmail = () => {
    setCurrentIndex((prev) => (prev + 1) % PHISHING_EXAMPLES.length);
    setShowResult(false);
    setIsCorrect(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2 italic serif">Phishing Detection Training</h2>
        <p className="text-zinc-400">Can you spot the red flags? Analyze the email below and decide if it's legitimate or a phishing attempt.</p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-zinc-800/50 px-6 py-4 border-b border-zinc-800">
          <div className="flex items-center gap-4 text-sm">
            <span className="text-zinc-500 font-mono">Subject:</span>
            <span className="text-white font-medium">{currentEmail.subject}</span>
          </div>
          <div className="flex items-center gap-4 text-sm mt-2">
            <span className="text-zinc-500 font-mono">From:</span>
            <span className="text-emerald-400">{currentEmail.sender}</span>
          </div>
        </div>
        <div className="p-8 min-h-[200px] text-zinc-300 whitespace-pre-wrap font-sans">
          {currentEmail.body}
        </div>
        
        <AnimatePresence>
          {showResult && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`px-8 py-6 border-t ${isCorrect ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-rose-500/10 border-rose-500/20'}`}
            >
              <div className="flex items-start gap-4">
                {isCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-500 shrink-0" />
                )}
                <div>
                  <h4 className={`font-bold ${isCorrect ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {isCorrect ? 'Correct!' : 'Not quite.'} This was {currentEmail.isPhishing ? 'a phishing attempt' : 'a legitimate email'}.
                  </h4>
                  {currentEmail.isPhishing && (
                    <div className="mt-4">
                      <p className="text-sm text-zinc-400 font-bold uppercase tracking-widest mb-2">Red Flags Found:</p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {currentEmail.redFlags.map((flag, i) => (
                          <li key={i} className="text-xs text-zinc-300 bg-zinc-800/50 p-2 rounded border border-zinc-700">
                            {flag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!showResult && (
          <div className="p-6 bg-zinc-800/30 flex justify-center gap-4">
            <button 
              onClick={() => handleGuess(false)}
              className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-medium transition-all border border-zinc-700"
            >
              Looks Safe
            </button>
            <button 
              onClick={() => handleGuess(true)}
              className="px-6 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-medium transition-all shadow-lg shadow-rose-900/20"
            >
              Phishing Attempt
            </button>
          </div>
        )}
        
        {showResult && (
          <div className="p-6 bg-zinc-800/30 flex justify-center">
            <button 
              onClick={nextEmail}
              className="flex items-center gap-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium transition-all"
            >
              Next Simulation <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const PasswordGuide = () => {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState(0);

  useEffect(() => {
    let s = 0;
    if (password.length > 8) s++;
    if (password.length > 12) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    setStrength(s);
  }, [password]);

  const getStrengthColor = () => {
    if (strength <= 2) return 'bg-rose-500';
    if (strength <= 4) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const getStrengthText = () => {
    if (strength === 0) return 'Very Weak';
    if (strength <= 2) return 'Weak';
    if (strength <= 4) return 'Medium';
    return 'Strong';
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-white italic serif">Password Security Guide</h2>
        <p className="text-zinc-400">Passwords are the first line of defense. A weak password is like leaving your front door unlocked.</p>
        
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Key className="w-5 h-5 text-emerald-500" />
            Test Your Strength
          </h3>
          <div className="space-y-2">
            <input 
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Type a sample password..."
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(strength / 5) * 100}%` }}
                className={`h-full ${getStrengthColor()} transition-colors`}
              />
            </div>
            <div className="flex justify-between text-xs font-mono uppercase tracking-wider">
              <span className="text-zinc-500">Strength:</span>
              <span className={strength <= 2 ? 'text-rose-500' : strength <= 4 ? 'text-amber-500' : 'text-emerald-500'}>
                {getStrengthText()}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex gap-4">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Avoid Reuse</h4>
              <p className="text-zinc-500 text-xs">Never use the same password for work and personal accounts.</p>
            </div>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex gap-4">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Use MFA</h4>
              <p className="text-zinc-500 text-xs">Multi-Factor Authentication adds a critical second layer of security.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 space-y-6">
        <h3 className="text-xl font-bold text-white">Best Practices</h3>
        <ul className="space-y-4">
          <li className="flex gap-4">
            <div className="w-6 h-6 bg-emerald-500 text-zinc-900 rounded-full flex items-center justify-center text-xs font-bold shrink-0">1</div>
            <div>
              <p className="text-white font-medium">Use a Password Manager</p>
              <p className="text-zinc-500 text-sm">Tools like Bitwarden or 1Password generate and store complex passwords securely.</p>
            </div>
          </li>
          <li className="flex gap-4">
            <div className="w-6 h-6 bg-emerald-500 text-zinc-900 rounded-full flex items-center justify-center text-xs font-bold shrink-0">2</div>
            <div>
              <p className="text-white font-medium">Length Over Complexity</p>
              <p className="text-zinc-500 text-sm">A long passphrase (e.g., "Correct-Horse-Battery-Staple") is often harder to crack than a short complex one.</p>
            </div>
          </li>
          <li className="flex gap-4">
            <div className="w-6 h-6 bg-emerald-500 text-zinc-900 rounded-full flex items-center justify-center text-xs font-bold shrink-0">3</div>
            <div>
              <p className="text-white font-medium">Enable MFA Everywhere</p>
              <p className="text-zinc-500 text-sm">Prioritize app-based authenticators (Authy, Google Authenticator) over SMS.</p>
            </div>
          </li>
        </ul>
        <div className="pt-6 border-t border-zinc-800">
          <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl flex gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
            <p className="text-xs text-amber-200/80 leading-relaxed">
              <strong>Warning:</strong> Avoid using personal info like birthdays, pet names, or "123456" in your passwords. These are the first things attackers try.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const QuizModule = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const question = QUIZ_QUESTIONS[currentQuestion];

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-12 text-center space-y-8"
      >
        <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-12 h-12 text-emerald-500" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Quiz Completed!</h2>
          <p className="text-zinc-400">You scored {score} out of {QUIZ_QUESTIONS.length}</p>
        </div>
        <div className="h-4 w-full bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(score / QUIZ_QUESTIONS.length) * 100}%` }}
            className="h-full bg-emerald-500"
          />
        </div>
        <button 
          onClick={resetQuiz}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all"
        >
          Try Again
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <span className="text-emerald-500 font-mono text-sm font-bold uppercase tracking-widest">Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}</span>
          <h2 className="text-2xl font-bold text-white mt-2">{question.question}</h2>
        </div>
      </div>

      <div className="space-y-3">
        {question.options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(i)}
            disabled={isAnswered}
            className={`w-full p-4 rounded-xl text-left border transition-all flex items-center justify-between group ${
              isAnswered
                ? i === question.correctAnswer
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500'
                  : i === selectedOption
                    ? 'bg-rose-500/10 border-rose-500 text-rose-500'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-emerald-500/50 hover:bg-zinc-800'
            }`}
          >
            <span>{option}</span>
            {isAnswered && i === question.correctAnswer && <CheckCircle2 className="w-5 h-5" />}
            {isAnswered && i === selectedOption && i !== question.correctAnswer && <XCircle className="w-5 h-5" />}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {isAnswered && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-800/50 border border-zinc-700 p-6 rounded-2xl"
          >
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-emerald-500 shrink-0" />
              <p className="text-sm text-zinc-300 leading-relaxed">
                <span className="font-bold text-white">Explanation:</span> {question.explanation}
              </p>
            </div>
            <button 
              onClick={nextQuestion}
              className="mt-6 w-full py-3 bg-zinc-100 hover:bg-white text-zinc-900 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
              {currentQuestion + 1 === QUIZ_QUESTIONS.length ? 'Finish Quiz' : 'Next Question'} <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ReportingModule = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-rose-500/10 rounded-2xl flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8 text-rose-500" />
        </div>
        <h2 className="text-3xl font-bold text-white italic serif">Incident Reporting Guidance</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">Seconds matter during a security breach. Knowing exactly what to do can prevent a minor incident from becoming a major disaster.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-bl-full -mr-8 -mt-8 group-hover:bg-rose-500/10 transition-colors" />
          <h3 className="text-xl font-bold text-white">1. Don't Panic</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">If you clicked a link or downloaded a file, stay calm. Panicking leads to mistakes. Do not try to hide the incident.</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full -mr-8 -mt-8 group-hover:bg-emerald-500/10 transition-colors" />
          <h3 className="text-xl font-bold text-white">2. Disconnect</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">If you suspect malware, disconnect from the Wi-Fi or unplug the Ethernet cable immediately to stop the spread.</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full -mr-8 -mt-8 group-hover:bg-blue-500/10 transition-colors" />
          <h3 className="text-xl font-bold text-white">3. Report</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">Contact the IT Security team immediately via their official emergency line or reporting portal.</p>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-500" />
          What to Include in Your Report
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            "The exact time you noticed the issue",
            "A description of what happened (e.g., 'Clicked a link in an email')",
            "Screenshots of the suspicious message or error",
            "The sender's email address",
            "Any actions you took after the incident",
            "Your device ID or asset number"
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-zinc-800/30 rounded-xl border border-zinc-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span className="text-zinc-300 text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SuggestionsModule = () => {
  const suggestions = [
    {
      title: "Phishing Simulations",
      desc: "Run monthly unannounced phishing tests to keep employees alert and identify high-risk departments.",
      impact: "High"
    },
    {
      title: "Gamification",
      desc: "Use leaderboards and rewards for completing training modules to increase engagement.",
      impact: "Medium"
    },
    {
      title: "Micro-Learning",
      desc: "Deliver short, 2-minute security tips weekly instead of one long annual training session.",
      impact: "High"
    },
    {
      title: "Executive Buy-in",
      desc: "Ensure leadership participates in training to set a culture of security from the top down.",
      impact: "Critical"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white italic serif">Training Improvement Suggestions</h2>
          <p className="text-zinc-400 mt-2">Strategic recommendations for organizations to build a resilient security culture.</p>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full">
          <span className="text-emerald-500 text-sm font-bold">Internship Project: Module 6</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {suggestions.map((s, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-4 hover:border-emerald-500/30 transition-all"
          >
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold text-white">{s.title}</h3>
              <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded border ${
                s.impact === 'High' || s.impact === 'Critical' ? 'text-rose-400 border-rose-400/20 bg-rose-400/5' : 'text-blue-400 border-blue-400/20 bg-blue-400/5'
              }`}>
                {s.impact} Impact
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">{s.desc}</p>
            <div className="pt-4 flex items-center gap-2 text-emerald-500 text-xs font-bold cursor-pointer hover:gap-3 transition-all">
              Learn implementation strategy <ChevronRight className="w-3 h-3" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-10 text-white relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-2xl">
          <h3 className="text-2xl font-bold">Ready to implement?</h3>
          <p className="text-emerald-50 text-sm leading-relaxed opacity-90">
            As a Security Awareness & Training Intern, your goal is to bridge the gap between technical security controls and human behavior. Use these modules to build a comprehensive awareness program.
          </p>
          <button className="bg-white text-emerald-700 px-6 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors flex items-center gap-2">
            Download Full Strategy Guide <ExternalLink className="w-4 h-4" />
          </button>
        </div>
        <Shield className="absolute -right-12 -bottom-12 w-64 h-64 text-white/10 rotate-12" />
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('threats');

  const renderContent = () => {
    switch (activeTab) {
      case 'threats':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {THREATS.map((threat) => (
              <ThreatCard key={threat.id} threat={threat} />
            ))}
          </div>
        );
      case 'phishing':
        return <PhishingSimulator />;
      case 'passwords':
        return <PasswordGuide />;
      case 'quiz':
        return <QuizModule />;
      case 'reporting':
        return <ReportingModule />;
      case 'suggestions':
        return <SuggestionsModule />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-emerald-500/30">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-zinc-900 py-12 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-emerald-500" />
            <span className="font-bold text-lg tracking-tight">CyberAware Assistant</span>
          </div>
          <div className="flex gap-8 text-sm text-zinc-500">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-white cursor-pointer transition-colors">Contact IT Support</span>
          </div>
          <p className="text-zinc-600 text-xs">
            © 2026 Cybersecurity Awareness Training Program. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
