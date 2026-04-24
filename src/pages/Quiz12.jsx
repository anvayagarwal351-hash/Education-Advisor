// src/pages/Quiz12.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, auth } from '../services/firebase';
import { collection, addDoc } from 'firebase/firestore';

const questions = [
  {
    questionText: 'When working on a group project, which role do you naturally find yourself enjoying most?',
    options: [
      { text: 'The Specialist: Handling the complex calculations, technical setup, or research.', category: 'Engineering' },
      { text: 'The Visionary: Developing the creative concept, design, or the "big picture" story.', category: 'Arts/Design' },
      { text: 'The Strategist: Managing the timeline, resources, and presenting the final results.', category: 'Management' },
    ],
  },
  {
    questionText: 'Which environment would you find most stimulating for a long-term career?',
    options: [
      { text: 'A lab or tech hub where I can build, test, and optimize systems or theories.', category: 'Science/Tech' },
      { text: 'A fast-paced corporate or startup environment focused on growth and data.', category: 'Commerce/Business' },
      { text: 'A studio, courtroom, or social field where I interact with people and ideas.', category: 'Humanities' },
    ],
  },
  {
    questionText: 'How do you prefer to process and solve a difficult problem?',
    options: [
      { text: 'Step-by-step logic: Identifying the technical error and fixing it with precision.', category: 'Engineering' },
      { text: 'Human-centric: Understanding the impact on people and using empathy to find a solution.', category: 'Social Sciences' },
      { text: 'Financial/Efficient: Finding the most cost-effective and fastest way to reach the goal.', category: 'Finance/Admin' },
    ],
  },
  {
    questionText: 'In your free time, which of these deep-dives would you actually find interesting?',
    options: [
      { text: 'Learning how a new AI model works or how a bridge is designed to withstand wind.', category: 'Engineering/Science' },
      { text: 'Understanding how the stock market works or why a specific brand became a global success.', category: 'Commerce/Economics' },
      { text: 'Studying why civilizations rose and fell or how different languages influence thought.', category: 'Humanities/Law' },
    ],
  },
  {
    questionText: 'What kind of "Success" feels most rewarding to you?',
    options: [
      { text: 'Inventing a tool or discovering a fact that pushes technical boundaries.', category: 'Science/Engineering' },
      { text: 'Building a profitable business or optimizing a system for peak performance.', category: 'Commerce/Management' },
      { text: 'Creating a piece of work or a policy that changes how people feel or live.', category: 'Arts/Humanities' },
    ],
  }
];

export default function Quiz12() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({ Engineering: 0, Medical: 0, Business: 0, Arts: 0 });
  const [showResult, setShowResult] = useState(false);
  const [suggestedCareer, setSuggestedCareer] = useState('');
  const navigate = useNavigate();

  const handleAnswerClick = async (category) => {
    const newScores = { ...scores, [category]: scores[category] + 1 };
    setScores(newScores);

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      const topCareer = Object.keys(newScores).reduce((a, b) => newScores[a] > newScores[b] ? a : b);
      setSuggestedCareer(topCareer);
      setShowResult(true);

      if (auth.currentUser) {
        try {
          await addDoc(collection(db, 'quizResults'), {
            userId: auth.currentUser.uid,
            grade: '12th',
            recommendedCareer: topCareer,
            timestamp: new Date()
          });
        } catch (error) {
          console.error("Error saving result: ", error);
        }
      }
    }
  };

  return (
    <main className="container" style={{ padding: '40px 20px', minHeight: '60vh' }}>
      <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        
        {showResult ? (
          <div>
            <h2>Quiz Complete!</h2>
            <p style={{ fontSize: '1.2em', margin: '20px 0' }}>
              Based on your answers, we highly recommend pursuing a degree in <strong>{suggestedCareer}</strong>.
            </p>
            {/* We pass the suggested career to the colleges page via the URL state */}
            <button 
              className="button" 
              onClick={() => navigate('/colleges', { state: { recommendation: suggestedCareer } })}
            >
              Find {suggestedCareer} Colleges
            </button>
          </div>
        ) : (
          <div>
            <h2>Class 12 Career Selector</h2>
            <p>Question {currentQuestion + 1} of {questions.length}</p>
            <h3 style={{ margin: '20px 0' }}>{questions[currentQuestion].questionText}</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {questions[currentQuestion].options.map((option, index) => (
                <button 
                  key={index} 
                  className="button" 
                  onClick={() => handleAnswerClick(option.category)}
                  style={{ background: '#f8f9fa', color: '#333', border: '1px solid #ddd' }}
                >
                  {option.text}
                </button>
              ))}
            </div>
          </div>
        )}

      </div>
    </main>
  );
}