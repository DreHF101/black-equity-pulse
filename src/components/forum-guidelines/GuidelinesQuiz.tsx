
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Brain, CheckCircle, XCircle, Award } from 'lucide-react';

const GuidelinesQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();

  const questions = [
    {
      question: "What should you do if you see a post that violates community guidelines?",
      options: [
        "Respond directly to call out the violation",
        "Use the report function",
        "Ignore it completely",
        "Share it with friends to discuss"
      ],
      correct: 1
    },
    {
      question: "When sharing statistics or data in discussions, you should:",
      options: [
        "Only share information that supports your point",
        "Always cite credible sources when possible",
        "Make sure the data sounds impressive",
        "Avoid sharing any data"
      ],
      correct: 1
    },
    {
      question: "Which type of content is most appropriate for our community forum?",
      options: [
        "Personal financial account details",
        "Discussions about economic empowerment strategies",
        "Unrelated social media content",
        "Promotional material for personal businesses"
      ],
      correct: 1
    },
    {
      question: "If someone disagrees with your viewpoint, the best response is to:",
      options: [
        "Attack their character or background",
        "Ignore them completely",
        "Engage respectfully and focus on the ideas",
        "Rally others to support your position"
      ],
      correct: 2
    }
  ];

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswer(value);
  };

  const handleNextQuestion = () => {
    if (!selectedAnswer) return;
    
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);
    setSelectedAnswer('');
    
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
      calculateScore(newAnswers);
    }
  };

  const calculateScore = (finalAnswers: string[]) => {
    const correctAnswers = finalAnswers.filter((answer, index) => 
      parseInt(answer) === questions[index].correct
    ).length;
    
    const percentage = (correctAnswers / questions.length) * 100;
    
    toast({
      title: "Quiz Complete!",
      description: `You scored ${correctAnswers}/${questions.length} (${percentage}%)`,
    });
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer('');
    setShowResults(false);
  };

  const getScore = () => {
    return answers.filter((answer, index) => 
      parseInt(answer) === questions[index].correct
    ).length;
  };

  if (showResults) {
    const score = getScore();
    const percentage = (score / questions.length) * 100;
    
    return (
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-yellow-600" />
            Quiz Results
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="text-4xl font-bold text-green-600">{score}/{questions.length}</div>
          <div className="text-xl">You scored {percentage}%</div>
          
          <div className="space-y-4">
            {percentage >= 80 && (
              <div className="flex items-center justify-center gap-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                <span>Excellent! You have a strong understanding of our guidelines.</span>
              </div>
            )}
            {percentage >= 60 && percentage < 80 && (
              <div className="flex items-center justify-center gap-2 text-yellow-600">
                <Award className="h-5 w-5" />
                <span>Good job! Consider reviewing the guidelines for areas of improvement.</span>
              </div>
            )}
            {percentage < 60 && (
              <div className="flex items-center justify-center gap-2 text-red-600">
                <XCircle className="h-5 w-5" />
                <span>Please review our community guidelines before participating in discussions.</span>
              </div>
            )}
          </div>
          
          <Button onClick={resetQuiz} className="w-full">
            Take Quiz Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-purple-600" />
          Guidelines Knowledge Quiz
        </CardTitle>
        <p className="text-gray-600">
          Test your understanding of our community guidelines
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(((currentQuestion) / questions.length) * 100)}% Complete</span>
          </div>
          <Progress value={((currentQuestion) / questions.length) * 100} className="w-full" />
        </div>
        
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">{questions[currentQuestion].question}</h3>
          
          <RadioGroup value={selectedAnswer} onValueChange={handleAnswerSelect}>
            {questions[currentQuestion].options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="cursor-pointer">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
        
        <Button 
          onClick={handleNextQuestion} 
          disabled={!selectedAnswer}
          className="w-full"
        >
          {currentQuestion + 1 === questions.length ? 'Finish Quiz' : 'Next Question'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default GuidelinesQuiz;
