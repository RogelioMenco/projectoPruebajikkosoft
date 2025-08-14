import { useState } from 'react';
import HomePage from './components/HomePage';
//import DatabaseApp from './apps/DatabaseApp';
import AlgorithmApp from './apps/AlgorithmApp';
import LibraryApp from './apps/LibraryApp';
import BlogApp from './apps/BlogApp';

type AppSection = 'home' | 'algorithm' | 'library' | 'blog'| 'database';

function App() {
  const [currentSection, setCurrentSection] = useState<AppSection>('home');

  const handleNavigate = (section: AppSection) => {
    setCurrentSection(section);
  };

  const handleBack = () => {
    setCurrentSection('home');
  };

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'algorithm':
        return <AlgorithmApp onBack={handleBack} />;
      case 'library':
        return <LibraryApp onBack={handleBack} />;
      case 'blog':
        return <BlogApp onBack={handleBack} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen">
      {renderCurrentSection()}
    </div>
  );
}

export default App;