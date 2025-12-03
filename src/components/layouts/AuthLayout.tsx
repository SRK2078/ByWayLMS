import { Outlet } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

const AuthLayout = () => {
	return (
		<div className="min-h-screen flex flex-col bg-gray-50">
			{/* Header */}
			<header className="bg-white border-b border-gray-200">
				<div className="container mx-auto px-4 py-4">
					<div className="flex justify-between items-center">
						<Link to="/" className="flex items-center gap-2">
							<GraduationCap className="h-8 w-8 text-primary" />
							<span className="text-xl font-bold">ByWay</span>
						</Link>

						<div className="flex items-center gap-4">
							<Link
								to="/"
								className="text-sm text-gray-600 hover:text-primary transition-colors"
							>
								Home
							</Link>
							<Link
								to="/courses"
								className="text-sm text-gray-600 hover:text-primary transition-colors"
							>
								Courses
							</Link>
						</div>
					</div>
				</div>
			</header>

			{/* Main content */}
			<main className="flex-grow flex items-center justify-center p-4">
				<Outlet />
			</main>

			{/* Footer */}
			<footer className="bg-white border-t border-gray-200 py-6">
				<div className="container mx-auto px-4">
					<div className="text-center text-sm text-gray-500">
						<p>© {new Date().getFullYear()} ByWay. All rights reserved.</p>
					</div>
				</div>
			</footer>
		</div>
	);
};

export default AuthLayout;
