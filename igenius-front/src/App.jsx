import React, { useState } from "react";
import LevelSelection from "./Pages/LevelSelection";
import WeekSelection from "./Pages/WeekSelection";
import QuestionSetSelection from "./Pages/QuestionSetSelection";
import Layout from "./Layout/Layout";

const App = () => {
  const [currentLevel, setCurrentLevel] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(null);
  const [currentView, setCurrentView] = useState("levels");

  const handleSelectLevel = (level) => {
    setCurrentLevel(level);
    setCurrentView("weeks");
  };

  const handleSelectWeek = (week) => {
    setCurrentWeek(week);
    setCurrentView("question-sets");
  };

  // Add this missing function
  const handleSelectQuestionSet = (questionSet) => {
    // Handle what happens when a question set is selected
    console.log("Selected question set:", questionSet);
    // You might want to navigate to the exam view or show questions
    // setCurrentView("exam");
  };

  const handleBackToLevels = () => {
    setCurrentLevel(null);
    setCurrentWeek(null);
    setCurrentView("levels");
  };

  const handleBackToWeeks = () => {
    setCurrentWeek(null);
    setCurrentView("weeks");
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "levels":
        return <LevelSelection onSelectLevel={handleSelectLevel} />;
      case "weeks":
        return (
          <WeekSelection
            level={currentLevel}
            onSelectWeek={handleSelectWeek}
            onBack={handleBackToLevels}
          />
        );
      case "question-sets":
        return (
          <QuestionSetSelection
            level={currentLevel}
            week={currentWeek}
            onSelectQuestionSet={handleSelectQuestionSet} // Now this is defined
            onBack={handleBackToWeeks}
          />
        );
      default:
        return <LevelSelection onSelectLevel={handleSelectLevel} />;
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">{renderCurrentView()}</div>;
    </Layout>
  );
};

export default App;
