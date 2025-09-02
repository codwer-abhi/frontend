"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  BookOpen,
  GraduationCap,
  Award,
  MapPin,
  Building2,
  Calendar,
  Briefcase,
  Code,
} from "lucide-react";
import GlassCardStatic from "@/components/GlassCardStatic";
import TextInput from "@/components/TextInput";
// import { apiService } from "@/lib/api";

type UserType = "student" | "freelancer" | "college" | "teacher";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  // Dynamic fields, make them optional as they depend on userType
  age?: number | string;
  institution?: string;
  course?: string;
  year?: number | string;
  experience?: number | string;
  skills?: string;
  portfolio?: string;
  rate?: number | string;
  subject?: string;
  qualification?: string;
  collegeName?: string;
  address?: string;
  accreditation?: string;
  establishedYear?: number | string;
  studentCount?: number | string;
  website?: string;
  password: string;
  confirmPassword: string;

  // this line is added for passing the value attribute dynamically for the Text Input Element element
  [key: string]: string | number | undefined;
}

interface FieldDef {
  name: string;
  label: string;
  type: string;
  icon: React.ComponentType<{ className?: string }>;
  placeholder?: string;
}

const commonFields: FieldDef[] = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    icon: User,
    placeholder: "Enter your full name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    icon: Mail,
    placeholder: "you@example.com",
  },
  {
    name: "phone",
    label: "Phone",
    type: "tel",
    icon: User,
    placeholder: "+91 98765 43210",
  },
  {
    name: "city",
    label: "City",
    type: "text",
    icon: MapPin,
    placeholder: "Mumbai",
  },
];

const fieldMap: Record<UserType, FieldDef[]> = {
  student: [
    {
      name: "age",
      label: "Age",
      type: "number",
      icon: Calendar,
      placeholder: "18",
    },
    {
      name: "institution",
      label: "Institution",
      type: "text",
      icon: Building2,
      placeholder: "Your college/university",
    },
    {
      name: "course",
      label: "Course",
      type: "text",
      icon: BookOpen,
      placeholder: "Computer Science",
    },
    {
      name: "year",
      label: "Year of Study",
      type: "number",
      icon: GraduationCap,
      placeholder: "2",
    },
  ],
  freelancer: [
    {
      name: "experience",
      label: "Years of Experience",
      type: "number",
      icon: Award,
      placeholder: "3",
    },
    {
      name: "skills",
      label: "Skills",
      type: "text",
      icon: Code,
      placeholder: "React, Node.js, Python",
    },
    {
      name: "portfolio",
      label: "Portfolio URL",
      type: "url",
      icon: Briefcase,
      placeholder: "https://myportfolio.com",
    },
    {
      name: "rate",
      label: "Hourly Rate (₹)",
      type: "number",
      icon: Award,
      placeholder: "500",
    },
  ],
  teacher: [
    {
      name: "subject",
      label: "Subject",
      type: "text",
      icon: BookOpen,
      placeholder: "Mathematics",
    },
    {
      name: "experience",
      label: "Years of Experience",
      type: "number",
      icon: Award,
      placeholder: "8",
    },
    {
      name: "qualification",
      label: "Qualification",
      type: "text",
      icon: GraduationCap,
      placeholder: "M.Sc, B.Ed",
    },
    {
      name: "institution",
      label: "Current Institution",
      type: "text",
      icon: Building2,
      placeholder: "XYZ School",
    },
  ],
  college: [
    {
      name: "collegeName",
      label: "College Name",
      type: "text",
      icon: Building2,
      placeholder: "ABC Institute of Technology",
    },
    {
      name: "email",
      label: "Official Email",
      type: "email",
      icon: Mail,
      placeholder: "admin@college.edu",
    },
    {
      name: "phone",
      label: "Contact Number",
      type: "tel",
      icon: User,
      placeholder: "+91 98765 43210",
    },
    {
      name: "address",
      label: "Address",
      type: "text",
      icon: MapPin,
      placeholder: "Complete college address",
    },
    {
      name: "accreditation",
      label: "Accreditation",
      type: "text",
      icon: Award,
      placeholder: "NAAC A+ / NBA",
    },
    {
      name: "establishedYear",
      label: "Established Year",
      type: "number",
      icon: Calendar,
      placeholder: "1990",
    },
    {
      name: "studentCount",
      label: "Student Count",
      type: "number",
      icon: User,
      placeholder: "5000",
    },
    {
      name: "website",
      label: "Website",
      type: "url",
      icon: Briefcase,
      placeholder: "https://college.edu",
    },
  ],
};

