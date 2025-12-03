import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Shield } from 'lucide-react';
import { ResetPasswordFormValues, resetPasswordSchema } from '../../modules/auth/schemas/auth.schema';
import AuthService from '../../modules/auth/services/auth.service';
import { useToast } from '../../components/ui/use-toast';
import { debounce } from '../../lib/utils';

// UI Components
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../../components/ui/form';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';

const ResetPasswordPage = () => {
  const { token } = useParams<{ token: string }>();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resetComplete, setResetComplete] = useState(false);

  // React Hook Form
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
      token: token || '',
      honeypot: '', // Bot protection
    },
  });

  // Debounced submit handler to prevent double submissions
  const debouncedSubmit = useCallback(
    debounce(async (values: ResetPasswordFormValues) => {
      try {
        // Check honeypot (bot detection)
        if (values.honeypot) {
          // This is likely a bot submission
          console.error('Bot detected');
          toast({
            title: 'Error',
            description: 'Invalid submission detected',
            variant: 'destructive',
          });
          return;
        }

        const response = await AuthService.resetPassword(values);
        
        if (response.success) {
          setResetComplete(true);
          toast({
            title: 'Password Reset Complete',
            description: 'Your password has been successfully reset.',
          });
        } else {
          toast({
            title: 'Reset Failed',
            description: response.message || 'Failed to reset password',
            variant: 'destructive',
          });
        }
      } catch (error) {
        console.error('Password reset error:', error);
        toast({
          title: 'Reset Failed',
          description: 'An unexpected error occurred. Please try again.',
          variant: 'destructive',
        });
      } finally {
        setIsSubmitting(false);
      }
    }, 500),
    [toast, token]
  );

  // Form submission handler
  const onSubmit = async (values: ResetPasswordFormValues) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    debouncedSubmit(values);
  };

  if (resetComplete) {
    return (
      <div className="w-full max-w-md mx-auto bg-white p-8 rounded-lg shadow-md text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-6">
          <Shield className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Password Reset Complete</h1>
        <p className="text-gray-600 mb-6">
          Your password has been successfully reset. You can now login with your new password.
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
    <div className="w-full max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold">Reset Your Password</h1>
        <p className="text-sm text-gray-600 mt-2">
          Enter your new password below
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* Hidden honeypot field for bot detection */}
          <input
            type="text"
            className="honeypot-field"
            tabIndex={-1}
            autoComplete="off"
            {...form.register('honeypot')}
          />

          {/* Hidden token field */}
          <input
            type="hidden"
            {...form.register('token')}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New Password</FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder="Enter new password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      {...field}
                    />
                  </FormControl>
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder="Confirm your password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      {...field}
                    />
                  </FormControl>
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Resetting...' : 'Reset Password'}
          </Button>

          <div className="text-center mt-6">
            <Link
              to="/auth/login"
              className="text-sm font-medium text-primary hover:underline"
            >
              Back to login
            </Link>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default React.memo(ResetPasswordPage);