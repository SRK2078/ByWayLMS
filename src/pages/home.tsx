import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, BookOpen, Award, Users } from "lucide-react";
import { Button } from "../components/ui/button";
import { useTheme } from "../components/ThemeProvider";

const HomePage = () => {
	const { toggleTheme } = useTheme();
	return (
		<div className="min-h-screen bg-white">
			{/* Hero Section */}
			<header className="bg-gradient-to-r from-primary/90 to-primary">
				<div className="container mx-auto px-4 py-4">
					<div className="flex justify-between items-center">
						<Link to="/" className="flex items-center gap-2">
							<GraduationCap className="h-8 w-8 text-black dark:text-white" />
							<span className="text-xl font-bold text-white">ByWay</span>
						</Link>

						<div className="flex items-center gap-4">
							<Link
								to="/"
								className="text-sm text-white hover:text-white/80 transition-colors"
							>
								Home
							</Link>
							<Link
								to="/courses"
								className="text-sm text-white hover:text-white/80 transition-colors"
							>
								Courses
							</Link>
							{/* theme toggle */}
							<button
								className="text-sm text-white hover:text-white/80 transition-colors"
								onClick={toggleTheme}
							>
								Toggle Theme
							</button>
							<div className="hidden md:flex gap-2">
								<Button
									asChild
									variant="outline"
									className="bg-transparent text-white border-white hover:bg-white/10"
								>
									<Link to="/auth/login">Log In</Link>
								</Button>
								<Button
									asChild
									className="bg-white text-primary hover:bg-white/90"
								>
									<Link to="/auth/signup">Sign Up</Link>
								</Button>
							</div>
						</div>
					</div>
				</div>

				<div className="container mx-auto px-4 py-20 flex flex-col md:flex-row items-center dark:bg-black">
					<div className="md:w-1/2 mb-10 md:mb-0">
						<h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
							Learn Without Limits
						</h1>
						<p className="text-xl text-white/90 mb-8">
							Access top-quality courses taught by expert instructors. Start
							your learning journey today.
						</p>
						<div className="flex flex-col sm:flex-row gap-4">
							<Button
								asChild
								size="lg"
								className="bg-white text-primary hover:bg-white/90"
							>
								<Link to="/auth/signup">Get Started</Link>
							</Button>
							<Button
								asChild
								size="lg"
								variant="outline"
								className="bg-transparent text-white border-white hover:bg-white/10"
							>
								<Link to="/courses">Browse Courses</Link>
							</Button>
						</div>
					</div>
					<div className="md:w-1/2 flex justify-center">
						<img
							src="/public/figma/students-learning.png"
							alt="Students learning"
							className="rounded-lg shadow-xl max-w-full h-auto"
						/>
					</div>
				</div>
			</header>

			{/* Features Section */}
			<section className="py-20">
				<div className="container mx-auto px-4">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold mb-4">Why Choose ByWay</h2>
						<p className="text-lg text-gray-600 max-w-2xl mx-auto">
							We provide a comprehensive learning experience with features
							designed to help you succeed.
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						<div className="bg-white p-8 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
							<div className="bg-primary/10 p-4 rounded-full mb-4">
								<BookOpen className="h-8 w-8 text-primary" />
							</div>
							<h3 className="text-xl font-bold mb-2">Diverse Course Library</h3>
							<p className="text-gray-600">
								Access thousands of courses across various disciplines, from
								programming to business.
							</p>
						</div>

						<div className="bg-white p-8 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
							<div className="bg-primary/10 p-4 rounded-full mb-4">
								<Award className="h-8 w-8 text-primary" />
							</div>
							<h3 className="text-xl font-bold mb-2">Certified Learning</h3>
							<p className="text-gray-600">
								Earn recognized certificates upon course completion to showcase
								your skills.
							</p>
						</div>

						<div className="bg-white p-8 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
							<div className="bg-primary/10 p-4 rounded-full mb-4">
								<Users className="h-8 w-8 text-primary" />
							</div>
							<h3 className="text-xl font-bold mb-2">Expert Instructors</h3>
							<p className="text-gray-600">
								Learn from industry professionals with real-world experience and
								expertise.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="bg-gray-50 py-20">
				<div className="container mx-auto px-4 text-center">
					<h2 className="text-3xl font-bold mb-4">
						Start Your Learning Journey Today
					</h2>
					<p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
						Join thousands of learners already advancing their careers with
						ByWay.
					</p>
					<Button asChild size="lg">
						<Link to="/auth/signup">Create Your Account</Link>
					</Button>
				</div>
			</section>

			{/* Footer */}
			<footer className="bg-gray-900 text-white py-12">
				<div className="container mx-auto px-4">
					<div className="grid grid-cols-1 md:grid-cols-4 gap-8">
						<div>
							<div className="flex items-center gap-2 mb-4">
								<GraduationCap className="h-8 w-8 text-primary" />
								<span className="text-xl font-bold">ByWay</span>
							</div>
							<p className="text-gray-400">
								Empowering learners worldwide with quality education.
							</p>
						</div>

						<div>
							<h4 className="text-lg font-semibold mb-4">Quick Links</h4>
							<ul className="space-y-2">
								<li>
									<Link
										to="/"
										className="text-gray-400 hover:text-white transition-colors"
									>
										Home
									</Link>
								</li>
								<li>
									<Link
										to="/courses"
										className="text-gray-400 hover:text-white transition-colors"
									>
										Courses
									</Link>
								</li>
								<li>
									<Link
										to="/about"
										className="text-gray-400 hover:text-white transition-colors"
									>
										About Us
									</Link>
								</li>
								<li>
									<Link
										to="/contact"
										className="text-gray-400 hover:text-white transition-colors"
									>
										Contact
									</Link>
								</li>
							</ul>
						</div>

						<div>
							<h4 className="text-lg font-semibold mb-4">Categories</h4>
							<ul className="space-y-2">
								<li>
									<Link
										to="/categories/programming"
										className="text-gray-400 hover:text-white transition-colors"
									>
										Programming
									</Link>
								</li>
								<li>
									<Link
										to="/categories/business"
										className="text-gray-400 hover:text-white transition-colors"
									>
										Business
									</Link>
								</li>
								<li>
									<Link
										to="/categories/design"
										className="text-gray-400 hover:text-white transition-colors"
									>
										Design
									</Link>
								</li>
								<li>
									<Link
										to="/categories/marketing"
										className="text-gray-400 hover:text-white transition-colors"
									>
										Marketing
									</Link>
								</li>
							</ul>
						</div>

						<div>
							<h4 className="text-lg font-semibold mb-4">Legal</h4>
							<ul className="space-y-2">
								<li>
									<Link
										to="/terms"
										className="text-gray-400 hover:text-white transition-colors"
									>
										Terms of Service
									</Link>
								</li>
								<li>
									<Link
										to="/privacy"
										className="text-gray-400 hover:text-white transition-colors"
									>
										Privacy Policy
									</Link>
								</li>
								<li>
									<Link
										to="/cookies"
										className="text-gray-400 hover:text-white transition-colors"
									>
										Cookie Policy
									</Link>
								</li>
							</ul>
						</div>
					</div>

					<div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
						<p>© {new Date().getFullYear()} ByWay. All rights reserved.</p>
					</div>
				</div>
			</footer>
		</div>
	);
};

export default HomePage;