const RegistrationForm: React.FC = () => {
  const [userType, setUserType] = useState<UserType>("student");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    password: "",
    confirmPassword: "",
    // Initialize dynamic fields as empty or null
    age: "",
    institution: "",
    course: "",
    year: "",
    experience: "",
    skills: "",
    portfolio: "",
    rate: "",
    subject: "",
    qualification: "",
    collegeName: "",
    address: "",
    accreditation: "",
    establishedYear: "",
    studentCount: "",
    website: "",
  });

  const visibleFields = useMemo<FieldDef[]>(() => {
    if (!userType) return commonFields;
    // merge, deduplicating by name
    const extras = fieldMap[userType].filter(
      (f) => !commonFields.some((c) => c.name === f.name),
    );
    return [...commonFields, ...extras];
  }, [userType]);

  const handleChangeRole = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => setUserType(e.target.value as UserType);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log(formData);
    setIsSubmitting(true);

    // first build the backend for registering and then implement the frontend
    // await apiService.register({
    //   name: formData.fullName,
    //   email: formData.email,
    //   password: formData.password,
    //   role: userType,
    // });
    // await new Promise((r) => setTimeout(r, 2000));
    setIsSubmitting(false);
    alert("Registration successful!");
  };

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{
        background:
          "linear-gradient(135deg,#f8fafc 0%,#e2e8f0 50%,#cbd5e1 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            Join Our Community
          </h1>
          <p className="text-slate-600 text-lg">
            Register now and start your journey with us
          </p>
        </motion.div>

        {/* Card */}
        <GlassCardStatic className="p-8">
          <motion.form onSubmit={handleSubmit} layout className="space-y-6">
            {/* Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <label className="block text-lg font-semibold text-slate-800 mb-4">
                I am registering as a...
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "student", label: "Student", icon: "🎓" },
                  { value: "freelancer", label: "Freelancer", icon: "💼" },
                  { value: "college", label: "College", icon: "🏫" },
                  { value: "teacher", label: "Teacher", icon: "👨‍🏫" },
                ].map((option) => (
                  <motion.label
                    key={option.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`relative flex items-center gap-2 p-3 bg-white/10 backdrop-blur-sm border-2 rounded-lg cursor-pointer transition-all duration-300 hover:bg-white/15 hover:shadow-lg ${userType === option.value ? "border-blue-500 bg-blue-50/20 shadow-lg ring-2 ring-blue-500/20" : "border-white/20 hover:border-white/30"}`}
                  >
                    <input
                      type="radio"
                      name="userType"
                      value={option.value}
                      checked={userType === option.value}
                      onChange={handleChangeRole}
                      className="sr-only"
                    />
                    {/* Custom Radio */}
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${userType === option.value ? "border-blue-500 bg-blue-500" : "border-slate-300 bg-white/20"}`}
                    >
                      {userType === option.value && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-1.5 h-1.5 bg-white rounded-full"
                        />
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="hidden sm:inline text-lg flex-shrink-0">
                        {option.icon}
                      </span>
                      <span
                        className={`font-medium text-sm truncate transition-colors duration-300 ${userType === option.value ? "text-blue-700" : "text-slate-700"}`}
                      >
                        {option.label}
                      </span>
                    </div>
                    {userType === option.value && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 pointer-events-none"
                      />
                    )}
                  </motion.label>
                ))}
              </div>
            </motion.div>

            {/* Dynamic Fields */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {visibleFields.map((field, i) => (
                  <motion.div
                    key={field.name}
                    layout
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      transition: { duration: 0.4, delay: i * 0.1 },
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.8,
                      y: -20,
                      transition: { duration: 0.3 },
                    }}
                    className={
                      field.name === "address" || field.name === "skills"
                        ? "md:col-span-2"
                        : ""
                    }
                  >
                    <TextInput
                      {...field}
                      value={formData[field.name] ?? ""}
                      onChange={handleChange}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Submit */}
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="pt-6"
            >
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileTap={{ scale: 0.98 }}
                whileHover={{ scale: 1.02 }}
                className={`w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 ${isSubmitting ? "opacity-70 cursor-not-allowed" : "hover:from-blue-700 hover:to-purple-700"}`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </div>
                ) : (
                  "Complete Registration"
                )}
              </motion.button>
              <p className="text-center text-slate-600 text-sm mt-3">
                By registering, you agree to our Terms of Service and Privacy
                Policy
              </p>
            </motion.div>
          </motion.form>
        </GlassCardStatic>
      </div>
    </div>
  );
};

export default RegistrationForm;
