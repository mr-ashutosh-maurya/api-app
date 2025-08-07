import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@getmocha/users-service/react';
import LoadingSpinner from '@/react-app/components/LoadingSpinner';

export default function AuthCallback() {
  const { exchangeCodeForSessionToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        await exchangeCodeForSessionToken();
        // Redirect to home page on successful authentication
        navigate('/', { replace: true });
      } catch (error) {
        console.error('Authentication failed:', error);
        // Redirect to home page even on error to prevent infinite loops
        navigate('/', { replace: true });
      }
    };

    handleCallback();
  }, [exchangeCodeForSessionToken, navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner size="lg" text="Completing sign-in..." />
        <p className="mt-4 text-gray-600">Please wait while we authenticate your account.</p>
      </div>
    </div>
  );
}
