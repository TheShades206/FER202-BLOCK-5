import logo from './logo.svg';
import './App.css';
import StudentInfo from './StudentInfo';
import DemoProp from './demoProp';
import DemoState, { ChangeName, ListStudent } from './DemoState';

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
      <StudentInfo/>
      <DemoProp name="Trần Thị B" age={21} major="Kỹ thuật phần mềm" />
      <DemoState></DemoState>
      <ChangeName />
      <ListStudent />
    </div>
  );
}

export default App;
