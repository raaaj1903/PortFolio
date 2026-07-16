import React, { useState } from "react";
import { Mail, Send, CheckCircle, Loader, User, MessageSquare, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Contact({ personalInfo }) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message text is required";
    } else if (formData.message.trim().length < 15) {
      newErrors.message = "Please write a message with at least 15 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
    }, 1800);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", message: "" });
    setErrors({});
    setSuccess(false);
  };

  // Custom Inline SVGs for Kaggle and LeetCode since Lucide doesn't export them
  const KaggleIcon = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.825 2.385c-.12 0-.24.03-.33.09l-7.38 6.78-2.61-2.4c-.09-.09-.24-.15-.39-.15H4.26c-.3 0-.54.24-.54.54v13.5c0 .3.24.54.54.54h3.855c.3 0 .54-.24.54-.54V11.235l7.98 7.305c.09.09.24.15.39.15h3.855c.42 0 .69-.45.45-.78L13.125 10.89l7.755-7.395c.24-.33-.03-.78-.45-.78h-1.605z" />
    </svg>
  );

  const LeetCodeIcon = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.102 17.93l-2.69 2.6c-.754.726-1.98.726-2.733 0l-7.443-7.15c-.755-.727-.755-1.907 0-2.634l2.69-2.587c.754-.726 1.98-.726 2.733 0l7.443 7.15c.755.727.755 1.907 0 2.634zm-3.69-12.72c-.754-.726-1.98-.726-2.733 0l-7.443 7.15c-.755.727-.755 1.907 0 2.634l2.69 2.586c.754.726 1.98.726 2.733 0l7.443-7.15c.755-.727.755-1.907 0-2.634l-2.69-2.586zm7.228 9.53l-2.69-2.587c-.754-.726-.754-1.907 0-2.634l7.443-7.15c.755-.727 1.98-.727 2.733 0l2.69 2.587c.755.727.755 1.907 0 2.634l-7.443 7.15c-.754.726-1.98.726-2.733 0z" />
    </svg>
  );

  const GitHubIcon = (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );

  const LinkedInIcon = (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );

  return (
    <section id="contact" className="py-20 bg-slate-50/50 border-t border-gray-200/40 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-left mb-12">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 uppercase tracking-tight">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-accent-blue rounded-full mt-2.5"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-stretch">
          
          {/* Left panel: Info & Socials */}
          <div className="md:col-span-5 flex flex-col justify-between space-y-8 bg-white border border-gray-200/80 p-6 md:p-8 rounded-2xl shadow-sm text-left">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg text-slate-800">Let's discuss a project</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                If you are looking for an energetic Data Analyst or Machine Learning Engineer to join your team, drop me a message. I'm open to full-time opportunities and internships.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-slate-600 font-mono">
                <Mail className="w-4 h-4 text-accent-blue shrink-0" />
                <span>{personalInfo.email}</span>
              </div>
            </div>

            {/* Social Grid */}
            <div className="space-y-3.5 pt-4 border-t border-slate-50">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Find me on</span>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-slate-50 border border-gray-200/60 rounded-xl text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/20 transition-all shadow-inner"
                  title="LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>

                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-slate-50 border border-gray-200/60 rounded-xl text-slate-500 hover:text-black hover:border-slate-300 hover:bg-slate-100 transition-all shadow-inner"
                  title="GitHub"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>

                <a
                  href={personalInfo.socials.kaggle}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-slate-50 border border-gray-200/60 rounded-xl text-slate-500 hover:text-sky-600 hover:border-sky-200 hover:bg-sky-50/20 transition-all shadow-inner"
                  title="Kaggle"
                >
                  <KaggleIcon className="w-4 h-4" />
                </a>

                <a
                  href={personalInfo.socials.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-slate-50 border border-gray-200/60 rounded-xl text-slate-500 hover:text-amber-600 hover:border-amber-200 hover:bg-amber-50/20 transition-all shadow-inner"
                  title="LeetCode"
                >
                  <LeetCodeIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right panel: Contact Form */}
          <div className="md:col-span-7 bg-white border border-gray-200/80 p-6 md:p-8 rounded-2xl shadow-sm text-left relative flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4 w-full"
                >
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Alex Mercer"
                        disabled={submitting}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full pl-10 pr-4 py-2.5 bg-slate-50/50 border rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-1 transition-all ${
                          errors.name
                            ? "border-red-400/50 focus:border-red-500 focus:ring-red-500"
                            : "border-gray-200 focus:border-accent-blue focus:ring-accent-blue"
                        }`}
                      />
                    </div>
                    {errors.name && (
                      <span className="text-[10px] text-red-500 font-semibold mt-1.5 block flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="alex@company.com"
                        disabled={submitting}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full pl-10 pr-4 py-2.5 bg-slate-50/50 border rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-1 transition-all ${
                          errors.email
                            ? "border-red-400/50 focus:border-red-500 focus:ring-red-500"
                            : "border-gray-200 focus:border-accent-blue focus:ring-accent-blue"
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <span className="text-[10px] text-red-500 font-semibold mt-1.5 block flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Inquiry Details
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                      <textarea
                        placeholder="Tell me about your role or project scope..."
                        rows="3"
                        disabled={submitting}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`w-full pl-10 pr-4 py-2.5 bg-slate-50/50 border rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-1 transition-all resize-none ${
                          errors.message
                            ? "border-red-400/50 focus:border-red-500 focus:ring-red-500"
                            : "border-gray-200 focus:border-accent-blue focus:ring-accent-blue"
                        }`}
                      />
                    </div>
                    {errors.message && (
                      <span className="text-[10px] text-red-500 font-semibold mt-1.5 block flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Action Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-accent-blue hover:bg-blue-600 text-white text-xs font-bold rounded-xl shadow-md transition-all focus:outline-none"
                  >
                    {submitting ? (
                      <>
                        <Loader className="w-4 h-4 animate-spin text-white" />
                        Transmitting Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Send Message
                      </>
                    )}
                  </button>

                </motion.form>
              ) : (
                /* Success screen */
                <motion.div
                  key="success-prompt"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-4"
                >
                  <div className="flex justify-center text-emerald-500 animate-bounce">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-800">Message Transmitted!</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out, <span className="font-bold text-slate-700">{formData.name}</span>. 
                    I've received your inquiry and will follow up with you at <span className="text-accent-blue font-bold font-mono">{formData.email}</span> shortly.
                  </p>
                  <button
                    onClick={handleReset}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-all border border-slate-200"
                  >
                    Dismiss Window
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
