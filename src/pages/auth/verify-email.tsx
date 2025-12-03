import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import AuthService from '../../modules/auth/services/auth.service';
import { Button } from '../../components/ui/button';
import LoadingSpinner from '../../components/ui/loading-spinner';

const VerifyEmailPage = () => {
  const { token } = useParams<{ token: string }>();
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        setError('Invalid verification link');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await AuthService.verifyEmail(token);
        
        if (response.success) {
          setSuccess(true);
        } else {
          setError(response.message || 'Verification failed. Please try again.');
        }
      } catch (err) {
        setError('An error occurred during verification. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    verifyEmail();
  }, [token]);

  if (loading) {
    return (
      <div className="w-full max-w-md mx-auto bg-white p-8 rounded-lg shadow-md text-center">
        <h1 className="text-2xl font-bold mb-6">Verifying Your Email</h1>
        <div className="flex justify-center my-8">
          <LoadingSpinner size="lg" />
        </div>
        <p className="text-gray-600">Please wait while we verify your email address...</p>
      </div>
    );
  }

  if (success) {
    return (
      <div className="w-full max-w-md mx-auto bg-white p-8 rounded-lg shadow-md text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-6">
          <Check className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Email Verified Successfully!</h1>
        <p className="text-gray-600 mb-6">
          Your email has been verified successfully. You can now login to your account.
        </p>
        <Button asChild>
          <Link to="/auth/login">
            Sign In
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white p-8 rounded-lg shadow-md text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-6">
        <X className="h-8 w-8 text-red-600" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Verification Failed</h1>
      <p className="text-gray-600 mb-6">
        {error || 'The verification link is invalid or has expired.'}
      </p>
      <div className="flex flex-col space-y-3">
        <Button asChild>
          <Link to="/auth/login">
            Go to Login
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/">
            Back to Homepage
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default VerifyEmailPage;