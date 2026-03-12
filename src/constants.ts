import { QuizQuestion, ThreatInfo, PhishingEmail } from './types';

export const THREATS: ThreatInfo[] = [
  {
    id: 'phishing',
    title: 'Phishing',
    description: 'Phishing is a type of social engineering where an attacker sends a fraudulent message designed to trick a person into revealing sensitive information or to deploy malicious software.',
    examples: ['Fake bank emails', 'Urgent "password reset" requests', 'Gift card scams'],
    prevention: ['Check the sender address', 'Hover over links before clicking', 'Never share passwords via email'],
    icon: 'Mail'
  },
  {
    id: 'malware',
    title: 'Malware',
    description: 'Malware (malicious software) is any software intentionally designed to cause damage to a computer, server, client, or computer network.',
    examples: ['Viruses', 'Worms', 'Trojan horses', 'Spyware'],
    prevention: ['Keep software updated', 'Use antivirus software', 'Don\'t download attachments from unknown sources'],
    icon: 'ShieldAlert'
  },
  {
    id: 'ransomware',
    title: 'Ransomware',
    description: 'A type of malware that threatens to publish the victim\'s data or perpetually block access to it unless a ransom is paid.',
    examples: ['WannaCry', 'REvil', 'Locky'],
    prevention: ['Regular backups', 'Employee training', 'Network segmentation'],
    icon: 'Lock'
  },
  {
    id: 'social-engineering',
    title: 'Social Engineering',
    description: 'The psychological manipulation of people into performing actions or divulging confidential information.',
    examples: ['Pretexting', 'Baiting', 'Quid pro quo'],
    prevention: ['Be skeptical of unsolicited requests', 'Verify identities', 'Follow established procedures'],
    icon: 'Users'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the most common way phishing attacks are delivered?",
    options: ["Phone calls", "Email", "Physical mail", "Social media posts"],
    correctAnswer: 1,
    explanation: "Email remains the primary delivery method for phishing attacks due to its low cost and high reach."
  },
  {
    id: 2,
    question: "Which of the following is a sign of a suspicious email?",
    options: ["Professional language", "Generic greeting like 'Dear Customer'", "Correct spelling and grammar", "Expected attachment"],
    correctAnswer: 1,
    explanation: "Generic greetings are common in mass-phishing campaigns because attackers don't always know your name."
  },
  {
    id: 3,
    question: "What should you do if you receive an urgent email from your 'CEO' asking for a wire transfer?",
    options: ["Do it immediately to show efficiency", "Reply to the email asking for confirmation", "Call the CEO or use a known internal chat to verify", "Ignore it and delete it"],
    correctAnswer: 2,
    explanation: "Always verify urgent or unusual financial requests through a secondary, trusted channel (out-of-band verification)."
  }
];

export const PHISHING_EXAMPLES: PhishingEmail[] = [
  {
    id: 1,
    subject: "URGENT: Your account has been suspended",
    sender: "security-alert@micros0ft-support.com",
    body: "Dear User,\n\nWe noticed unusual activity on your account. To prevent unauthorized access, we have temporarily suspended your account. Please click the link below to verify your identity and restore access.\n\n[Verify Now](http://verify-account-security-portal.net/login)\n\nFailure to do so within 24 hours will result in permanent account deletion.\n\nRegards,\nMicrosoft Security Team",
    isPhishing: true,
    redFlags: [
      "Urgent and threatening tone",
      "Suspicious sender domain (micros0ft-support.com instead of microsoft.com)",
      "Generic greeting ('Dear User')",
      "Suspicious link (leads to a non-Microsoft domain)"
    ]
  },
  {
    id: 2,
    subject: "Quarterly Performance Review",
    sender: "hr@company-internal.com",
    body: "Hi Team,\n\nThe quarterly performance review documents are now available for your review. Please find the attached PDF for your specific department's feedback.\n\nBest,\nHR Department",
    isPhishing: false,
    redFlags: []
  }
];
