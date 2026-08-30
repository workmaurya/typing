export interface TypingMetrics {
  totalTypedChars: number;
  correctChars: number;
  incorrectChars: number;
  grossWpm: number;
  netWpm: number;
  accuracy: number;
  totalWords: number;
  correctWords: number;
  fullMistakes: number;
  halfMistakes: number;
  backspaceCount: number;
  elapsedSeconds: number;
}

export function calculateTypingMetrics(
  originalText: string,
  userTypedText: string,
  elapsedSeconds: number,
  backspaceCount: number = 0
): TypingMetrics {
  const timeInMinutes = Math.max(elapsedSeconds / 60, 0.01);
  const totalTypedChars = userTypedText.length;

  let correctChars = 0;
  let incorrectChars = 0;

  for (let i = 0; i < userTypedText.length; i++) {
    if (i < originalText.length && userTypedText[i] === originalText[i]) {
      correctChars++;
    } else {
      incorrectChars++;
    }
  }

  // Word-by-word comparison for full mistakes and half mistakes
  const origWords = originalText.trim().split(/\s+/);
  const typedWords = userTypedText.trim().split(/\s+/);

  let fullMistakes = 0;
  let halfMistakes = 0;
  let correctWords = 0;

  typedWords.forEach((word, idx) => {
    if (!word) return;
    if (idx < origWords.length) {
      if (word === origWords[idx]) {
        correctWords++;
      } else {
        // Calculate Levenshtein-like difference for half mistake vs full mistake
        const target = origWords[idx];
        if (Math.abs(word.length - target.length) <= 1 && word.length > 3) {
          halfMistakes++;
        } else {
          fullMistakes++;
        }
      }
    } else {
      fullMistakes++;
    }
  });

  // Standard Gross WPM: (Total Keystrokes / 5) / timeInMinutes
  const grossWpm = Math.round((totalTypedChars / 5) / timeInMinutes);

  // Error penalty calculation: Total mistakes penalty = fullMistakes + (halfMistakes * 0.5)
  const totalErrorPenalty = fullMistakes + halfMistakes * 0.5;
  const netWpm = Math.max(0, Math.round(grossWpm - totalErrorPenalty / timeInMinutes));

  // Accuracy calculation %
  const accuracy = totalTypedChars > 0
    ? Math.max(0, Math.min(100, Math.round((correctChars / totalTypedChars) * 100)))
    : 100;

  return {
    totalTypedChars,
    correctChars,
    incorrectChars,
    grossWpm,
    netWpm,
    accuracy,
    totalWords: typedWords.length,
    correctWords,
    fullMistakes,
    halfMistakes,
    backspaceCount,
    elapsedSeconds,
  };
}

export const SAMPLE_PASSAGES = {
  English: [
    {
      id: 'eng-1',
      title: 'CPCT English Standard Exam Passage 01',
      text: 'The Indian Civil Services examination is one of the most competitive tests in the country. Candidates must prepare diligently for written tests, speed typing assessments, and personal interviews to secure a prestigious position in public administration.',
    },
    {
      id: 'eng-2',
      title: 'UP Police Computer Operator Test Passage 02',
      text: 'Cyber security awareness has become an essential pillar for modern law enforcement agencies. Digital records, real-time database indexing, and quick keystroke entry are required for accurate crime tracking and case management.',
    },
  ],
  'Hindi - Krutidev': [
    {
      id: 'hin-kruti-1',
      title: 'MP CPCT Hindi Krutidev 010 Passage 01',
      text: 'भारत एक महान देश है। यहाँ की संस्कृति और विविधता विश्व प्रसिद्ध है। मध्य प्रदेश शासन द्वारा आयोजित कंप्यूटर दक्षता परीक्षा में हिंदी टाइपिंग का विशेष महत्व है।',
    },
  ],
  'Hindi - Inscript': [
    {
      id: 'hin-inscript-1',
      title: 'RSSB Informatics Assistant Hindi Inscript Passage 01',
      text: 'सूचना प्रौद्योगिकी के क्षेत्र में राजस्थान सरकार द्वारा विभिन्न डिजिटल सेवाओं का विस्तार किया जा रहा है। अभ्यर्थियों को देवनागरी लिपि में सटीक टाइपिंग गति का अभ्यास करना चाहिए।',
    },
  ],
  'Hindi - Remington Gail': [
    {
      id: 'hin-remington-1',
      title: 'UPPSC RO ARO Hindi Remington Gail Passage 01',
      text: 'उत्तर प्रदेश लोक सेवा आयोग द्वारा आयोजित समीक्षा अधिकारी परीक्षा में उच्च गति और शुद्धता के साथ टाइपिंग अनिवार्य है। नियमित अभ्यास से अभ्यर्थी सफलता प्राप्त कर सकते हैं।',
    },
  ],
};
