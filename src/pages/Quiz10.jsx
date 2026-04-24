// src/pages/Quiz10.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, auth } from '../services/firebase';
import { collection, addDoc } from 'firebase/firestore';

const questions = [
  {
    questionText: 'When faced with a complex real-world problem, how do you prefer to tackle it?',
    options: [
      { text: 'Break it down logically, look at the data, and find the root technical cause.', category: 'Science' },
      { text: 'Analyze the practical costs, efficiency, and how to organize a structured solution.', category: 'Commerce' },
      { text: 'Think outside the box, brainstorm creative ideas, and consider how it affects people.', category: 'Arts' },
    ],
  },
  {
    questionText: 'If you had to lead a school club, which role would you naturally gravitate toward?',
    options: [
      { text: 'The Innovator: Designing experiments, building tech, or researching new info.', category: 'Science' },
      { text: 'The Manager: Handling the budget, planning events, and leading the team.', category: 'Commerce' },
      { text: 'The Communicator: Writing the newsletter, designing posters, or leading debates.', category: 'Arts' },
    ],
  },
  {
    questionText: 'Which of these combinations of tasks do you find the LEAST exhausting?',
    options: [
      { text: 'Solving complex equations, coding, or understanding physical laws.', category: 'Science' },
      { text: 'Analyzing data charts, balancing numbers, and understanding market trends.', category: 'Commerce' },
      { text: 'Reading extensive literature, writing essays, and studying human history.', category: 'Arts' },
    ],
  },
  {
    questionText: 'How do you ultimately want your future career to make an impact on the world?',
    options: [
      { text: 'By inventing new technologies, creating software, or advancing healthcare.', category: 'Science' },
      { text: 'By growing businesses, managing economies, or advising on financial investments.', category: 'Commerce' },
      { text: 'By shaping culture, fighting for social justice, or creating meaningful media.', category: 'Arts' },
    ],
  },
  {
    questionText: 'In your free time, which of these activities sounds the most engaging?',
    options: [
      { text: 'Taking apart gadgets to see how they work or playing strategy/puzzle games.', category: 'Science' },
      { text: 'Playing monopoly, organizing a small side-hustle, or reading about successful people.', category: 'Commerce' },
      { text: 'Painting, writing stories, learning a new language, or playing an instrument.', category: 'Arts' },
    ],
  }
];

export default function Quiz10() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({ Science: 0, Commerce: 0, Arts: 0 });
  const [showResult, setShowResult] = useState(false);
  const [suggestedStream, setSuggestedStream] = useState('');
  const navigate = useNavigate();

  const handleAnswerClick = async (category) => {
    // Update the score for the chosen category
    const newScores = { ...scores, [category]: scores[category] + 1 };
    setScores(newScores);

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      // Quiz is finished! Calculate the winner.
      const topStream = Object.keys(newScores).reduce((a, b) => newScores[a] > newScores[b] ? a : b);
      setSuggestedStream(topStream);
      setShowResult(true);

      // Save to Firebase Database
      if (auth.currentUser) {
        try {
          await addDoc(collection(db, 'quizResults'), {
            userId: auth.currentUser.uid,
            grade: '10th',
            recommendedStream: topStream,
            timestamp: new Date()
          });
          console.log("Result saved to database!");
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
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <h2 style={{ color: '#0056b3' }}>Your Recommended Stream: {suggestedStream}</h2>
            
            <div style={{ 
              background: '#f8f9fa', 
              padding: '20px', 
              borderRadius: '12px', 
              marginTop: '20px', 
              textAlign: 'left',
              border: '1px solid #dee2e6' 
            }}>
              <h3>Next Steps for the {suggestedStream} Path:</h3>
              {suggestedStream === 'Science' && (
                <ul>
                  <li><strong>Core Subjects:</strong> Physics, Chemistry, and choose between Math (Engineering) or Biology (Medical).</li>
                  <li><strong>Skills to build:</strong> Analytical thinking, Lab work, and Problem-solving.</li>
                  <li><strong>Future Exams:</strong> JEE (Engineering) or NEET (Medical) after 2 years.</li>
                </ul>
              )}
              {suggestedStream === 'Commerce' && (
                <ul>
                  <li><strong>Core Subjects:</strong> Accountancy, Business Studies, and Economics.</li>
                  <li><strong>Skills to build:</strong> Financial literacy, Management, and Calculation.</li>
                  <li><strong>Future Careers:</strong> Chartered Accountancy (CA), MBA, or Investment Banking.</li>
                </ul>
              )}
              {suggestedStream === 'Arts' && (
                <ul>
                  <li><strong>Core Subjects:</strong> History, Geography, Political Science, or Psychology.</li>
                  <li><strong>Skills to build:</strong> Critical writing, Communication, and Social Analysis.</li>
                  <li><strong>Future Careers:</strong> Law, Civil Services (UPSC), Design, or Journalism.</li>
                </ul>
              )}
            </div>

            <button 
              className="btn btn-primary" 
              style={{ marginTop: '30px' }}
              onClick={() => navigate('/career-paths', { state: { recommendation: suggestedStream } })}
            >
              Explore Detailed {suggestedStream} Career Roadmap
            </button>
          </div>
        ) : (
          <div>
            <h2>Class 10 Stream Selector</h2>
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