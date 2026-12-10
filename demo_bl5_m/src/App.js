
import { useContext } from 'react';
import './App.css';

import DemoHooks from './components/DemoHooks';
import { createContext } from 'react';


const UserContext = createContext();
function App() {
  return (
    <div className="App">
      {/* <Ex5 /> */}
      <DemoHooks></DemoHooks>
    </div>
  );
}

function Home() {
  const user = useContext(UserContext);
  return <div>
    <h1>Xin chao {user.name}</h1>
  </div>
}


export default App;
