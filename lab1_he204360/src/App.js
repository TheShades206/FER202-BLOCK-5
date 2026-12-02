
import './App.css';
import StudentProfile from './components/StudentProfile';
import FriendList from './components/FriendList';

function App() {
  return (
    <div className="App">
      <div
        style={{
          maxWidth: 600,
          margin: '32px auto',
          padding: 24,
          border: '1px solid #ddd',
          borderRadius: 10,
          textAlign: 'left',
        }}
      >
        <StudentProfile />
        <hr
          style={{
            margin: '20px 0',
            border: 'none',
            borderTop: '1px solid #eee',
          }}
        />
        <FriendList />
      </div>
    </div>
  );
}

export default App;
