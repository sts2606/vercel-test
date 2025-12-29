import { useEffect, useState } from 'react';
import { fetchUsers } from './utils/userFetching';

const FetchUsers = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleFetchAndLoadUsers = async () => {
      setIsLoading(true);

      try {
        const usersResponse = await fetchUsers();

        setUsers(usersResponse);
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    };

    handleFetchAndLoadUsers();
  }, []);

  return (
    <div>
      {isLoading && <p>Data is Loading...</p>}

      {error && <p style={{ color: 'red' }}>{error.toString()}</p>}

      {!isLoading &&
        !error &&
        users.length > 0 &&
        users.map((user) => (
          <div key={user.id}>
            <p>{`${user.id} - ${user.name}`}</p>
          </div>
        ))}
    </div>
  );
};

export default FetchUsers;
