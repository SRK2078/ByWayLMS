import React from 'react';
import { BookOpen, Clock, BarChart, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useAuth } from '../modules/auth/hooks/useAuth';

const DashboardPage = () => {
  const { user } = useAuth();
  
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-gray-500">
          Welcome back, {user?.firstName || user?.username}! Here's an overview of your learning progress.
        </p>
      </header>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Courses In Progress</h3>
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <p className="text-2xl font-bold">3</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Hours Learned</h3>
            <Clock className="h-5 w-5 text-primary" />
          </div>
          <p className="text-2xl font-bold">12.5</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Avg. Score</h3>
            <BarChart className="h-5 w-5 text-primary" />
          </div>
          <p className="text-2xl font-bold">92%</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Certificates</h3>
            <Award className="h-5 w-5 text-primary" />
          </div>
          <p className="text-2xl font-bold">2</p>
        </div>
      </div>
      
      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold mb-4">Continue Learning</h2>
        <div className="space-y-4">
          <div className="border-b border-gray-100 pb-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium">React Fundamentals</h3>
                <p className="text-sm text-gray-500">Module 3: Hooks and State Management</p>
              </div>
              <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded">75% Complete</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full mt-2">
              <div className="h-full bg-primary rounded-full" style={{ width: '75%' }}></div>
            </div>
            <div className="mt-3">
              <Button size="sm">Continue</Button>
            </div>
          </div>
          
          <div className="border-b border-gray-100 pb-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium">TypeScript for Beginners</h3>
                <p className="text-sm text-gray-500">Module 2: Interfaces and Types</p>
              </div>
              <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded">40% Complete</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full mt-2">
              <div className="h-full bg-primary rounded-full" style={{ width: '40%' }}></div>
            </div>
            <div className="mt-3">
              <Button size="sm">Continue</Button>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium">Node.js API Development</h3>
                <p className="text-sm text-gray-500">Module 1: Introduction to Express</p>
              </div>
              <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded">10% Complete</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full mt-2">
              <div className="h-full bg-primary rounded-full" style={{ width: '10%' }}></div>
            </div>
            <div className="mt-3">
              <Button size="sm">Continue</Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Recommended Courses */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold mb-4">Recommended For You</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="border border-gray-100 rounded-lg overflow-hidden">
            <img 
              src="/public/figma/course-thumbnail-1.png" 
              alt="Course thumbnail" 
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="font-medium">Advanced React Patterns</h3>
              <p className="text-sm text-gray-500 mt-1">Learn advanced React design patterns and architecture</p>
              <div className="flex justify-between items-center mt-3">
                <span className="text-sm font-medium">$49.99</span>
                <Button size="sm" variant="outline">View Course</Button>
              </div>
            </div>
          </div>
          
          <div className="border border-gray-100 rounded-lg overflow-hidden">
            <img 
              src="/public/figma/course-thumbnail-2.png" 
              alt="Course thumbnail" 
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="font-medium">Full Stack Development</h3>
              <p className="text-sm text-gray-500 mt-1">Build complete web applications with React and Node.js</p>
              <div className="flex justify-between items-center mt-3">
                <span className="text-sm font-medium">$79.99</span>
                <Button size="sm" variant="outline">View Course</Button>
              </div>
            </div>
          </div>
          
          <div className="border border-gray-100 rounded-lg overflow-hidden">
            <img 
              src="/public/figma/course-thumbnail-3.png" 
              alt="Course thumbnail" 
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="font-medium">UI/UX Design Fundamentals</h3>
              <p className="text-sm text-gray-500 mt-1">Learn the principles of effective UI/UX design</p>
              <div className="flex justify-between items-center mt-3">
                <span className="text-sm font-medium">$59.99</span>
                <Button size="sm" variant="outline">View Course</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;