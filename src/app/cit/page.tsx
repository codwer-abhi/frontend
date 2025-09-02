"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, Users, BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";
import { apiService } from "../../lib/api";
import { useAuthStore } from "../../lib/authStore";
import Navbar from "@/components/Navbar";
import { DOMAINS as STATIC_DOMAINS } from "@/types/domains";

export interface InternshipTest {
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
}

export interface CITTestsApiResponse {
  tests?: InternshipTest[];
}

interface CITRegistrationStatusApiResponse {
  registered?: boolean;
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

function getCookie(name: string) {
  if (typeof document === "undefined") return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
}

function RegistrationModal({
  open,
  onClose,
  onSuccess,
  testId,
  defaultDomain,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: (userId: string) => void;
  testId: string;
  defaultDomain: string;
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    domain: defaultDomain,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [domains, setDomains] = useState<string[]>(STATIC_DOMAINS);

  useEffect(() => {
    // apiService.request('/domains').then(res => {
    //   if (!res.error && Array.isArray(res.data)) setDomains(res.data.map((d: { name: string }) => d.name));
    // });

    setDomains(STATIC_DOMAINS);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const API_BASE_URL =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://shikshartgamifiedlms.onrender.com/api";
      const res = await fetch(`${API_BASE_URL}/citregistrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, testId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");
      if (data.userId) {
        localStorage.setItem("user_id", data.userId);
        onSuccess(data.userId);
      }
    } catch (err: unknown) {
      let errorMsg = "Registration failed";
      if (err instanceof Error) errorMsg = err.message;
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md relative animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold mb-4 text-center">
          Register for Test
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full border px-3 py-2 rounded"
            required
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full border px-3 py-2 rounded"
            required
          />
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full border px-3 py-2 rounded"
            required
          />
          <select
            name="domain"
            value={form.domain}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          >
            <option value="">Select Interested Domain</option>
            {domains.map((d: string) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 disabled:opacity-60"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function CITPage() {
  const [tests, setTests] = useState<InternshipTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [registrationStatus, setRegistrationStatus] = useState<
    Record<string, boolean>
  >({});
  const { user, isAuthenticated } = useAuthStore();
  const [showModal, setShowModal] = useState(false);
  const [selectedTest, setSelectedTest] = useState<InternshipTest | null>(null);

  useEffect(() => {
    const fetchTests = async () => {
      setLoading(true);
      const res = await apiService.getCITTests();
      const data = res.data as CITTestsApiResponse;
      if (data && data.tests) {
        setTests(data.tests);
      }
      setLoading(false);
    };
    fetchTests();
  }, []);

  useEffect(() => {
    if (!isAuthenticated || !user) return;
    const fetchStatuses = async () => {
      const statuses: Record<string, boolean> = {};
      await Promise.all(
        tests.map(async (test) => {
          const res = await apiService.getCITRegistrationStatus(test.id);
          const data = res.data as CITRegistrationStatusApiResponse;
          statuses[test.id] = !!(data && data.registered);
        }),
      );
      setRegistrationStatus(statuses);
    };
    if (tests.length > 0) fetchStatuses();
  }, [isAuthenticated, user, tests]);

  useEffect(() => {
    // If registered cookie is set, mark all as registered
    if (getCookie("cit_registered") === "true") {
      setRegistrationStatus(() => {
        const allRegistered: Record<string, boolean> = {};
        tests.forEach((test) => {
          allRegistered[test.id] = true;
        });
        return allRegistered;
      });
    }
  }, [tests]);

  const handleRegisterClick = (test: InternshipTest) => {
    setSelectedTest(test);
    setShowModal(true);
  };
  const handleModalClose = () => {
    setShowModal(false);
    setSelectedTest(null);
  };
  const handleModalSuccess = () => {
    setShowModal(false);
    setSelectedTest(null);
    // Optionally update registrationStatus here
    if (selectedTest) {
      setRegistrationStatus((prev) => ({ ...prev, [selectedTest.id]: true }));
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Hero Section */}
        <section className="relative py-20 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <div className=" backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/40 mb-12">
              <h1 className="text-5xl font-bold text-gray-800 mb-6">
                Common Internship Test (CIT)
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Register for scheduled internship tests and demonstrate your
                skills to top companies. Our comprehensive testing system helps
                you showcase your expertise in your chosen field.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <span>Scheduled Tests</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-purple-600" />
                  <span>Countdown Timer</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-green-600" />
                  <span>Live Competition</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Available Tests */}
        <section className="px-6 pb-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Available Internship Tests
            </h2>
            {loading ? (
              <div className="text-center text-gray-500 py-12">
                Loading tests...
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {tests.map((test) => (
                  <div
                    key={test.id}
                    className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                          {test.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3">
                          {test.description}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(test.status)}`}
                      >
                        {test.status.charAt(0).toUpperCase() +
                          test.status.slice(1)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <span>
                          {new Date(test.startDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4 text-purple-600" />
                        <span>{test.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Users className="w-4 h-4 text-green-600" />
                        <span>
                          {test.registeredParticipants}/{test.maxParticipants}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <BookOpen className="w-4 h-4 text-indigo-600" />
                        <span>{test.category}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(test.difficulty)}`}
                      >
                        {test.difficulty}
                      </span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                          style={{
                            width: `${(test.registeredParticipants / test.maxParticipants) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      {registrationStatus[test.id] ? (
                        <Link
                          href={`/cit/test-details/${test.id}`}
                          className="flex-1"
                        >
                          <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2">
                            <span>View Details</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </Link>
                      ) : (
                        <button
                          onClick={() => handleRegisterClick(test)}
                          className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 disabled:opacity-60"
                        >
                          Register Now
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
        <RegistrationModal
          open={showModal}
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
          testId={selectedTest?.id || ""}
          defaultDomain={selectedTest?.category || ""}
        />
      </div>
    </>
  );
}
