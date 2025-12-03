import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { ForgotPasswordFormValues, forgotPasswordSchema } from '../../modules/auth/schemas/auth.schema';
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

const ForgotPasswordPage = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  // React Hook Form
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
      honeypot: '', // Bot protection
    },
  });

  // Debounced submit handler to prevent double submissions
  const debouncedSubmit = useCallback(
    debounce(async (values: ForgotPasswordFormValues) => {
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

        const response = await AuthService.requestPasswordReset(values);
        
        if (response.success) {
          setEmailSent(true);
          toast({
            title: 'Email sent',
            description: 'Check your inbox for password reset instructions',
          });
        } else {
          toast({
            title: 'Request failed',
            description: response.message || 'Failed to send password reset email',
            variant: 'destructive',
          });
        }
      } catch (error) {
        console.error('Password reset request error:', error);
        toast({
          title: 'Request failed',
          description: 'An unexpected error occurred. Please try again.',
          variant: 'destructive',
        });
      } finally {
        setIsSubmitting(false);
      }
    }, 500),
    [toast]
  );

  // Form submission handler
  const onSubmit = async (values: ForgotPasswordFormValues) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    debouncedSubmit(values);
  };

  if (emailSent) {
    return (
      <div className="w-full max-w-md mx-auto bg-white p-8 rounded-lg shadow-md text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
          <Mail className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Check Your Email</h1>
        <p className="text-gray-600 mb-6">
          If an account exists with the email you provided, we've sent instructions to reset your password.
        </p>
        <p className="text-sm text-gray-500 mb-6">
          The email may take a few minutes to arrive. Be sure to check your spam folder.
        </p>
        <div className="flex flex-col space-y-3">
          <Button asChild>
            <Link to="/auth/login">
              Back to Login
            </Link>
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setEmailSent(false)}
          >
            Try Different Email
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold">Forgot Password</h1>
        <p className="text-sm text-gray-600 mt-2">
          Enter your email and we'll send you instructions to reset your password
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

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter your email address"
                    type="email"
                    autoComplete="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Send Reset Instructions'}
          </Button>

          <div className="text-center mt-6">
            <Link
              to="/auth/login"
              className="inline-flex items-center text-sm font-medium text-primary hover:underline"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to login
            </Link>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default React.memo(ForgotPasswordPage);