import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  MapPin,
  Phone,
  Search,
  Trash2,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  PPL_COURSES,
  type CourseCategory,
  type PPLCourse,
} from '../data/pplData';

export type ModalMode = 'browse' | 'register' | 'guide';

interface RegistrationModalProps {
  isOpen: boolean;
  initialMode: ModalMode;
  initialCategory?: CourseCategory | 'All';
  preselectedCourseId?: string;
  onClose: () => void;
}

const CATEGORIES: (CourseCategory | 'All')[] = [
  'All',
  'Personal Enrichment',
  'Career & Professional',
  'Kids on Campus',
  'Fitness & Aquatics',
  'Online (Ed2Go)',
];

export function RegistrationModal({
  isOpen,
  initialMode,
  initialCategory = 'All',
  preselectedCourseId,
  onClose,
}: RegistrationModalProps) {
  const [mode, setMode] = useState<ModalMode>(initialMode);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | 'All'>(
    initialCategory
  );
  const [selectedTerm, setSelectedTerm] = useState<'All' | 'Winter 2026' | 'Spring/Summer 2026'>(
    'All'
  );
  const [cartIds, setCartIds] = useState<string[]>(() =>
    preselectedCourseId ? [preselectedCourseId] : ['ces-wheel-ceramics']
  );

  // Registration form state
  const [studentType, setStudentType] = useState<'first-time' | 'returning'>('first-time');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [ocelotId, setOcelotId] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [isYouthEnrollment, setIsYouthEnrollment] = useState(false);
  const [participantName, setParticipantName] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setSelectedCategory(initialCategory);
      setConfirmationRef(null);
      setFormError(null);
      if (preselectedCourseId) {
        setCartIds((prev) =>
          prev.includes(preselectedCourseId) ? prev : [...prev, preselectedCourseId]
        );
      }
    }
  }, [isOpen, initialMode, initialCategory, preselectedCourseId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PPL_COURSES.filter((course) => {
      const matchesCat =
        selectedCategory === 'All' || course.category === selectedCategory;
      const matchesTerm = selectedTerm === 'All' || course.term === selectedTerm;
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.code.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.location.toLowerCase().includes(q);
      return matchesCat && matchesTerm && matchesQuery;
    });
  }, [searchQuery, selectedCategory, selectedTerm]);

  const selectedCourses = useMemo(
    () => PPL_COURSES.filter((c) => cartIds.includes(c.id)),
    [cartIds]
  );

  const totalTuition = useMemo(
    () => selectedCourses.reduce((sum, c) => sum + c.tuition, 0),
    [selectedCourses]
  );

  const toggleCourse = (courseId: string) => {
    setCartIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const handleSubmitRegistration = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (selectedCourses.length === 0) {
      setFormError('Please select at least one PPL class before submitting.');
      return;
    }

    if (studentType === 'first-time') {
      if (!fullName.trim() || fullName.trim().length < 2) {
        setFormError('Please enter your full legal name.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setFormError('Please enter a valid email address for confirmation.');
        return;
      }
      if (phone.replace(/\D/g, '').length < 10) {
        setFormError('Please enter a 10-digit phone number.');
        return;
      }
      if (!streetAddress.trim()) {
        setFormError('Please enter your mailing address.');
        return;
      }
      if (isYouthEnrollment && !participantName.trim()) {
        setFormError('Please enter the student participant name for Kids on Campus.');
        return;
      }
    } else {
      if (!ocelotId.trim() || ocelotId.trim().length < 5) {
        setFormError(
          'Please enter your Schoolcraft User ID (e.g., j1234567) or student email.'
        );
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setFormError('Please enter your email address to receive your enrollment receipt.');
        return;
      }
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmationRef(`PPL-2026-${randomCode}`);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091732]/60 backdrop-blur-xs p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ppl-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-3xl shadow-xl border border-[#EAE5D9] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#0D224C] text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 id="ppl-modal-title" className="font-display font-semibold text-xl sm:text-2xl">
              Schoolcraft College PPL Registration
            </h2>
            <p className="text-sm text-slate-200 mt-0.5">
              Non-credit Personal &amp; Professional Learning · Livonia, MI &amp; Online
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-white bg-white/15 hover:bg-white/25 rounded-full text-sm font-semibold transition-colors cursor-pointer shrink-0"
            aria-label="Close registration window"
          >
            <X className="w-4 h-4" />
            <span>Close</span>
          </button>
        </div>

        {/* Mode Switcher Bar */}
        <div className="px-6 py-3.5 bg-[#FCFBF7] border-b border-[#EAE5D9] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('browse')}
              className={`px-4 py-2.5 min-h-[44px] rounded-full text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'browse'
                  ? 'bg-[#0F1D36] text-white'
                  : 'bg-[#F2EFE8] text-[#2A3444] hover:text-[#0F1D36]'
              }`}
            >
              1. Browse Classes ({PPL_COURSES.length})
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`px-4 py-2.5 min-h-[44px] rounded-full text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#E8A317] text-white'
                  : 'bg-[#F2EFE8] text-[#2A3444] hover:text-[#0F1D36]'
              }`}
            >
              2. Complete Registration ({selectedCourses.length})
            </button>
            <button
              type="button"
              onClick={() => setMode('guide')}
              className={`px-4 py-2.5 min-h-[44px] rounded-full text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'guide'
                  ? 'bg-[#0F1D36] text-white'
                  : 'bg-[#F2EFE8] text-[#2A3444] hover:text-[#0F1D36]'
              }`}
            >
              Phone &amp; Mail Help
            </button>
          </div>

          {selectedCourses.length > 0 && mode !== 'register' && (
            <button
              type="button"
              onClick={() => setMode('register')}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#E8A317] hover:bg-[#D18F0B] text-white text-sm font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer tabular-nums"
            >
              <span>
                Finish Registration ({selectedCourses.length} · ${totalTuition})
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* VIEW 1: BROWSE COURSES */}
          {mode === 'browse' && (
            <div className="space-y-6">
              {/* Filter Bar */}
              <div className="flex flex-col lg:flex-row lg:items-center gap-3 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ceramics, robotics, Excel, SCECH..."
                    aria-label="Search PPL courses"
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E8A317] focus:border-transparent"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={selectedTerm}
                    onChange={(e) =>
                      setSelectedTerm(
                        e.target.value as 'All' | 'Winter 2026' | 'Spring/Summer 2026'
                      )
                    }
                    aria-label="Filter by academic term"
                    className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-[#0F1D36] focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
                  >
                    <option value="All">All Terms</option>
                    <option value="Winter 2026">Winter 2026</option>
                    <option value="Spring/Summer 2026">Spring/Summer 2026</option>
                  </select>
                </div>
              </div>

              {/* Category Filter Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#0F1D36] text-white'
                          : 'bg-[#F1F2F4] text-[#4B5565] hover:bg-slate-200 hover:text-[#0F1D36]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Course List */}
              {filteredCourses.length === 0 ? (
                <div className="py-12 text-center bg-[#F8FAFC] rounded-2xl border border-slate-200">
                  <p className="font-display font-semibold text-[#0F1D36]">
                    No classes matched your current filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                      setSelectedTerm('All');
                    }}
                    className="mt-3 px-4 py-2 bg-[#E8A317] text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredCourses.map((course: PPLCourse) => {
                    const isSelected = cartIds.includes(course.id);
                    return (
                      <div
                        key={course.id}
                        className={`rounded-2xl p-4 border transition-colors flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[#F2FAFF] border-[#4FBDF8]'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="text-[11px] font-medium text-[#4B5565] tabular-nums">
                                {course.code} · {course.category} · {course.term}
                              </div>
                              <h3 className="mt-1 font-display font-bold text-base text-[#0F1D36]">
                                {course.title}
                              </h3>
                            </div>
                            <span className="font-display font-bold text-base text-[#0F1D36] tabular-nums shrink-0">
                              ${course.tuition}
                            </span>
                          </div>

                          <p className="mt-2 text-xs text-[#4B5565] leading-relaxed">
                            {course.summary}
                          </p>

                          <div className="mt-3 space-y-1 text-xs text-[#374151] tabular-nums">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3.5 h-3.5 text-[#E8A317] shrink-0" />
                              <span>
                                {course.dates} · {course.schedule}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-3.5 h-3.5 text-[#E8A317] shrink-0" />
                              <span>{course.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-3.5 h-3.5 text-[#E8A317] shrink-0" />
                              <span>
                                {course.audienceNote} · {course.seatsLeft} seats remaining
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => toggleCourse(course.id)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#0F1D36] text-white hover:bg-[#182C50]'
                                : 'bg-[#F1F2F4] text-[#0F1D36] hover:bg-slate-200'
                            }`}
                          >
                            {isSelected ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Selected for Registration</span>
                              </>
                            ) : (
                              <span>Select Class</span>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (!isSelected) toggleCourse(course.id);
                              setMode('register');
                            }}
                            className="text-xs font-semibold text-[#D18F0B] hover:text-[#0F1D36] cursor-pointer"
                          >
                            Register Now →
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* VIEW 2: REGISTRATION FORM OR CONFIRMATION */}
          {mode === 'register' && (
            <div>
              {confirmationRef ? (
                <div className="max-w-2xl mx-auto py-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="mt-4 font-display font-extrabold text-2xl text-[#0F1D36]">
                    Registration Request Confirmed
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5565]">
                    Confirmation Reference:{' '}
                    <span className="font-bold text-[#0F1D36] tabular-nums">
                      {confirmationRef}
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-[#4B5565] max-w-lg mx-auto">
                    A summary for {selectedCourses.length} class
                    {selectedCourses.length > 1 ? 'es' : ''} has been prepared for{' '}
                    <span className="font-semibold text-[#0F1D36]">{email}</span>. For tuition
                    payment questions or schedule updates, contact the Schoolcraft Answer Center at{' '}
                    <span className="font-semibold tabular-nums">734-462-4426</span>.
                  </p>

                  <div className="mt-6 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-5 text-left space-y-3">
                    {selectedCourses.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between text-sm border-b border-slate-200/80 last:border-b-0 pb-2.5 last:pb-0"
                      >
                        <div>
                          <div className="font-display font-bold text-[#0F1D36]">
                            {c.title} ({c.code})
                          </div>
                          <div className="text-xs text-[#4B5565]">
                            {c.dates} · {c.schedule} · {c.location}
                          </div>
                        </div>
                        <span className="font-bold text-[#0F1D36] tabular-nums">
                          ${c.tuition}
                        </span>
                      </div>
                    ))}
                    <div className="pt-3 border-t border-slate-300 flex items-center justify-between font-display font-bold text-base text-[#0F1D36] tabular-nums">
                      <span>Estimated Total Tuition</span>
                      <span>${totalTuition}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmationRef(null);
                        setMode('browse');
                      }}
                      className="px-5 py-2.5 bg-[#F1F2F4] hover:bg-slate-200 text-[#0F1D36] text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      Browse More Classes
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 bg-[#0F1D36] hover:bg-[#182C50] text-white text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left: Student Registration Form */}
                  <div className="lg:col-span-7">
                    <h3 className="font-display font-bold text-lg text-[#0F1D36]">
                      Choose Your Registration Pathway
                    </h3>
                    <p className="mt-1 text-xs text-[#4B5565]">
                      No degree application required. Select First-Time Student if you are new to
                      Schoolcraft PPL, or Returning Student to link your Ocelot Access profile.
                    </p>

                    {/* Pathway Selector */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5 p-1.5 bg-[#F1F2F4] rounded-xl">
                      <button
                        type="button"
                        onClick={() => {
                          setStudentType('first-time');
                          setFormError(null);
                        }}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                          studentType === 'first-time'
                            ? 'bg-white text-[#0F1D36] shadow-xs'
                            : 'text-[#4B5565] hover:text-[#0F1D36]'
                        }`}
                      >
                        First-Time PPL Student
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setStudentType('returning');
                          setFormError(null);
                        }}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                          studentType === 'returning'
                            ? 'bg-white text-[#0F1D36] shadow-xs'
                            : 'text-[#4B5565] hover:text-[#0F1D36]'
                        }`}
                      >
                        Returning (Ocelot Access)
                      </button>
                    </div>

                    <form onSubmit={handleSubmitRegistration} className="mt-5 space-y-4">
                      {studentType === 'first-time' ? (
                        <>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="ppl-full-name"
                                className="block text-xs font-semibold text-[#0F1D36] mb-1"
                              >
                                Full Legal Name *
                              </label>
                              <input
                                id="ppl-full-name"
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="Jordan Taylor"
                                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="ppl-phone"
                                className="block text-xs font-semibold text-[#0F1D36] mb-1"
                              >
                                Phone Number *
                              </label>
                              <input
                                id="ppl-phone"
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="(734) 555-0192"
                                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="ppl-email"
                              className="block text-xs font-semibold text-[#0F1D36] mb-1"
                            >
                              Email Address *
                            </label>
                            <input
                              id="ppl-email"
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="jordan.taylor@example.com"
                              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="ppl-address"
                              className="block text-xs font-semibold text-[#0F1D36] mb-1"
                            >
                              Mailing Address (Street, City, MI, ZIP) *
                            </label>
                            <input
                              id="ppl-address"
                              type="text"
                              value={streetAddress}
                              onChange={(e) => setStreetAddress(e.target.value)}
                              placeholder="18600 Haggerty Rd, Livonia, MI 48152"
                              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
                            />
                          </div>

                          <div className="pt-1">
                            <label className="inline-flex items-center gap-2 text-xs text-[#0F1D36] cursor-pointer">
                              <input
                                type="checkbox"
                                checked={isYouthEnrollment}
                                onChange={(e) => setIsYouthEnrollment(e.target.checked)}
                                className="rounded border-slate-300 text-[#E8A317] focus:ring-[#E8A317]"
                              />
                              <span>
                                Registering a child/teen for Kids on Campus (Pre-K – Grade 12)
                              </span>
                            </label>
                          </div>

                          {isYouthEnrollment && (
                            <div>
                              <label
                                htmlFor="ppl-youth-name"
                                className="block text-xs font-semibold text-[#0F1D36] mb-1"
                              >
                                Youth Participant Name &amp; Entering Grade *
                              </label>
                              <input
                                id="ppl-youth-name"
                                type="text"
                                value={participantName}
                                onChange={(e) => setParticipantName(e.target.value)}
                                placeholder="Maya Taylor — Grade 6"
                                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
                              />
                            </div>
                          )}
                        </>
                      ) : (
                        <>
                          <div className="p-3.5 bg-[#F2FAFF] border border-[#73CEFF] rounded-xl text-xs text-[#0F1D36]">
                            Your Schoolcraft User ID is typically your lowercase first initial
                            followed by your 7-digit Schoolcraft ID (for example,{' '}
                            <span className="font-semibold">j1234567</span>).
                          </div>

                          <div>
                            <label
                              htmlFor="ppl-ocelot-id"
                              className="block text-xs font-semibold text-[#0F1D36] mb-1"
                            >
                              Ocelot Access User ID or Student ID *
                            </label>
                            <input
                              id="ppl-ocelot-id"
                              type="text"
                              value={ocelotId}
                              onChange={(e) => setOcelotId(e.target.value)}
                              placeholder="j1234567"
                              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="ppl-returning-email"
                              className="block text-xs font-semibold text-[#0F1D36] mb-1"
                            >
                              Confirmation Email Address *
                            </label>
                            <input
                              id="ppl-returning-email"
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="student@example.com"
                              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
                            />
                          </div>
                        </>
                      )}

                      {formError && (
                        <div
                          role="alert"
                          className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800"
                        >
                          {formError}
                        </div>
                      )}

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <button
                          type="submit"
                          className="px-6 py-3 bg-[#E8A317] hover:bg-[#D18F0B] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                        >
                          Confirm Class Registration
                        </button>
                        <button
                          type="button"
                          onClick={() => setMode('browse')}
                          className="px-4 py-3 text-xs font-semibold text-[#4B5565] hover:text-[#0F1D36] cursor-pointer"
                        >
                          + Add Another Class
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Right: Selected Classes Summary */}
                  <div className="lg:col-span-5">
                    <div className="bg-[#F6F7F9] rounded-2xl p-5 border border-slate-200">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-display font-bold text-base text-[#0F1D36]">
                          Selected Classes ({selectedCourses.length})
                        </h4>
                        <button
                          type="button"
                          onClick={() => setMode('browse')}
                          className="text-xs font-semibold text-[#D18F0B] hover:text-[#0F1D36] cursor-pointer"
                        >
                          Edit List
                        </button>
                      </div>

                      {selectedCourses.length === 0 ? (
                        <div className="py-8 text-center text-xs text-[#4B5565]">
                          No classes selected yet. Browse the catalog to pick a class.
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {selectedCourses.map((course) => (
                            <div
                              key={course.id}
                              className="bg-white rounded-xl p-3.5 border border-slate-200/80 flex items-start justify-between gap-3"
                            >
                              <div>
                                <div className="text-[11px] font-medium text-[#4B5565] tabular-nums">
                                  {course.code} · {course.dates}
                                </div>
                                <div className="font-display font-bold text-sm text-[#0F1D36]">
                                  {course.title}
                                </div>
                                <div className="text-xs text-[#4B5565] mt-0.5">
                                  {course.schedule}
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-2 shrink-0">
                                <span className="font-bold text-sm text-[#0F1D36] tabular-nums">
                                  ${course.tuition}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => toggleCourse(course.id)}
                                  className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                                  aria-label={`Remove ${course.title}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
                        <span className="text-sm font-medium text-[#4B5565]">Total Tuition</span>
                        <span className="font-display font-extrabold text-xl text-[#0F1D36] tabular-nums">
                          ${totalTuition}
                        </span>
                      </div>

                      <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-[#4B5565] space-y-1.5">
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-[#E8A317] shrink-0" />
                          <span>Need help? Answer Center: 734-462-4426</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#E8A317] shrink-0" />
                          <span>Mon–Fri, 8:00 a.m. – 5:00 p.m. EST</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VIEW 3: HOW TO REGISTER & TERM SCHEDULES */}
          {mode === 'guide' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#F2FAFF] border border-[#73CEFF] rounded-2xl p-5">
                  <UserCheck className="w-6 h-6 text-[#4FBDF8] mb-3" />
                  <h3 className="font-display font-bold text-base text-[#0F1D36]">
                    1. Register Online (24/7)
                  </h3>
                  <p className="mt-2 text-xs text-[#4B5565] leading-relaxed">
                    First-time PPL students can select classes and register immediately with no
                    admissions login. Returning students may log in via Ocelot Access using their
                    Schoolcraft ID.
                  </p>
                </div>

                <div className="bg-[#F6F7F9] border border-slate-200 rounded-2xl p-5">
                  <Phone className="w-6 h-6 text-[#E8A317] mb-3" />
                  <h3 className="font-display font-bold text-base text-[#0F1D36]">
                    2. By Phone or In Person
                  </h3>
                  <p className="mt-2 text-xs text-[#4B5565] leading-relaxed">
                    Call the Schoolcraft Answer Center at{' '}
                    <span className="font-semibold text-[#0F1D36] tabular-nums">
                      734-462-4426
                    </span>{' '}
                    (Mon–Fri, 8:00 a.m. – 5:00 p.m.) or call the PPL Office directly at{' '}
                    <span className="font-semibold text-[#0F1D36] tabular-nums">
                      734-462-4448
                    </span>
                    .
                  </p>
                </div>

                <div className="bg-[#F6F7F9] border border-slate-200 rounded-2xl p-5">
                  <FileText className="w-6 h-6 text-[#E8A317] mb-3" />
                  <h3 className="font-display font-bold text-base text-[#0F1D36]">
                    3. Mail-In Registration
                  </h3>
                  <p className="mt-2 text-xs text-[#4B5565] leading-relaxed">
                    Send a completed PPL Registration form with check or money order payable to
                    Schoolcraft College to: PPL Registration, 18600 Haggerty Road, Livonia, MI
                    48152-2696.
                  </p>
                </div>
              </div>

              <div className="bg-[#F7DC94]/60 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-display font-bold text-base text-[#0F1D36]">
                    Seasonal Schedule Windows
                  </h4>
                  <p className="mt-1 text-xs text-[#3F351B]">
                    Winter Term (Jan–Mar) · Spring/Summer Term (Apr–Aug) · Kids on Campus Summer
                    Camps (Jun–Aug)
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMode('browse')}
                    className="px-4 py-2 bg-white text-[#0F1D36] text-xs font-semibold rounded-lg border border-slate-300 hover:bg-slate-50 cursor-pointer"
                  >
                    Browse All Classes
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className="px-4 py-2 bg-[#E8A317] hover:bg-[#D18F0B] text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Register Now
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#4B5565]">
                <Mail className="w-4 h-4 text-[#E8A317]" />
                <span>
                  Questions about senior tuition discounts, employer sponsorship, or accessibility
                  accommodations? Email{' '}
                  <a
                    href="mailto:ppl@schoolcraft.edu"
                    className="font-semibold text-[#0F1D36] underline"
                  >
                    ppl@schoolcraft.edu
                  </a>
                  .
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
