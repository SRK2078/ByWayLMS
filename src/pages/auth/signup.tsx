import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import {
	SignupFormValues,
	signupSchema,
} from "../../modules/auth/schemas/auth.schema";
import { useAuth } from "../../modules/auth/hooks/useAuth";
import { useToast } from "../../components/ui/use-toast";
import { debounce } from "../../lib/utils";

// UI Components
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "../../components/ui/form";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";

const SignupPage = () => {
	const { signup, socialLogin } = useAuth();
	const { toast } = useToast();
	const navigate = useNavigate();
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);

	// React Hook Form
	const form = useForm<SignupFormValues>({
		resolver: zodResolver(signupSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			username: "",
			email: "",
			password: "",
			confirmPassword: "",
			honeypot: "", // Bot protection
		},
	});

	// Debounced submit handler to prevent double submissions
	const debouncedSubmit = useCallback(
		debounce(async (values: SignupFormValues) => {
			try {
				// Check honeypot (bot detection)
				if (values.honeypot) {
					// This is likely a bot submission
					console.error("Bot detected");
					toast({
						title: "Error",
						description: "Invalid submission detected",
						variant: "destructive",
					});
					return;
				}

				const success = await signup(values);
				if (success) {
					toast({
						title: "Signup successful",
						description: "Please check your email to verify your account",
					});
					navigate("/auth/login");
				}
			} catch (error) {
				console.error("Signup error:", error);
				toast({
					title: "Signup failed",
					description: "An unexpected error occurred. Please try again.",
					variant: "destructive",
				});
			} finally {
				setIsSubmitting(false);
			}
		}, 500),
		[signup, navigate, toast],
	);

	// Form submission handler
	const onSubmit = async (values: SignupFormValues) => {
		if (isSubmitting) return;
		setIsSubmitting(true);
		debouncedSubmit(values);
	};

	// Social login handlers
	const handleGoogleLogin = () => socialLogin("google");
	const handleGithubLogin = () => socialLogin("github");
	const handleMicrosoftLogin = () => socialLogin("microsoft");

	return (
		<div className="w-full max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
			<div className="text-center mb-6">
				<h1 className="text-2xl font-bold">Create Your Account</h1>
				<p className="text-sm text-gray-600 mt-2">
					Join ByWay to start your learning journey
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
						{...form.register("honeypot")}
					/>

					<div className="grid grid-cols-2 gap-4">
						<FormField
							control={form.control}
							name="firstName"
							render={({ field }) => (
								<FormItem>
									<FormLabel>First Name</FormLabel>
									<FormControl>
										<Input
											placeholder="First Name"
											autoComplete="given-name"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="lastName"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Last Name</FormLabel>
									<FormControl>
										<Input
											placeholder="Last Name"
											autoComplete="family-name"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					<FormField
						control={form.control}
						name="username"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Username</FormLabel>
								<FormControl>
									<Input
										placeholder="Username"
										autoComplete="username"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="email"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Email</FormLabel>
								<FormControl>
									<Input
										placeholder="Email ID"
										type="email"
										autoComplete="email"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="password"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Password</FormLabel>
								<div className="relative">
									<FormControl>
										<Input
											placeholder="Enter Password"
											type={showPassword ? "text" : "password"}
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
											placeholder="Confirm Password"
											type={showConfirmPassword ? "text" : "password"}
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

					<Button type="submit" className="w-full" disabled={isSubmitting}>
						{isSubmitting ? "Creating Account..." : "Create Account"}
					</Button>

					<div className="relative my-6">
						<div className="absolute inset-0 flex items-center">
							<div className="w-full border-t border-gray-300"></div>
						</div>
						<div className="relative flex justify-center text-sm">
							<span className="px-2 bg-white text-gray-500">Sign up with</span>
						</div>
					</div>

					<div className="grid grid-cols-3 gap-3">
						<Button
							type="button"
							variant="outline"
							onClick={handleGoogleLogin}
							className="w-full"
						>
							<svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
								<g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
									<path
										fill="#4285F4"
										d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"
									/>
									<path
										fill="#34A853"
										d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"
									/>
									<path
										fill="#FBBC05"
										d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"
									/>
									<path
										fill="#EA4335"
										d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z"
									/>
								</g>
							</svg>
							Google
						</Button>

						<Button
							type="button"
							variant="outline"
							onClick={handleGithubLogin}
							className="w-full"
						>
							<svg
								className="h-5 w-5 mr-2"
								aria-hidden="true"
								fill="currentColor"
								viewBox="0 0 20 20"
							>
								<path
									fillRule="evenodd"
									d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
									clipRule="evenodd"
								></path>
							</svg>
							GitHub
						</Button>

						<Button
							type="button"
							variant="outline"
							onClick={handleMicrosoftLogin}
							className="w-full"
						>
							<svg
								className="h-5 w-5 mr-2"
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 23 23"
							>
								<path fill="#f3f3f3" d="M0 0h23v23H0z" />
								<path fill="#f35325" d="M1 1h10v10H1z" />
								<path fill="#81bc06" d="M12 1h10v10H12z" />
								<path fill="#05a6f0" d="M1 12h10v10H1z" />
								<path fill="#ffba08" d="M12 12h10v10H12z" />
							</svg>
							Microsoft
						</Button>
					</div>

					<div className="text-center mt-6">
						<p className="text-sm text-gray-600">
							Already have an account?{" "}
							<Link
								to="/auth/login"
								className="font-medium text-primary hover:underline"
							>
								Sign in
							</Link>
						</p>
					</div>
				</form>
			</Form>
		</div>
	);
};

export default React.memo(SignupPage);
