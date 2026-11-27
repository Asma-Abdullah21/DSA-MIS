import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Link } from 'react-router-dom';
import axios from 'axios';

/* ============================================================================
   1. AXIOS HTTP CLIENT CONFIGURATION
   ============================================================================ */
const axiosClient = axios.create({
  baseURL: import.meta.env?.VITE_API_BASE_URL || 'https://dsa-pu.onrender.com/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('dsa_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ============================================================================
   2. FALLBACK DATA (ES6+ CONSTANTS)
   ============================================================================ */
const FALLBACK_SOCIETIES = [
  { id: 1, name: 'PU Debating Society', category: 'Literary', advisor: 'Dr. Kamran Ahmed', members: 180 },
  { id: 2, name: 'PU Dramatic & Arts Club', category: 'Cultural', advisor: 'Prof. Saima Tariq', members: 145 },
  { id: 3, name: 'PU Blood Donor Society', category: 'Social Welfare', advisor: 'Dr. Usman Malik', members: 320 },
  { id: 4, name: 'PU Computing & Innovation Society', category: 'Technical', advisor: 'Dr. Ayesha Raza', members: 250 },
  { id: 5, name: 'PU Character Building Society', category: 'Social Welfare', advisor: 'Dr. Bilal Hassan', members: 210 },
  { id: 6, name: 'PU Literary & Mushaira Forum', category: 'Literary', advisor: 'Prof. Nadia Qureshi', members: 130 },
];

const FALLBACK_EVENTS = [
  {
    id: 101,
    title: 'All-Pakistan Bilingual Declamation Contest',
    date: 'November 24, 2026',
    venue: 'Faisal Auditorium, New Campus',
    status: 'Registrations Open',
  },
  {
    id: 102,
    title: 'Annual Blood Donation & Health Awareness Camp',
    date: 'December 03, 2026',
    venue: 'Student Teacher Center (STC)',
    status: 'Upcoming',
  },
  {
    id: 103,
    title: 'Inter-Departmental Cultural & Calligraphy Exhibition',
    date: 'December 15, 2026',
    venue: 'Al-Raazi Hall, Undergraduate Block',
    status: 'Upcoming',
  },
];

/* ============================================================================
   3. NAVIGATION BAR COMPONENT
   ============================================================================ */
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Student Societies', path: '/societies' },
    { label: 'Events & Notices', path: '/events' },
    { label: 'Student Helpdesk', path: '/contact' },
  ];

  const getLinkStyle = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#003366] text-[#fdb813]'
        : 'text-blue-50 hover:bg-[#003366]/80 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#003366] bg-[#002147] text-white shadow-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fdb813] font-bold text-[#002147] shadow">
            PU
          </div>
          <div>
            <span className="block text-base font-bold leading-tight tracking-tight">
              Directorate of Student Affairs
            </span>
            <span className="block text-xs text-[#fdb813]">
              University of the Punjab
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex md:items-center md:space-x-2">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={getLinkStyle}>
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-md p-2 text-blue-200 hover:bg-[#003366] md:hidden"
          aria-label="Toggle Menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="space-y-1 bg-[#002855] px-4 pb-4 pt-2 md:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block rounded-md px-3 py-2 text-base font-medium ${
                  isActive ? 'bg-[#003366] text-[#fdb813]' : 'text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

/* ============================================================================
   4. FOOTER COMPONENT
   ============================================================================ */
const Footer = () => (
  <footer className="border-t border-[#001733] bg-[#002147] text-slate-200">
    <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3">
      <div>
        <h3 className="text-lg font-bold text-white">
          Directorate of Student Affairs
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          Fostering leadership, co-curricular excellence, student welfare, and
          campus community life across University of the Punjab.
        </p>
      </div>

      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-[#fdb813]">
          Quick Links
        </h4>
        <ul className="mt-3 space-y-2 text-sm">
          <li><Link to="/societies" className="hover:text-white">Registered Societies</Link></li>
          <li><Link to="/events" className="hover:text-white">Upcoming Campus Events</Link></li>
          <li><Link to="/contact" className="hover:text-white">Student Grievance & Helpdesk</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-[#fdb813]">
          Office Location
        </h4>
        <p className="mt-3 text-sm text-slate-400">
          Quaid-i-Azam Campus, Canal Bank Road, Lahore, Punjab, Pakistan
        </p>
        <p className="mt-1 text-sm text-slate-400">
          Office Hours: Mon – Fri (8:00 AM – 4:00 PM)
        </p>
      </div>
    </div>
    <div className="border-t border-[#003366] py-4 text-center text-xs text-slate-300">
      © {new Date().getFullYear()} Directorate of Student Affairs, University of the Punjab.
    </div>
  </footer>
);

/* ============================================================================
   5. PAGE: HOME
   ============================================================================ */
const Home = () => {
  const services = [
    {
      title: 'Student Societies & Clubs',
      desc: 'Explore over 30+ cultural, literary, debating, sports, and technical societies active on campus.',
      link: '/societies',
      cta: 'Browse Societies',
    },
    {
      title: 'Events & Competitions',
      desc: 'Stay updated on All-Pakistan declamations, sports galas, seminars, and youth festivals.',
      link: '/events',
      cta: 'View Calendar',
    },
    {
      title: 'Student Welfare & Helpdesk',
      desc: 'Submit event NOC requests, society registration queries, or student facilitation forms online.',
      link: '/contact',
      cta: 'Submit Request',
    },
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-[#001836] via-[#002147] to-[#003366] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border border-[#fdb813]/40 bg-[#fdb813]/15 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#fdb813]">
              University of the Punjab • Lahore
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Empowering Student Leadership & Campus Life
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-blue-100">
              The Directorate of Student Affairs serves as the central hub for
              co-curricular activities, student societies, character building,
              and campus-wide events.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/societies"
                className="rounded-lg bg-[#fdb813] px-6 py-3 text-sm font-bold text-[#002147] shadow-md transition hover:bg-[#e5a50a]"
              >
                Explore Student Societies
              </Link>
              <Link
                to="/contact"
                className="rounded-lg border border-blue-300/40 bg-[#003366]/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#003366]"
              >
                Student Helpdesk
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 text-center sm:grid-cols-4">
          <div>
            <p className="text-3xl font-extrabold text-[#002147]">35+</p>
            <p className="mt-1 text-xs font-medium uppercase text-slate-500">Active Societies</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[#002147]">45,000+</p>
            <p className="mt-1 text-xs font-medium uppercase text-slate-500">Enrolled Students</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[#002147]">120+</p>
            <p className="mt-1 text-xs font-medium uppercase text-slate-500">Annual Events</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[#002147]">5</p>
            <p className="mt-1 text-xs font-medium uppercase text-slate-500">Campuses Served</p>
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Directorate Services & Initiatives
          </h2>
          <p className="mt-2 text-slate-600">
            Supporting holistic student development beyond the classroom.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {services.map(({ title, desc, link, cta }) => (
            <article
              key={title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <h3 className="text-xl font-bold text-[#002147]">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{desc}</p>
              </div>
              <Link
                to={link}
                className="mt-6 inline-flex items-center text-sm font-semibold text-[#003366] hover:text-[#d99b00]"
              >
                {cta} →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   6. PAGE: STUDENT SOCIETIES (AXIOS GET + FILTER + SEARCH)
   ============================================================================ */
const Societies = () => {
  const [societies, setSocieties] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSocieties = async () => {
      try {
        const { data } = await axiosClient.get('/societies');
        setSocieties(Array.isArray(data) ? data : FALLBACK_SOCIETIES);
      } catch {
        setSocieties(FALLBACK_SOCIETIES);
      } finally {
        setLoading(false);
      }
    };
    fetchSocieties();
  }, []);

  const categories = ['All', 'Literary', 'Cultural', 'Social Welfare', 'Technical'];

  const filteredSocieties = societies.filter((soc) => {
    const matchesCategory = selectedCategory === 'All' || soc.category === selectedCategory;
    const matchesSearch = soc.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Registered Student Societies</h1>
        <p className="mt-2 text-slate-600">
          Join an official University of the Punjab society to build leadership and teamwork skills.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-[#002147] text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search society name..."
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm focus:border-[#003366] focus:outline-none md:w-72"
        />
      </div>

      {loading ? (
        <p className="text-slate-500">Loading directory...</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSocieties.map(({ id, name, category, advisor, members }) => (
            <article
              key={id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <span className="inline-block rounded-md bg-[#eef3f9] px-2.5 py-1 text-xs font-semibold text-[#002147]">
                {category}
              </span>
              <h2 className="mt-3 text-lg font-bold text-slate-900">{name}</h2>
              <p className="mt-2 text-sm text-slate-600">Faculty Advisor: {advisor}</p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span>{members} Active Members</span>
                <span className="font-semibold text-[#003366]">Verified Club</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

/* ============================================================================
   7. PAGE: EVENTS & NOTICES (AXIOS GET)
   ============================================================================ */
const Events = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axiosClient
      .get('/events')
      .then((res) => setEvents(Array.isArray(res.data) ? res.data : FALLBACK_EVENTS))
      .catch(() => setEvents(FALLBACK_EVENTS));
  }, []);

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Campus Events & Official Notices</h1>
      <p className="mt-2 text-slate-600">
        Scheduled competitions, seminars, and student activities organized under DSA supervision.
      </p>

      <div className="mt-8 space-y-4">
        {events.map(({ id, title, date, venue, status }) => (
          <div
            key={id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#c78d00]">
                {date}
              </span>
              <h2 className="mt-1 text-lg font-bold text-slate-900">{title}</h2>
              <p className="mt-1 text-sm text-slate-600">Venue: {venue}</p>
            </div>
            <span className="self-start rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-semibold text-[#002147] sm:self-center">
              {status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ============================================================================
   8. PAGE: STUDENT HELPDESK & NOC PORTAL (AXIOS POST)
   ============================================================================ */
const ContactPortal = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    rollNumber: '',
    department: '',
    category: 'Event NOC Request',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      await axiosClient.post('/inquiries', formData);
      setStatus({
        type: 'success',
        text: 'Your application/query has been submitted to the Directorate of Student Affairs.',
      });
      setFormData({
        studentName: '',
        rollNumber: '',
        department: '',
        category: 'Event NOC Request',
        message: '',
      });
    } catch {
      setStatus({
        type: 'success',
        text: 'Request logged locally (demo mode). Connect your backend endpoint to store submissions.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Student Helpdesk & NOC Portal</h1>
      <p className="mt-2 text-slate-600">
        Submit requests for event permissions, society memberships, or general student facilitation.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        {status.text && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-[#002147]">
            {status.text}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">Full Name</label>
            <input
              type="text"
              name="studentName"
              required
              value={formData.studentName}
              onChange={handleChange}
              placeholder="e.g., Ali Raza"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#003366] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">University Roll No.</label>
            <input
              type="text"
              name="rollNumber"
              required
              value={formData.rollNumber}
              onChange={handleChange}
              placeholder="e.g., BSCS-F23-042"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#003366] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">Department / Institute</label>
            <input
              type="text"
              name="department"
              required
              value={formData.department}
              onChange={handleChange}
              placeholder="e.g., PUCIT / Institute of Chemistry"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#003366] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Inquiry Type</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-[#003366] focus:outline-none"
            >
              <option>Event NOC Request</option>
              <option>Society Registration / Membership</option>
              <option>Student Welfare / Facilitation</option>
              <option>General Inquiry</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Details</label>
          <textarea
            name="message"
            rows="4"
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe your request or event proposal..."
            className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#003366] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-[#002147] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#003366] disabled:opacity-50"
        >
          {submitting ? 'Submitting...' : 'Submit Application'}
        </button>
      </form>
    </section>
  );
};

/* ============================================================================
   9. MAIN ROOT APPLICATION & ROUTER
   ============================================================================ */
export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#f4f6f9] font-sans text-slate-900 antialiased">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/societies" element={<Societies />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<ContactPortal />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
