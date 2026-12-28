import { useEffect, useState } from 'react';

function App() {
  const [info, setInfo] = useState<string>('Before');

  const bringInfo = async () => {
    const response = await fetch('http://localhost:3333/test');
    const data = await response.json();
    setInfo(data.message);
  };

  useEffect(() => {
    setTimeout(bringInfo, 1000);
  }, []);

  return (
    <>
      <h1>{info}</h1>
    </>
  );
}

export default App;
