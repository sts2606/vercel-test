import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Button from './components/Button/Button';
import { useState, useEffect } from 'react';

function App() {
  const [clickNumbers, setClickNumbers] = useState(0);

  useEffect(() => {
    if (clickNumbers > 8) {
      console.log('*8*');
    }
  }, [clickNumbers]);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <Button
          title={`count is ${clickNumbers}`}
          onClickHandler={() =>
            setClickNumbers((clickNumbers) => clickNumbers + 1)
          }
        />
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <Button
        title={'Submit'}
        onClickHandler={() => console.log(Math.random(10))}
      />
      <Button title={'Click me'} onClickHandler={() => console.log('Hello')} />
      <Button title={'Show more info'} onClickHandler={() => alert('Hello')} />
    </>
  );
}

export default App;
