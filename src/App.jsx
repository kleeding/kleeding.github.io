import Navbar from './components/Navbar/Navbar'
import Intro from './components/Intro/Intro'
import Education from './components/Education/Education'
import Experience from './components/Experience/Experience'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Games from './components/Games/Games'
import './App.css'
import { useState } from 'react'
import setTouchend from './javascript/touchend'

function App() {
  const [enableProjects, setEnableProjects] = useState(false);

  setTouchend();

  if(enableProjects){
    return (
      <>
        <Navbar />
        <div className='full-container'>
          <div className='content'>
            <Intro enableProjects={enableProjects} setEnableProjects={setEnableProjects}/>
            <Projects />
            <Games />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className='full-container'>
        <div className='content'>
          <Intro enableProjects={enableProjects} setEnableProjects={setEnableProjects}/>
          <Experience />
          <Education />
          <Skills />
        </div>
      </div>
    </>
  );
}

export default App
