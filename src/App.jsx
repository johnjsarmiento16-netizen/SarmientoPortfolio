import Profile from "./components/Profile";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";

import "./App.css";

function App() {
  return (
    <div className="container">
      <Profile />
      <About />
      <Skills />
      <Education />
      <Contact />
    </div>
  );
}

export default App;