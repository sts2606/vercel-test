import { useEffect, useState } from 'react';

const LikeCounter = () => {
  const [likes, setLikes] = useState(0);
  const [message, setMessage] = useState(``);

  useEffect(() => {
    setMessage(`Віддано ${likes} лайків`);
  }, [likes]);

  const handleLikeClick = () => setLikes(likes + 1);

  return (
    <div>
      <button onClick={handleLikeClick}>Лайк</button>
      <p>{message}</p>
    </div>
  );
};

export default LikeCounter;
