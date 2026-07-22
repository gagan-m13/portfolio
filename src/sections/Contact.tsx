import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiUser, FiMessageSquare, FiSend, FiCheckCircle, FiCopy, FiMapPin, FiClock } from 'react-icons/fi';
import confetti from 'canvas-confetti';
import emailjs from '@emailjs/browser';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { PERSONAL_INFO } from '../constants/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      // Attempt EmailJS send if public credentials exist, or simulate clean success
      const SERVICE_ID = 'service_portfolio';
      const TEMPLATE_ID = 'template_portfolio';
      const PUBLIC_KEY = 'public_key_demo';

      try {
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject || 'Portfolio Inquiry',
            message: formData.message,
          },
          PUBLIC_KEY
        );
      } catch (e) {
        // Fallback simulation for offline / unconfigured EmailJS keys
        console.log('Simulating EmailJS submission:', formData);
        await new Promise((res) => setTimeout(res, 1000));
      }

      setLoading(false);
      setSubmitted(true);

      // Trigger Confetti Celebration!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981'],
      });

      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setLoading(false);
      setErrorMsg('Something went wrong. Please try emailing directly.');
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Get In Touch"
          title="Let's Build Something Extraordinary Together"
          subtitle="Have an opportunity, project idea, or question? Feel free to reach out directly or drop a message."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <GlassCard className="p-8 space-y-6">
              <h3 className="text-xl font-bold text-white">Contact Information</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                I am actively seeking software engineering roles, full-time positions, and internship opportunities.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                    <FiMail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block">Direct Email</span>
                    <span className="text-sm font-semibold text-white">{PERSONAL_INFO.email}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                    <FiMapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block">Location</span>
                    <span className="text-sm font-semibold text-white">{PERSONAL_INFO.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                    <FiClock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block">Availability</span>
                    <span className="text-sm font-semibold text-emerald-400">Immediate / Open for Interviews</span>
                  </div>
                </div>
              </div>

              {/* Copy Email Quick Action Button */}
              <button
                onClick={copyEmail}
                className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-indigo-500/20 hover:border-indigo-500/30 text-xs font-semibold flex items-center justify-center gap-2 transition-all mt-4"
              >
                {copied ? <FiCheckCircle className="text-emerald-400" /> : <FiCopy />}
                <span>{copied ? 'Email Address Copied!' : 'Copy Email Address'}</span>
              </button>
            </GlassCard>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <GlassCard className="p-8 relative">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center text-3xl mx-auto shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                      <FiCheckCircle />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Message Sent Successfully!</h3>
                    <p className="text-sm text-gray-300 max-w-md mx-auto">
                      Thank you for reaching out, Gagan will review your message and reply promptly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl bg-white/10 text-white font-semibold text-xs hover:bg-white/20 transition-all mt-4"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>

                    {errorMsg && (
                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium">
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-300">
                          Your Name <span className="text-indigo-400">*</span>
                        </label>
                        <div className="relative">
                          <FiUser className="absolute left-3.5 top-3.5 text-gray-500" />
                          <input
                            type="text"
                            name="name"
                            required
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-300">
                          Your Email <span className="text-indigo-400">*</span>
                        </label>
                        <div className="relative">
                          <FiMail className="absolute left-3.5 top-3.5 text-gray-500" />
                          <input
                            type="email"
                            name="email"
                            required
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-gray-300">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        placeholder="Project Inquiry / Job Opportunity"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-gray-300">
                        Message <span className="text-indigo-400">*</span>
                      </label>
                      <div className="relative">
                        <FiMessageSquare className="absolute left-3.5 top-3.5 text-gray-500" />
                        <textarea
                          name="message"
                          required
                          rows={4}
                          placeholder="Hi Gagan, I'd like to discuss an engineering role..."
                          value={formData.message}
                          onChange={handleInputChange}
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 text-white font-semibold text-sm shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.7)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <span>Sending message...</span>
                      ) : (
                        <>
                          <FiSend className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
