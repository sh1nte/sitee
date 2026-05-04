export const LoginPage = () => {
  const login = () => {
    localStorage.setItem('token', 'fake-token');
    alert('Logged in');
  };

  return (
    <div>
      <button onClick={login}>Login</button>
    </div>
  );
};
