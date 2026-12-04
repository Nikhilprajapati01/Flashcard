export function useAuth() {
  const token = localStorage.getItem('token');
  const isDemo = localStorage.getItem('isDemo') === 'true';
  return { isLoggedIn: !!token || isDemo, isDemo };
}