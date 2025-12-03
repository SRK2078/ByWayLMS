import React, { useState } from "react";
import {
	GraduationCap,
	Menu,
	X,
	User,
	LogOut,
	Settings,
	BookOpen,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../modules/auth/hooks/useAuth";

interface MainLayoutProps {
	children: React.ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const { user, logout } = useAuth();

	const handleLogout = async () => {
		await logout();
	};

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Mobile sidebar overlay */}
			{sidebarOpen && (
				<div
					className="fixed inset-0 bg-black/50 z-40 lg:hidden"
					onClick={() => setSidebarOpen(false)}
				/>
			)}

			{/* Sidebar */}
			<aside
				className={`
          fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-gray-200 
          transform transition-transform duration-200 ease-in-out 
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static
        `}
			>
				<div className="flex flex-col h-full">
					{/* Sidebar header */}
					<div className="flex items-center justify-between px-4 py-5 border-b border-gray-200">
						<Link to="/" className="flex items-center gap-2">
							<GraduationCap className="h-7 w-7 text-primary" />
							<span className="text-xl font-bold">ByWay</span>
						</Link>
						<button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
							<X className="h-5 w-5 text-gray-500" />
						</button>
					</div>

					{/* Sidebar content */}
					<nav className="flex-grow px-4 py-6 space-y-6">
						<div className="space-y-1">
							<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
								Main
							</p>
							<Link
								to="/dashboard"
								className="flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-100"
							>
								<BookOpen className="mr-3 h-5 w-5 text-gray-500" />
								Dashboard
							</Link>
							<Link
								to="/courses"
								className="flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-100"
							>
								<BookOpen className="mr-3 h-5 w-5 text-gray-500" />
								My Courses
							</Link>
						</div>

						<div className="space-y-1">
							<p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
								Account
							</p>
							<Link
								to="/profile"
								className="flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-100"
							>
								<User className="mr-3 h-5 w-5 text-gray-500" />
								Profile
							</Link>
							<Link
								to="/settings"
								className="flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-100"
							>
								<Settings className="mr-3 h-5 w-5 text-gray-500" />
								Settings
							</Link>
							<button
								onClick={handleLogout}
								className="w-full flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-100"
							>
								<LogOut className="mr-3 h-5 w-5 text-gray-500" />
								Logout
							</button>
						</div>
					</nav>
				</div>
			</aside>

			{/* Main content */}
			<div className="lg:pl-64">
				{/* Header */}
				<header className="bg-white border-b border-gray-200 sticky top-0 z-30">
					<div className="px-4 sm:px-6 lg:px-8">
						<div className="flex justify-between items-center h-16">
							<button
								className="text-gray-500 focus:outline-none lg:hidden"
								onClick={() => setSidebarOpen(true)}
							>
								<Menu className="h-6 w-6" />
							</button>

							<div className="flex items-center">
								{user && (
									<div className="flex items-center gap-2">
										<span className="text-sm font-medium text-gray-700">
											{user.username}
										</span>
									</div>
								)}
							</div>
						</div>
					</div>
				</header>

				{/* Page content */}
				<main className="py-6 px-4 sm:px-6 lg:px-8">{children}</main>
			</div>
		</div>
	);
};

export default MainLayout;
