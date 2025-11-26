import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Presentation from './pages/Presentation';
import Editor from './pages/Editor';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Presentation />} />
        <Route path="/editor" element={<Editor />} />
      </Routes>
    </Router>
  );
}

export default App;
