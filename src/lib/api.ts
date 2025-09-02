import { Question } from '../types/index';



const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://shikshartgamifiedlms.onrender.com/api';

interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}

class ApiService {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  public async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      credentials: 'include',
      ...options,
    };

    // Add auth token if available
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        };
        if (config.headers && 'Authorization' in config.headers) {
          const headers = config.headers as Record<string, string | undefined>;
          console.log('Sending Authorization header:', headers.Authorization);
        }
      }
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        return {
          error: data.error || `HTTP error! status: ${response.status}`,
        };
      }

      return { data };
    } catch (error) {
      console.error('API request failed:', error);
      return {
        error: error instanceof Error ? error.message : 'Network error',
      };
    }
  }

  // Auth endpoints
  async register(userData: {
    name: string;
    email: string;
    password: string;
    role: string;
  }) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials: { email: string; password: string }) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  // Admin login endpoint
  async loginAdmin(credentials: { email: string; password: string }) {
    return this.request('/admin/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async getProfile() {
    return this.request('/admin/profile');
  }

  async logout() {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  // Dashboard endpoints
  async getDashboardSummary() {
    return this.request('/dashboard/summary');
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }

  // CIT endpoints
  async getCITTests() {
    return this.request('/cit/tests');
  }

  async getCITTestById(id: string) {
    return this.request(`/cit/tests/${id}`);
  }

  async registerForCITTest(testId: string) {
    const response = await this.request('/cit/register', {
      method: 'POST',
      body: JSON.stringify({ testId }),
    });
    // Store userId in localStorage if present in response
    const data = response.data as Record<string, unknown>;
    if (data && typeof data.userId === 'string') {
      localStorage.setItem('user_id', data.userId);
    }
    return response;
  }

  async registerForCITTestWithDetails(registrationData: {
    name: string;
    email: string;
    phone: string;
    domain: string;
    testId: string;
  }) {
    // Try the main route first, fallback to temporary route
    let response = await this.request('/citregistrations', {
      method: 'POST',
      body: JSON.stringify(registrationData),
    });
    
    // If main route fails, try fallback route
    if (response.error) {
      console.log('Main route failed, trying fallback route');
      response = await this.request('/citregistrations-fallback', {
        method: 'POST',
        body: JSON.stringify(registrationData),
      });
    }
    
    // Store userId in localStorage if present in response
    const data = response.data as Record<string, unknown>;
    if (data && typeof data.userId === 'string') {
      localStorage.setItem('user_id', data.userId);
    }
    return response;
  }

  async registerGeneral(registrationData: {
    name: string;
    email: string;
    phone: string;
    domain: string;
  }) {
    // Try the main route first, fallback to temporary route
    let response = await this.request('/citregistrations', {
      method: 'POST',
      body: JSON.stringify(registrationData),
    });
    
    // If main route fails, try fallback route
    if (response.error) {
      console.log('Main route failed, trying fallback route');
      response = await this.request('/citregistrations-fallback', {
        method: 'POST',
        body: JSON.stringify(registrationData),
      });
    }
    
    // Store userId in localStorage if present in response
    const data = response.data as Record<string, unknown>;
    if (data && typeof data.userId === 'string') {
      localStorage.setItem('user_id', data.userId);
    }
    return response;
  }

  async unregisterFromCITTest(testId: string) {
    return this.request('/cit/register', {
      method: 'DELETE',
      body: JSON.stringify({ testId }),
    });
  }

  async getCITRegistrationStatus(testId: string) {
    return this.request(`/cit/registration-status/${testId}`);
  }

  async getCITTestQuestions(testId: string) {
    return this.request(`/cit/tests/${testId}/questions`);
  }

  async submitCITTestAnswers(
    testId: string,
    answers: Array<{ questionId: string; selectedAnswer: number }>,
    timeTaken: number,
    userId: string
  ) {
    return this.request(`/cit/tests/${testId}/submit`, {
      method: 'POST',
      body: JSON.stringify({ answers, timeTaken, userId }),
    });
  }

  async getCITTestResults(testId: string) {
    return this.request(`/cit/tests/${testId}/results`);
  }

  // Admin endpoints
  async getUsers() {
    return this.request('/admin/users');
  }

  async getUserById(id: string) {
    return this.request(`/admin/users/${id}`);
  }

  async updateUser(id: string, userData: Record<string, unknown>) {
    return this.request(`/admin/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async deleteUser(id: string) {
    return this.request(`/admin/users/${id}`, {
      method: 'DELETE',
    });
  }

  async getPrograms() {
    return this.request('/admin/programs');
  }

  async getProgramById(id: string) {
    return this.request(`/admin/programs/${id}`);
  }

  async createProgram(programData: Record<string, unknown>) {
    return this.request('/admin/programs', {
      method: 'POST',
      body: JSON.stringify(programData),
    });
  }

  async updateProgram(id: string, programData: Record<string, unknown>) {
    return this.request(`/admin/programs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(programData),
    });
  }

  async deleteProgram(id: string) {
    return this.request(`/admin/programs/${id}`, {
      method: 'DELETE',
    });
  }

  async getContacts() {
    return this.request('/admin/contacts');
  }

  async getContactById(id: string) {
    return this.request(`/admin/contacts/${id}`);
  }

  async deleteContact(id: string) {
    return this.request(`/admin/contacts/${id}`, {
      method: 'DELETE',
    });
  }

  async getAdmins() {
    return this.request('/admin/admins');
  }

  async createAdmin(adminData: Record<string, unknown>) {
    return this.request('/admin/admins', {
      method: 'POST',
      body: JSON.stringify(adminData),
    });
  }

  async updateAdmin(id: string, adminData: Record<string, unknown>) {
    return this.request(`/admin/admins/${id}`, {
      method: 'PUT',
      body: JSON.stringify(adminData),
    });
  }

  async deleteAdmin(id: string) {
    return this.request(`/admin/admins/${id}`, {
      method: 'DELETE',
    });
  }

  async getAdminStats() {
    return this.request('/admin/stats');
  }

  async getSystemHealth() {
    return this.request('/admin/health');
  }

  // Students
  async getStudents() {
    return this.request('/admin/students');
  }

  async createStudent(studentData: Record<string, unknown>) {
    return this.request('/admin/students', {
      method: 'POST',
      body: JSON.stringify(studentData),
    });
  }

  async updateStudent(id: string, studentData: Record<string, unknown>) {
    return this.request(`/admin/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(studentData),
    });
  }

  async deleteStudent(id: string) {
    return this.request(`/admin/students/${id}`, {
      method: 'DELETE',
    });
  }

  // Companies
  async getCompanies() {
    return this.request('/admin/companies');
  }

  async createCompany(companyData: Record<string, unknown>) {
    return this.request('/admin/companies', {
      method: 'POST',
      body: JSON.stringify(companyData),
    });
  }

  async updateCompany(id: string, companyData: Record<string, unknown>) {
    return this.request(`/admin/companies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(companyData),
    });
  }

  async deleteCompany(id: string) {
    return this.request(`/admin/companies/${id}`, {
      method: 'DELETE',
    });
  }

  // Teachers
  async getTeachers() {
    return this.request('/admin/teachers');
  }

  async createTeacher(teacherData: Record<string, unknown>) {
    return this.request('/admin/teachers', {
      method: 'POST',
      body: JSON.stringify(teacherData),
    });
  }

  async updateTeacher(id: string, teacherData: Record<string, unknown>) {
    return this.request(`/admin/teachers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(teacherData),
    });
  }

  async deleteTeacher(id: string) {
    return this.request(`/admin/teachers/${id}`, {
      method: 'DELETE',
    });
  }

  // Freelancers
  async getFreelancers() {
    return this.request('/admin/freelancers');
  }

  async createFreelancer(freelancerData: Record<string, unknown>) {
    return this.request('/admin/freelancers', {
      method: 'POST',
      body: JSON.stringify(freelancerData),
    });
  }

  async updateFreelancer(id: string, freelancerData: Record<string, unknown>) {
    return this.request(`/admin/freelancers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(freelancerData),
    });
  }

  async deleteFreelancer(id: string) {
    return this.request(`/admin/freelancers/${id}`, {
      method: 'DELETE',
    });
  }

  // Instructors
  async getInstructors() {
    return this.request('/instructors');
  }

  async getInstructorById(id: string) {
    return this.request(`/instructors/${id}`);
  }

  // Admin CRUD for instructors
  async getAdminInstructors() {
    return this.request('/admin/instructors');
  }

  async createInstructor(instructorData: Record<string, unknown>) {
    return this.request('/admin/instructors', {
      method: 'POST',
      body: JSON.stringify(instructorData),
      headers: { 'Content-Type': 'application/json' },
    });
  }

  async updateInstructor(id: string, instructorData: Record<string, unknown>) {
    return this.request(`/admin/instructors/${id}`, {
      method: 'PUT',
      body: JSON.stringify(instructorData),
      headers: { 'Content-Type': 'application/json' },
    });
  }

  async deleteInstructor(id: string) {
    return this.request(`/admin/instructors/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService(API_BASE_URL);

// Helper function to store auth token
export const storeAuthToken = (token: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token);
  }
};

// Helper function to remove auth token
export const removeAuthToken = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
  }
};

// Helper function to get auth token
export const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
}; 


const createQuestion = (id: number, section: string, data: Partial<Question>): Question => {
  const defaults = {
    text: `This is a sample question for the ${section} section.`,
    options: [
      { label: 'a', text: `Option A for question ${id}` },
      { label: 'b', text: `Option B for question ${id}` },
      { label: 'c', text: `Option C for question ${id}` },
      { label: 'd', text: `Option D for question ${id}` },
    ],
  };
  return { ...defaults, ...data, id };
};

// --- Section A: General Aptitude (1-25) ---
const generalAptitudeQuestions: Question[] = [
  createQuestion(1, 'General Aptitude', {
    text: 'A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?',
    options: [
      { label: 'a', text: '120 metres' },
      { label: 'b', text: '180 metres' },
      { label: 'c', text: '324 metres' },
      { label: 'd', text: '150 metres' },
    ],
  }),
  createQuestion(2, 'General Aptitude', {
    text: 'The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, then the value of x is:',
    options: [
      { label: 'a', text: '15' },
      { label: 'b', text: '16' },
      { label: 'c', text: '18' },
      { label: 'd', text: '25' },
    ],
  }),
  createQuestion(3, 'General Aptitude', {
      text: 'What is the value of (2.75 * 2.75 * 2.75 - 2.25 * 2.25 * 2.25) / (2.75 * 2.75 + 2.75 * 2.25 + 2.25 * 2.25)?',
      options: [
          { label: 'a', text: '0.3' },
          { label: 'b', text: '0.5' },
          { label: 'c', text: '3' },
          { label: 'd', text: '5' },
      ],
  }),
  // Fill in the rest of Section A with placeholder questions
  ...Array.from({ length: 22 }, (_, i) => createQuestion(i + 4, 'General Aptitude', {})),
];


// --- Section B: Basic Reasoning (26-50) ---
const basicReasoningQuestions: Question[] = [
    createQuestion(26, 'Basic Reasoning', {
        text: 'Look at this series: 7, 10, 8, 11, 9, 12, ... What number should come next?',
        options: [
            { label: 'a', text: '7' },
            { label: 'b', text: '10' },
            { label: 'c', text: '12' },
            { label: 'd', text: '13' },
        ],
    }),
    createQuestion(27, 'Basic Reasoning', { // This is Question 27 (index 26)
      text: 'The following question, consists of an incomplete sentence or a sentence which is split into four parts. All four parts are jumbled up and are named as P, Q, R and S. These four parts are not given in their proper order. Arrange the jumbled parts of the sentence and find out which of the four combinations from the given options will correctly complete the sentence.',
      fillInTheBlankText: ['For some people patriotism ', ' as much as to any one country.'],
       options: [
        { label: 'a', text: 'is a noble virtue' },
        { label: 'b', text: 'means looking down on others' },
        { label: 'c', text: 'does not mean hatred for others' },
        { label: 'd', text: 'is not just about waving flags' },
      ],
    }),
     createQuestion(28, 'Basic Reasoning', {
        text: 'If FRIEND is coded as HUMJTK, how can CANDLE be written in that code?',
        options: [
            { label: 'a', text: 'EDRIRL' },
            { label: 'b', text: 'DCQHQK' },
            { label: 'c', text: 'ESJFME' },
            { label: 'd', text: 'FYOBOC' },
        ],
    }),
    // Fill in the rest of Section B with placeholder questions
    ...Array.from({ length: 22 }, (_, i) => createQuestion(i + 29, 'Basic Reasoning', {})),
];


// --- Section C: English (51-75) ---
const englishQuestions: Question[] = [
    createQuestion(51, 'English', {
        text: 'Choose the word which is the exact OPPOSITE of the word: ENORMOUS',
        options: [
            { label: 'a', text: 'Soft' },
            { label: 'b', text: 'Average' },
            { label: 'c', text: 'Tiny' },
            { label: 'd', text: 'Weak' },
        ],
    }),
    createQuestion(52, 'English', {
        text: 'Find the correctly spelt word.',
        options: [
            { label: 'a', text: 'Acomodate' },
            { label: 'b', text: 'Accommodate' },
            { label: 'c', text: 'Acommodate' },
            { label: 'd',text: 'Accomodate' },
        ],
    }),
    createQuestion(53, 'English', {
      text: 'Complete the sentence with the most suitable option.',
      fillInTheBlankText: ['The new manager is popular ', ' his subordinates.'],
      options: [
        { label: 'a', text: 'by' },
        { label: 'b', text: 'with' },
        { label: 'c', text: 'for' },
        { label: 'd', text: 'to' },
      ],
    }),
    // Fill in the rest of Section C with placeholder questions
    ...Array.from({ length: 22 }, (_, i) => createQuestion(i + 54, 'English', {})),
];

// --- Section D: Current Affairs (76-100) ---
const currentAffairsQuestions: Question[] = [
    createQuestion(76, 'Current Affairs', {
        text: 'Which country hosted the G20 Summit in 2023?',
        options: [
            { label: 'a', text: 'Brazil' },
            { label: 'b', text: 'India' },
            { label: 'c', text: 'South Africa' },
            { label: 'd', text: 'Indonesia' },
        ],
    }),
    createQuestion(77, 'Current Affairs', {
        text: 'What is the name of the AI chatbot developed by OpenAI that gained widespread attention in 2023?',
        options: [
            { label: 'a', text: 'Bard' },
            { label: 'b', text: 'Llama' },
            { label: 'c', text: 'ChatGPT' },
            { label: 'd', text: 'Claude' },
        ],
    }),
    createQuestion(78, 'Current Affairs', {
        text: 'The 2024 Summer Olympics are scheduled to be held in which city?',
        options: [
            { label: 'a', text: 'Los Angeles' },
            { label: 'b', text: 'Tokyo' },
            { label: 'c', text: 'Paris' },
            { label: 'd', text: 'Brisbane' },
        ],
    }),
    // Fill in the rest of Section D with placeholder questions
    ...Array.from({ length: 22 }, (_, i) => createQuestion(i + 79, 'Current Affairs', {})),
];


const MOCK_QUESTIONS: Question[] = [
    ...generalAptitudeQuestions,
    ...basicReasoningQuestions,
    ...englishQuestions,
    ...currentAffairsQuestions
];

export const fetchQuestions = (): Promise<Question[]> => {
    return new Promise(resolve => {
        // Simulate network delay
        setTimeout(() => {
            resolve(MOCK_QUESTIONS);
        }, 500);
    });
};