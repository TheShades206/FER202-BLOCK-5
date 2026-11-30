import logo from './logo.svg';
import './App.css';

function App() {
  const sum = (a,b) => a + b;
  console.log("Sum of 2 and 3 is:",sum(2,3));

  const restSum = (...numbers) => {
    let total = 0;
    numbers.forEach(number => total += number)
    return total;

  }
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
