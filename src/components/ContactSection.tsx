import React, { useState } from 'react';
import { 
  Send, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Sparkles, 
  Copy, 
  Check, 
  MessageSquare,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { api } from '../services/api';
import { Profile } from '../types';

interface ContactSectionProps {
  profile: Profile;
  darkMode: boolean;
  onMessageSentSuccess?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  darkMode,
  onMessageSentSuccess
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill out your name, email, and message.');
      return;
    }

    setIsSubmitting(true);
    try {
      await api.sendMessage(formData);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      try {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      } catch (err) {}
      if (onMessageSentSuccess) onMessageSentSuccess();
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to deliver message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="contact"
      className={`py-24 border-t ${
        darkMode ? 'bg-slate-950/80 border-slate-850' : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
            <Send className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Get in Touch & Start a Conversation
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Whether you have a full-stack engineering role, architecture consulting need, or an exciting project in mind, my inbox is always open.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct Channels & Bio Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Contact Card */}
            <div className={`p-6 sm:p-8 rounded-2xl border ${
              darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-lg'
            }`}>
              <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Contact Information
              </h3>

              <div className="space-y-5">
                {/* Email Item */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs uppercase font-semibold tracking-wider text-slate-400">
                      Direct Email
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <a
                        href={`mailto:${profile.email}`}
                        className={`text-sm font-semibold hover:underline truncate ${darkMode ? 'text-white' : 'text-slate-900'}`}
                      >
                        {profile.email}
                      </a>
                      <button
                        onClick={copyEmail}
                        title="Copy email"
                        className={`p-1.5 rounded-lg border text-xs flex items-center gap-1 transition-colors ${
                          darkMode ? 'border-slate-700 text-slate-300 hover:text-white' : 'border-slate-300 text-slate-700 hover:text-black'
                        }`}
                      >
                        {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Location Item */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-semibold tracking-wider text-slate-400">
                      Location & Timezone
                    </div>
                    <div className={`text-sm font-semibold mt-0.5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {profile.location}
                    </div>
                  </div>
                </div>

                {/* Response Time Item */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-semibold tracking-wider text-slate-400">
                      Response Speed
                    </div>
                    <div className={`text-sm font-semibold mt-0.5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Typically replies within 12 - 24 hours
                    </div>
                  </div>
                </div>
              </div>

              {/* Schedule 15-min call button */}
              <div className="mt-8 pt-6 border-t border-slate-800/60">
                <button
                  onClick={() => setShowScheduleModal(true)}
                  id="btn-schedule-chat"
                  className={`w-full py-3 px-4 rounded-xl font-medium text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 ${
                    darkMode
                      ? 'border-indigo-500/40 bg-indigo-950/30 text-indigo-300 hover:bg-indigo-950/60'
                      : 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                  }`}
                >
                  <Calendar className="w-4 h-4 text-indigo-400" />
                  <span>Schedule a 15-Min Intro Call</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Form Panel (7 cols) */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-2xl border ${
              darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-lg'
            }`}>
              <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Send a Direct Message
              </h3>
              <p className={`text-xs sm:text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                This message is stored in the persistent database and alerts Nikeshwanth immediately.
              </p>

              {submitSuccess ? (
                <div className="p-6 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-center space-y-3 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-emerald-400">
                    Message Delivered Successfully!
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Thank you for reaching out. Your inquiry has been saved to the portfolio database. I will review it and get back to you promptly.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-2 text-xs font-semibold text-emerald-400 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        id="input-contact-name"
                        className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                          darkMode ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                        }`}
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        id="input-contact-email"
                        className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                          darkMode ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Full-Stack Lead Opportunity / Consulting Inquiry"
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      id="input-contact-subject"
                      className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                        darkMode ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell me about your team, tech stack, timeline, or project goals..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      id="input-contact-message"
                      className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                        darkMode ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    id="btn-submit-message"
                    className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-md shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Storing message in database...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message to Database</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Schedule 15-min Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setShowScheduleModal(false)} />
          <div className={`relative w-full max-w-md p-6 rounded-2xl border shadow-2xl z-10 ${
            darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-400" />
              <span>Schedule 15-Min Intro Chat</span>
            </h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Select your preferred time window for an informal video call to discuss engineering roles, project architecture, or consulting contracts.
            </p>
            <div className="space-y-2 mb-6">
              {['Tomorrow at 2:00 PM PST', 'Wednesday at 10:30 AM PST', 'Thursday at 4:00 PM PST'].map((slot, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    alert(`Slot requested: ${slot}. Nikeshwanth will confirm via calendar invitation!`);
                    setShowScheduleModal(false);
                  }}
                  className={`w-full p-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-colors ${
                    darkMode ? 'bg-slate-950 border-slate-800 hover:border-indigo-500 text-slate-200' : 'bg-slate-50 border-slate-300 hover:border-indigo-500 text-slate-800'
                  }`}
                >
                  <span>{slot}</span>
                  <span className="text-indigo-400">Select →</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowScheduleModal(false)}
              className="w-full py-2 rounded-xl text-xs font-semibold bg-slate-800 text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
