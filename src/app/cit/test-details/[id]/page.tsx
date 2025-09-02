"use client";

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Calendar, Clock, Users, BookOpen, ArrowLeft, Play, AlertCircle } from 'lucide-react';
import { apiService } from '@/lib/api';
import { useAuthStore } from '@/lib/authStore';
import Link from 'next/link';
import type { CITTestsApiResponse, InternshipTest } from '../../page';

interface TestDetails {
  id: string;
  title: string;
  description: string;
  startDate: string;
  duration: string;
  maxParticipants: number;
  registeredParticipants: number;
  status: "upcoming" | "ongoing" | "completed";
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  instructions: string[];
  topics: string[];
}

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner":
      return "bg-green-100 text-green-800";
    case "Intermediate":
      return "bg-yellow-100 text-yellow-800";
    case "Advanced":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "upcoming":
      return "bg-blue-100 text-blue-800";
    case "ongoing":
      return "bg-green-100 text-green-800";
    case "completed":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function TestDetailsPage() {
  const [testDetails, setTestDetails] = useState<TestDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const params = useParams();
  const { /* user, isAuthenticated */ } = useAuthStore();
  const testId = params.id as string;

  useEffect(() => {
    const fetchTestDetails = async () => {
      try {
        setLoading(true);
        const response = await apiService.getCITTests();
        const data = response.data as CITTestsApiResponse;
        const tests = data.tests || [];
        const test = (tests.find((t: InternshipTest) => t.id === testId) as TestDetails | undefined);
        
        if (test) {
          setTestDetails(test);
        } else {
          setError('Test not found');
        }
      } catch (err) {
        setError('Failed to load test details');
        console.error('Error fetching test details:', err);
      } finally {
        setLoading(false);
      }
    };

    if (testId) {
      fetchTestDetails();
    }
  }, [testId]);

  const handleStartTest = () => {
    if (testDetails) {
      router.replace(`/cit/test/${testDetails.id}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading test details...</p>
        </div>
      </div>
    );
  }

  if (error || !testDetails) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">{error || 'Test not found'}</p>
          <Link href="/cit" className="text-blue-600 hover:text-blue-800">
            Back to Tests
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Link 
            href="/cit" 
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Tests
          </Link>
        </div>
      </div>

      {/* Test Details Card */}
      <div className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/40">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">{testDetails.title}</h1>
              <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">{testDetails.description}</p>
              <div className="flex justify-center gap-4">
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(testDetails.status)}`}>
                  {testDetails.status.charAt(0).toUpperCase() + testDetails.status.slice(1)}
                </span>
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getDifficultyColor(testDetails.difficulty)}`}>
                  {testDetails.difficulty}
                </span>
              </div>
            </div>

            {/* Test Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-blue-50/50 rounded-xl">
                  <Calendar className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-500">Start Date</p>
                    <p className="font-medium text-gray-800">
                      {new Date(testDetails.startDate).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-purple-50/50 rounded-xl">
                  <Clock className="w-6 h-6 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-medium text-gray-800">{testDetails.duration}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-green-50/50 rounded-xl">
                  <Users className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-500">Participants</p>
                    <p className="font-medium text-gray-800">
                      {testDetails.registeredParticipants}/{testDetails.maxParticipants}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-indigo-50/50 rounded-xl">
                  <BookOpen className="w-6 h-6 text-indigo-600" />
                  <div>
                    <p className="text-sm text-gray-500">Category</p>
                    <p className="font-medium text-gray-800">{testDetails.category}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Registration Progress</span>
                <span className="text-sm text-gray-600">
                  {Math.round((testDetails.registeredParticipants / testDetails.maxParticipants) * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${(testDetails.registeredParticipants / testDetails.maxParticipants) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Topics */}
            {testDetails.topics && testDetails.topics.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Topics Covered</h3>
                <div className="flex flex-wrap gap-2">
                  {testDetails.topics.map((topic, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Instructions */}
            {testDetails.instructions && testDetails.instructions.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Test Instructions</h3>
                <div className="space-y-2">
                  {testDetails.instructions.map((instruction, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">{instruction}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Start Test Button */}
            <div className="text-center">
              <button
                onClick={handleStartTest}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 mx-auto shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Play className="w-5 h-5" />
                Start Test
              </button>
              <p className="text-sm text-gray-500 mt-3">
                Make sure you have a stable internet connection before starting
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 