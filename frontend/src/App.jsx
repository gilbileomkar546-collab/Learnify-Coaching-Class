
import React, { useEffect, useMemo, useState } from 'react';
import { api } from './services/api.js';

// ======================================================
// HELPERS
// ======================================================

const readSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem('learnifyUser') || 'null');
  } catch {
    return null;
  }
};

const normalizeRole = (role) => {
  const value = String(role || '').toUpperCase();

  if (value === 'ADMIN') return 'Admin';
  if (value === 'FACULTY') return 'Faculty';

  return 'Student';
};

const getError = (error) =>
  error?.message || 'Something went wrong. Please try again.';

const formatDate = (value) => {
  if (!value) return '-';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString('en-IN')}`;

const getInitials = (name = 'User') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const getStatus = (status) => {
  const value = String(status || 'Pending').toLowerCase();

  if (value.includes('approv')) return 'approved';
  if (value.includes('reject')) return 'rejected';
  if (value.includes('review')) return 'review';

  return 'pending';
};

const getFeeStatus = (status) => {
  const value = String(status || 'Pending').toLowerCase();

  if (value === 'paid') return 'paid';
  if (value === 'partial') return 'partial';

  return 'pending';
};

const safeArray = (value) => (Array.isArray(value) ? value : []);

const errorText = (error) => getError(error);

// ======================================================
// ICONS AND BRAND
// ======================================================

function Icon({ children }) {
  return <span className="icon">{children}</span>;
}

function Brand({ light = false }) {
  return (
    <div className={`brand ${light ? 'brand-light' : ''}`}>
      <span className="brand-mark">L</span>
      <span>
        Learnify<span className="brand-dot">.</span>
      </span>
    </div>
  );
}

// ======================================================
// LANDING PAGE
// ======================================================

function LandingPage({ onLogin, onRegister }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState('');

  useEffect(() => {
    let isMounted = true;

    api.courses()
      .then((result) => {
        if (isMounted) {
          setCourses(safeArray(result).filter((course) => course.active !== false));
        }
      })
      .catch((error) => {
        if (isMounted) setCoursesError(errorText(error));
      })
      .finally(() => {
        if (isMounted) setCoursesLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const courseColors = ['', 'blue', 'orange', 'pink'];
  const courseIcons = ['✦', 'Py', '▤', '⌘'];

  return (
    <div className="landing-page">
      <header className="site-header wrap">
        <Brand />

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          ☰
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#courses" onClick={closeMenu}>Courses</a>
          <a href="#about" onClick={closeMenu}>About Us</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="header-actions">
          <button className="btn btn-quiet" onClick={onLogin}>
            Login
          </button>
          <button className="btn btn-primary" onClick={onRegister}>
            Get Started <span>→</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero wrap" id="home">
          <div className="hero-copy reveal">
            <div className="eyebrow hero-eyebrow">
              SMART COACHING &amp; LEARNING
            </div>

            <h1>
              Your Future
              <br />
              Starts <span className="gradient-text">Here.</span>
            </h1>

            <p className="hero-sub">
              Learn. Grow. Succeed.
            </p>

            <p className="hero-description">
              Smart Coaching Class Admission & Management System.
              Discover professional courses, apply for admission,
              and build skills for your future.
            </p>

            <div className="hero-actions">
              <button className="btn btn-primary btn-large" onClick={onRegister}>
                Explore Courses <span>→</span>
              </button>

              <a href="#about" className="text-link">
                Learn More <span>↗</span>
              </a>
            </div>

            <div className="hero-proof">
              <span className="proof-mark" aria-hidden="true">✓</span>
              <div>
                <strong>Start learning today</strong>
                <small>Build skills. Create opportunities.</small>
              </div>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-glow" />
            <div className="art-circle circle-one" />
            <div className="art-circle circle-two" />

            <div className="hero-photo">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900"
                alt="Students studying together"
              />
              <div className="photo-overlay" />
              <div className="photo-caption">
                <span>LEARNIFY LEARNING</span>
                <b>Learn Something New</b>
              </div>
            </div>

            <div className="floating-tag tag-top">
              <span className="tag-icon">✓</span>
              <div>
                <b>Smart Learning</b>
                <small>Your growth matters</small>
              </div>
            </div>

            <div className="floating-card progress-float">
              <div className="progress-head">
                <span className="mini-icon">✓</span>
                <span className="tiny-label">YOUR PROGRESS</span>
              </div>
              <b>Keep learning!</b>
              <div className="progress-line">
                <i />
              </div>
              <small>Every step takes you forward.</small>
            </div>

            <div className="floating-card note-float">
              <span className="note-star">★</span>
              <b>New Opportunities</b>
              <small>Start your journey today</small>
            </div>
          </div>
        </section>

        <section className="stats-strip wrap">
          <div className="benefit-item">
            <b className="benefit-icon" aria-hidden="true">▤</b>
            <span>Learn New Skills</span>
          </div>
          <div className="benefit-item">
            <b className="benefit-icon" aria-hidden="true">♟</b>
            <span>Expert Guidance</span>
          </div>
          <div className="benefit-item">
            <b className="benefit-icon" aria-hidden="true">★</b>
            <span>Grow Your Career</span>
          </div>
        </section>

        <section className="courses-section section-pad" id="courses">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="eyebrow">POPULAR PROGRAMS</div>
                <h2>Explore Our Courses</h2>
              </div>

              <p>
                Choose a course that matches your interests and
                start building your future.
              </p>
            </div>

            {coursesLoading ? (
              <div className="landing-course-message">Loading courses...</div>
            ) : coursesError ? (
              <div className="landing-course-message">
                Course information is temporarily unavailable.
              </div>
            ) : courses.length ? (
              <div className="course-grid">
                {courses.slice(0, 4).map((course, index) => (
                  <div
                    className={`course-card ${courseColors[index % courseColors.length]}`}
                    key={course.id ?? `${course.name}-${index}`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="course-top">
                      <span className="course-icon">
                        {courseIcons[index % courseIcons.length]}
                      </span>
                    </div>

                    <h3>{course.name}</h3>

                    <div className="course-category">
                      {course.category || 'Course'}
                    </div>

                    <div className="course-meta">
                      <span className="course-duration">
                        ◷ {course.durationMonths
                          ? `${course.durationMonths} Months`
                          : 'Duration not specified'}
                      </span>
                      {course.description && (
                        <span className="landing-course-description">
                          {course.description}
                        </span>
                      )}
                    </div>

                    <div className="course-bottom">
                      <b>{formatCurrency(course.fees)}</b>
                      <button
                        onClick={onRegister}
                        aria-label={`Register for ${course.name}`}
                      >
                        →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="landing-course-message">
                No active courses are available right now.
              </div>
            )}

            <div className="center-action">
              <button className="btn btn-primary" onClick={onRegister}>
                Apply for Admission <span>→</span>
              </button>
            </div>
          </div>
        </section>

        <section className="section-pad wrap" id="about">
          <div className="why-grid">
            <div className="why-visual">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
                alt="Students working together"
              />

              <div className="why-bubble">
                <span>✦</span>
                <b>Learn Together</b>
                <small>Grow Together</small>
              </div>
            </div>

            <div className="why-copy">
              <div className="eyebrow">WHY CHOOSE LEARNIFY?</div>
              <h2>Education That Helps You Grow</h2>

              <p>
                Learnify makes coaching class admission and
                management simple. Students can apply for courses,
                track admission status, and view their learning records.
              </p>

              <div className="feature-list">
                <div>
                  <span>01</span>
                  <p>
                    <b>Easy Admission</b>
                    <small>Apply for your preferred courses easily.</small>
                  </p>
                </div>

                <div>
                  <span>02</span>
                  <p>
                    <b>Smart Management</b>
                    <small>Manage students, courses and batches.</small>
                  </p>
                </div>

                <div>
                  <span>03</span>
                  <p>
                    <b>Track Your Progress</b>
                    <small>View attendance and payment history.</small>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section wrap" id="contact">
          <div>
            <div className="eyebrow">START YOUR JOURNEY</div>
            <h2>
              Your Future <span>Starts Here.</span>
            </h2>
            <p>Take the first step towards your learning goals.</p>
          </div>

          <button className="btn btn-white btn-large" onClick={onRegister}>
            Join Learnify <span>→</span>
          </button>

          <div className="cta-orb" />
        </section>
      </main>

      <footer className="site-footer wrap">
        <Brand />
        <span>© {new Date().getFullYear()} Learnify. All rights reserved.</span>
        <span>Learn. Grow. Succeed.</span>
      </footer>
    </div>
  );
}

// ======================================================
// LOGIN AND REGISTRATION
// ======================================================

function AuthPage({ initialMode = 'login', onBack, onSuccess }) {
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState('Student');

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
    setError('');
  };

  const changeRole = (newRole) => {
    if (loading) return;

    setRole(newRole);

    setForm({
      fullName: '',
      email: '',
      phone: '',
      password: '',
    });

    setError('');
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');

    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password.');
      return;
    }

    if (mode === 'register') {
      if (!form.fullName.trim()) {
        setError('Please enter your full name.');
        return;
      }

      if (form.password.length < 8) {
        setError('Password must contain at least 8 characters.');
        return;
      }
    }

    setLoading(true);

    try {
      if (mode === 'register') {
        await api.register({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          password: form.password,
          phone: form.phone.trim(),
        });

        setForm({
          fullName: '',
          email: '',
          phone: '',
          password: '',
        });

        setMode('login');
        setError('');

        alert('Registration successful! Please login.');
        return;
      }

      const response = await api.login({
        email: form.email.trim(),
        password: form.password,
        role: role.toUpperCase(),
      });

      if (!response?.token) {
        throw new Error('Login response did not contain a token.');
      }

      const actualRole = normalizeRole(response.role);

      if (actualRole !== role) {
        throw new Error(
          'This account does not belong to the selected login role.'
        );
      }

      const loggedUser = {
        userId: response.userId,
        fullName: response.fullName,
        email: response.email,
        role: actualRole,
      };

      localStorage.setItem('learnifyToken', response.token);
      localStorage.setItem(
        'learnifyUser',
        JSON.stringify(loggedUser)
      );

      onSuccess(loggedUser);

    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <button
        className="back-link"
        type="button"
        onClick={onBack}
      >
        ← Back to Home
      </button>

      <div className="auth-card">
        <div className="auth-brand">
          <Brand />
        </div>

        <div className="auth-welcome">
          <div className="eyebrow">
            {mode === 'login' ? 'WELCOME BACK' : 'JOIN LEARNIFY'}
          </div>

          <h1>
            {mode === 'login'
              ? 'Welcome to Learnify'
              : 'Create Account'}
          </h1>

          <p>
            {mode === 'login'
              ? 'Login to continue your learning journey.'
              : 'Register to start your learning journey.'}
          </p>
        </div>

        {mode === 'login' && (
          <div className="role-switch">
            {['Student', 'Faculty', 'Admin'].map((item) => (
              <button
                type="button"
                key={item}
                disabled={loading}
                className={role === item ? 'active' : ''}
                onClick={() => changeRole(item)}
              >
                {item}
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={submit}
          autoComplete="off"
        >
          {mode === 'register' && (
            <>
              <label>
                Full Name
                <input
                  type="text"
                  name="learnify-full-name"
                  autoComplete="off"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={(e) =>
                    update('fullName', e.target.value)
                  }
                  required
                />
              </label>

              <label>
                Phone Number
                <input
                  type="tel"
                  name="learnify-phone"
                  autoComplete="off"
                  placeholder="Enter phone number"
                  value={form.phone}
                  onChange={(e) =>
                    update('phone', e.target.value)
                  }
                />
              </label>
            </>
          )}

          <label>
            Email Address
            <input
              type="email"
              name="learnify-email"
              autoComplete="off"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) =>
                update('email', e.target.value)
              }
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="learnify-password"
              autoComplete={
                mode === 'login'
                  ? 'current-password'
                  : 'new-password'
              }
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) =>
                update('password', e.target.value)
              }
              required
            />
          </label>

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          <button
            className="btn btn-primary auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : mode === 'login'
                ? 'Login to Dashboard →'
                : 'Create Account →'}
          </button>
        </form>

        <p className="demo-hint">
          {mode === 'login'
            ? 'Use your registered account details.'
            : 'New accounts are registered as Students.'}
        </p>

        <p className="demo-hint">
          {mode === 'login'
            ? "Don't have an account? "
            : 'Already registered? '}

          <button
            type="button"
            className="auth-toggle"
            onClick={() => {
              if (loading) return;

              setMode(
                mode === 'login' ? 'register' : 'login'
              );

              setForm({
                fullName: '',
                email: '',
                phone: '',
                password: '',
              });

              setError('');
            }}
          >
            {mode === 'login'
              ? 'Register here'
              : 'Login here'}
          </button>
        </p>
      </div>

      <div className="auth-side">
        <div className="auth-side-content">
          <div className="side-spark">✦</div>

          <h2>
            Learn Today.
            <br />
            Lead Tomorrow.
          </h2>

          <p>
            Learn new skills, improve your knowledge, and take
            another step towards your goals with Learnify.
          </p>
        </div>

        <div className="auth-side-bottom">
          LEARN. GROW. SUCCEED.
        </div>
      </div>
    </div>
  );
}

// ======================================================
// SIDEBAR
// ======================================================

const navigation = {
  Admin: [
    { name: 'Overview', icon: '⌂' },
    { name: 'Admissions', icon: '▣' },
    { name: 'Students', icon: '♙' },
    { name: 'Faculty', icon: 'F' },
    { name: 'Courses', icon: '▤' },
    { name: 'Batches', icon: '▦' },
    { name: 'Tasks', icon: '✓' },
    { name: 'Attendance', icon: '✓' },
    { name: 'Fees & Payments', icon: '₹' },
    { name: 'Reports', icon: '▥' },
  ],

  Faculty: [
    { name: 'Overview', icon: '⌂' },
    { name: 'My Batches', icon: '▦' },
    { name: 'Attendance', icon: '✓' },
    { name: 'Student List', icon: '♙' },
  ],

  Student: [
    { name: 'My Overview', icon: '⌂' },
    { name: 'My Courses', icon: '▤' },
    { name: 'My Tasks', icon: '▣' },
    { name: 'My Attendance', icon: '✓' },
    { name: 'Fee History', icon: '₹' },
    { name: 'My Profile', icon: '♙' },
  ],
};


function Sidebar({ user, active, onNavigate, onLogout }) {
  const [showProfile, setShowProfile] = React.useState(false);

  const items = navigation[user.role] || navigation.Student;

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Brand light />
      </div>

      <div className="side-label">MAIN MENU</div>

      <nav className="side-nav">
        {items.map((item) => (
          <button
            key={item.name}
            className={active === item.name ? 'selected' : ''}
            onClick={() => onNavigate(item.name)}
          >
            <Icon>{item.icon}</Icon>
            {item.name}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="help-card">
          <span>✦</span>
          <b>Need Help?</b>
          <small>Contact your administrator for support.</small>
          <button onClick={() => onNavigate('Help & Support')}>
            Get Support →
          </button>
        </div>

        <button className="logout-btn" onClick={onLogout}>
          <Icon>↪</Icon>
          Logout
        </button>

        <div className="side-user">
          <div className="user-avatar">
            {getInitials(user.fullName)}
          </div>

          <div>
            <b>{user.fullName}</b>
            <small>{user.role}</small>
          </div>

          <button
            type="button"
            onClick={() => setShowProfile(!showProfile)}
            aria-label="View profile information"
            title="View profile information"
          >
            •••
          </button>
        </div>

        {showProfile && (
          <div className="profile-popup">
            <b>Account Information</b>
            <p><strong>Name:</strong> {user.fullName}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>Email:</strong> {user.email || 'Not available'}</p>
            <p><strong>User ID:</strong> {user.id || 'Not available'}</p>

            <button
              type="button"
              onClick={() => setShowProfile(false)}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

// ======================================================
// DASHBOARD LAYOUT
// ======================================================

function DashboardLayout({
  user,
  active,
  onNavigate,
  onLogout,
  children,
}) {
  return (
    <div className="dashboard-shell">
      <Sidebar
        user={user}
        active={active}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="dashboard-main">
        <header className="dash-topbar">
          <div className="breadcrumb">
            Learnify <span>/</span> {active}
          </div>

          <div className="topbar-right">
            <div className="date-pill">
              {new Date().toLocaleDateString('en-IN', {
                weekday: 'short',
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })}
            </div>

            <div className="top-avatar">{getInitials(user.fullName)}</div>
          </div>
        </header>

        <div className="dash-content">{children}</div>

        <footer className="dash-footer">
          <span>© {new Date().getFullYear()} Learnify</span>
          <span>Learn. Grow. <b>Succeed.</b></span>
        </footer>
      </main>
    </div>
  );
}

// ======================================================
// SHARED DASHBOARD COMPONENTS
// ======================================================

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="dash-welcome">
      <div>
        <div className="eyebrow">{eyebrow || 'LEARNIFY DASHBOARD'}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      {action}
    </div>
  );
}

function Panel({ title, subtitle, children, action, className = '' }) {
  return (
    <section className={`panel ${className}`}>
      <div className="panel-heading">
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {action}
      </div>

      {children}
    </section>
  );
}

function EmptyState({ message = 'No records found.' }) {
  return <div className="empty-state">{message}</div>;
}

function LoadingState() {
  return <div className="empty-state">Loading data...</div>;
}

function ErrorMessage({ message }) {
  return (
    <div className="auth-error">
      {message}
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span className={`status ${getStatus(status)}`}>
      {status || 'Pending'}
    </span>
  );
}

function FeeBadge({ status }) {
  return (
    <span className={`fee-status ${getFeeStatus(status)}`}>
      {status || 'Pending'}
    </span>
  );
}

function DataTable({ columns, rows, emptyMessage }) {
  if (!rows.length) return <EmptyState message={emptyMessage} />;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.label}>{column.label}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id ?? index}>
              {columns.map((column) => (
                <td key={column.label}>
                  {column.render
                    ? column.render(row)
                    : row[column.key] ?? '-'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatCard({ icon, title, value, color = 'purple' }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

// ======================================================
// ADMIN ADMISSIONS
// ======================================================

function AdmissionsPanel({ notify }) {
  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [workingId, setWorkingId] = useState(null);

  const load = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await api.admissions();
      setAdmissions(safeArray(result));
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = admissions.filter((item) => {
    const query = search.toLowerCase();

    return (
      String(item.studentName || '').toLowerCase().includes(query) ||
      String(item.studentEmail || '').toLowerCase().includes(query) ||
      String(item.courseName || '').toLowerCase().includes(query)
    );
  });

  const updateAdmission = async (id, action) => {
    setWorkingId(id);

    try {
      if (action === 'approve') {
        await api.approveAdmission(id);
        notify('Admission approved successfully.');
      } else {
        await api.rejectAdmission(id);
        notify('Admission rejected.');
      }

      await load();
    } catch (err) {
      notify(errorText(err));
    } finally {
      setWorkingId(null);
    }
  };

  return (
    <Panel
      title="Admission Applications"
      subtitle="Review and manage student applications."
      className="full-panel students-panel"
    >
      {error && <ErrorMessage message={error} />}

      <div className="table-actions">
        <div className="search-box">
          ⌕
          <input
            placeholder="Search applications..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="view-all" onClick={load}>Refresh ↻</button>
      </div>

      {loading ? (
        <LoadingState />
      ) : (
        <DataTable
          emptyMessage="No admission applications available."
          rows={filtered}
          columns={[
            {
              label: 'STUDENT',
              render: (item) => (
                <div className="student-cell">
                  <span className="student-avatar">
                    {getInitials(item.studentName)}
                  </span>
                  <div>
                    <b>{item.studentName}</b>
                    <div className="muted-cell">{item.studentEmail}</div>
                  </div>
                </div>
              ),
            },
            { label: 'COURSE', key: 'courseName' },
            { label: 'BATCH', key: 'batchName' },
            {
              label: 'APPLIED ON',
              render: (item) => formatDate(item.appliedAt),
            },
            {
              label: 'STATUS',
              render: (item) => <StatusBadge status={item.status} />,
            },
            {
              label: 'FEE',
              render: (item) => <FeeBadge status={item.feeStatus} />,
            },
            {
              label: 'ACTIONS',
              render: (item) => {
                const status = String(item.status || '').toLowerCase();

                if (status.includes('approv') || status.includes('reject')) {
                  return '-';
                }

                return (
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      className="approve-btn"
                      disabled={workingId === item.id}
                      onClick={() => updateAdmission(item.id, 'approve')}
                    >
                      {workingId === item.id ? 'Wait...' : 'Approve'}
                    </button>

                    <button
                      className="approve-btn"
                      style={{ background: '#fff0f0', color: '#c45b5b' }}
                      disabled={workingId === item.id}
                      onClick={() => updateAdmission(item.id, 'reject')}
                    >
                      Reject
                    </button>
                  </div>
                );
              },
            },
          ]}
        />
      )}
    </Panel>
  );
}

// ======================================================
// STUDENT MANAGEMENT
// ======================================================


function StudentManagementPanel() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
  });

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [success, setSuccess] = useState('');

  // LOAD STUDENTS
  const load = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await api.students();
      setStudents(safeArray(result));
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // OPEN EDIT FORM
  const handleEdit = (student) => {
    setEditingStudent(student);

    setFormData({
      fullName: student.fullName || '',
      email: student.email || '',
      phone: student.phone || '',
    });

    setError('');
    setSuccess('');
  };

  // CLOSE EDIT FORM
  const handleCancel = () => {
    setEditingStudent(null);

    setFormData({
      fullName: '',
      email: '',
      phone: '',
    });
  };

  // UPDATE FORM INPUTS
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SAVE UPDATED STUDENT
  const handleSave = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim()) {
      setError('Student name and email are required.');
      return;
    }

    setSaving(true);
    setError('');
    setSuccess('');

    try {
      await api.updateStudent(editingStudent.id, {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
      });

      setSuccess('Student updated successfully.');
      setEditingStudent(null);

      await load();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  // DELETE STUDENT
  const handleDelete = async (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.fullName}?`
    );

    if (!confirmed) return;

    setDeletingId(student.id);
    setError('');
    setSuccess('');

    try {
      const result = await api.deleteStudent(student.id);

      setSuccess(result?.message || 'Student deleted successfully.');

      await load();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setDeletingId(null);
    }
  };

  // SEARCH STUDENTS
  const filtered = students.filter((student) => {
    const query = search.toLowerCase();

    return (
      String(student.fullName || '').toLowerCase().includes(query) ||
      String(student.email || '').toLowerCase().includes(query) ||
      String(student.phone || '').toLowerCase().includes(query)
    );
  });

  return (
    <Panel
      title="Student Management"
      subtitle="View, edit and delete registered students."
      className="full-panel"
    >
      {error && <ErrorMessage message={error} />}

      {success && (
        <div className="success-message">
          {success}
        </div>
      )}

      {/* EDIT STUDENT FORM */}
      {editingStudent && (
        <div className="student-edit-form">
          <h3>Edit Student</h3>

          <form onSubmit={handleSave}>
            <div className="form-group">
              <label>Student Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter student name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="primary-btn"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>

              <button
                type="button"
                className="view-all"
                onClick={handleCancel}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SEARCH AND REFRESH */}
      <div className="table-actions">
        <div className="search-box">
          ⌕
          <input
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          className="view-all"
          onClick={load}
          disabled={loading}
        >
          Refresh ↻
        </button>
      </div>

      {/* STUDENT TABLE */}
      {loading ? (
        <LoadingState />
      ) : (
        <DataTable
          rows={filtered}
          emptyMessage="No registered students found."
          columns={[
            {
              label: 'STUDENT',
              render: (student) => (
                <div className="student-cell">
                  <span className="student-avatar">
                    {getInitials(student.fullName)}
                  </span>
                  <b>{student.fullName}</b>
                </div>
              ),
            },
            {
              label: 'EMAIL',
              key: 'email',
            },
            {
              label: 'PHONE',
              key: 'phone',
            },
            {
              label: 'ROLE',
              key: 'role',
            },
            {
              label: 'ACTIONS',
              render: (student) => (
                <div className="student-action-buttons">
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDelete(student)}
                    disabled={deletingId === student.id}
                  >
                    {deletingId === student.id
                      ? 'Deleting...'
                      : 'Delete'}
                  </button>
                </div>
              ),
            },
          ]}
        />
      )}
    </Panel>
  );
}


// ======================================================
// FACULTY MANAGEMENT
// ======================================================

function FacultyManagementPanel({ notify }) {
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const [modal, setModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [workingId, setWorkingId] = useState(null);
  const [editingFaculty, setEditingFaculty] = useState(null);

  const [facultyForm, setFacultyForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
  });

  // LOAD FACULTY
  const load = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await api.getFaculties();
      setFaculties(safeArray(result));
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // RESET FORM
  const resetForm = () => {
    setFacultyForm({
      fullName: '',
      email: '',
      phone: '',
      password: '',
    });

    setEditingFaculty(null);
  };

  const closeModal = () => {
    if (saving) return;

    setModal(false);
    resetForm();
  };

  // ADD FACULTY
  const openAddFaculty = () => {
    resetForm();
    setModal(true);
  };

  // EDIT FACULTY
  const openEditFaculty = (faculty) => {
    setEditingFaculty(faculty);

    setFacultyForm({
      fullName: faculty.fullName || '',
      email: faculty.email || '',
      phone: faculty.phone || '',
      password: '',
    });

    setModal(true);
  };

  // SAVE FACULTY
  const saveFaculty = async (event) => {
    event.preventDefault();

    if (
      !facultyForm.fullName.trim() ||
      !facultyForm.email.trim()
    ) {
      notify('Please enter Faculty name and email.');
      return;
    }

    if (!editingFaculty && facultyForm.password.length < 8) {
      notify('Password must contain at least 8 characters.');
      return;
    }

    const payload = {
      fullName: facultyForm.fullName.trim(),
      email: facultyForm.email.trim(),
      phone: facultyForm.phone.trim(),
    };

    if (!editingFaculty) {
      payload.password = facultyForm.password;
    }

    setSaving(true);

    try {
      if (editingFaculty) {
        await api.updateFaculty(editingFaculty.id, payload);
        notify('Faculty updated successfully.');
      } else {
        await api.createFaculty(payload);
        notify('Faculty account created successfully.');
      }

      setModal(false);
      resetForm();
      await load();
    } catch (err) {
      notify(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  // DELETE FACULTY
  const deleteFaculty = async (faculty) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete Faculty "${faculty.fullName}"?`
    );

    if (!confirmed) return;

    setWorkingId(faculty.id);

    try {
      await api.deleteFaculty(faculty.id);
      notify('Faculty deleted successfully.');
      await load();
    } catch (err) {
      notify(errorText(err));
    } finally {
      setWorkingId(null);
    }
  };

  // SEARCH FACULTY
  const filtered = faculties.filter((faculty) => {
    const query = search.toLowerCase();

    return (
      String(faculty.fullName || '').toLowerCase().includes(query) ||
      String(faculty.email || '').toLowerCase().includes(query) ||
      String(faculty.phone || '').toLowerCase().includes(query)
    );
  });

  return (
    <>
      <PageHeading
        eyebrow="FACULTY MANAGEMENT"
        title="Manage Faculty"
        description="Create, update and manage Faculty accounts."
        action={
          <button
            className="btn btn-primary"
            onClick={openAddFaculty}
          >
            + Add Faculty
          </button>
        }
      />

      {error && <ErrorMessage message={error} />}

      <Panel
        title="Faculty Accounts"
        subtitle="Manage Faculty members registered in Learnify."
        className="full-panel"
        action={
          <button className="view-all" onClick={load}>
            Refresh ↻
          </button>
        }
      >
        <div className="table-actions">
          <div className="search-box">
            ⌕
            <input
              placeholder="Search faculty..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <LoadingState />
        ) : (
          <DataTable
            rows={filtered}
            emptyMessage="No Faculty accounts found. Add your first Faculty member."
            columns={[
              {
                label: 'FACULTY',
                render: (faculty) => (
                  <div className="student-cell">
                    <span className="student-avatar">
                      {getInitials(faculty.fullName)}
                    </span>
                    <b>{faculty.fullName}</b>
                  </div>
                ),
              },
              { label: 'EMAIL', key: 'email' },
              {
                label: 'PHONE',
                render: (faculty) => faculty.phone || '—',
              },
              {
                label: 'ROLE',
                render: () => (
                  <span className="status approved">
                    Faculty
                  </span>
                ),
              },
              {
                label: 'ACTIONS',
                render: (faculty) => (
                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      flexWrap: 'wrap',
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn-outline btn-small"
                      disabled={workingId === faculty.id}
                      onClick={() => openEditFaculty(faculty)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="btn btn-small"
                      style={{
                        background: 'rgba(239, 68, 68, 0.12)',
                        color: '#ef6b75',
                        border: '1px solid rgba(239, 68, 68, 0.25)',
                      }}
                      disabled={workingId === faculty.id}
                      onClick={() => deleteFaculty(faculty)}
                    >
                      {workingId === faculty.id ? 'Wait...' : 'Delete'}
                    </button>
                  </div>
                ),
              },
            ]}
          />
        )}
      </Panel>

      {/* FACULTY FORM MODAL */}
      {modal && (
        <div
          className="modal-backdrop"
          onClick={(event) => {
            if (
              event.target === event.currentTarget &&
              !saving
            ) {
              closeModal();
            }
          }}
        >
          <div className="modal-card">
            <button
              type="button"
              className="modal-close"
              disabled={saving}
              onClick={closeModal}
            >
              ×
            </button>

            <h2>
              {editingFaculty ? 'Edit Faculty' : 'Create Faculty Account'}
            </h2>

            <p>
              {editingFaculty
                ? 'Update Faculty account information.'
                : 'Enter the details to create a new Faculty account.'}
            </p>

            <form onSubmit={saveFaculty}>
              <label>
                Full Name
                <input
                  type="text"
                  required
                  maxLength="100"
                  placeholder="Enter full name"
                  value={facultyForm.fullName}
                  onChange={(e) =>
                    setFacultyForm({
                      ...facultyForm,
                      fullName: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  required
                  maxLength="160"
                  placeholder="Enter email address"
                  value={facultyForm.email}
                  onChange={(e) =>
                    setFacultyForm({
                      ...facultyForm,
                      email: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Phone Number
                <input
                  type="tel"
                  maxLength="20"
                  placeholder="Enter phone number"
                  value={facultyForm.phone}
                  onChange={(e) =>
                    setFacultyForm({
                      ...facultyForm,
                      phone: e.target.value,
                    })
                  }
                />
              </label>

              {!editingFaculty && (
                <label>
                  Password
                  <input
                    type="password"
                    required
                    minLength="8"
                    maxLength="72"
                    placeholder="Minimum 8 characters"
                    value={facultyForm.password}
                    onChange={(e) =>
                      setFacultyForm({
                        ...facultyForm,
                        password: e.target.value,
                      })
                    }
                  />
                </label>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving
                  ? 'Please wait...'
                  : editingFaculty
                    ? 'Update Faculty'
                    : 'Create Faculty'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

// ======================================================
// COURSE APPLICATION - STUDENT
// ======================================================

function CourseApplyPanel({ notify }) {
  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [applications, setApplications] = useState([]);

  const [courseId, setCourseId] = useState('');
  const [batchId, setBatchId] = useState('');
  const [remarks, setRemarks] = useState('');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');

    try {
      const [courseData, batchData, admissionData] = await Promise.all([
        api.courses(),
        api.batches(),
        api.admissions(),
      ]);

      setCourses(safeArray(courseData));
      setBatches(safeArray(batchData));
      setApplications(safeArray(admissionData));
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const selectedCourse = courses.find(
    (course) => String(course.id) === String(courseId)
  );

  const availableBatches = batches.filter(
    (batch) => String(batch.courseId) === String(courseId)
  );

  const apply = async (event) => {
    event.preventDefault();

    if (!courseId) {
      setError('Please select a course.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const payload = {
        courseId: Number(courseId),
        remarks: remarks.trim(),
      };

      if (batchId) payload.batchId = Number(batchId);

      await api.apply(payload);

      setCourseId('');
      setBatchId('');
      setRemarks('');

      notify('Your application has been submitted.');
      await load();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeading
        eyebrow="STUDENT PORTAL"
        title="Explore Courses"
        description="Choose your course and apply for admission."
      />

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <LoadingState />
      ) : (
        <>
         
<div className="course-apply-grid">
  {courses.map((course) => (
    <div className="course-apply-card" key={course.id}>
      <span className="course-icon">▤</span>

      <b className="student-course-name">
        {course.name}
      </b>

      <small className="student-course-category">
        {course.category || 'General Course'}
      </small>

      <span className="student-course-duration">
        {course.durationMonths} Months
      </span>

      <span className="student-course-fees">
        {formatCurrency(course.fees)}
      </span>

      <button
        className="btn btn-primary btn-small"
        onClick={() => {
          setCourseId(String(course.id));
          setBatchId('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        Select Course →
      </button>
    </div>
  ))}
</div>


          {!courses.length && (
            <EmptyState message="No active courses are available right now." />
          )}

          <form className="apply-form" onSubmit={apply}>
            <h3>Apply for Admission</h3>

            <label>
              Select Course
              <select
                value={courseId}
                onChange={(e) => {
                  setCourseId(e.target.value);
                  setBatchId('');
                }}
                required
              >
                <option value="">Choose a course</option>
                {courses.map((course) => (
                  <option value={course.id} key={course.id}>
                    {course.name} - {formatCurrency(course.fees)}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Select Batch (Optional)
              <select
                value={batchId}
                onChange={(e) => setBatchId(e.target.value)}
                disabled={!courseId}
              >
                <option value="">Choose a batch</option>
                {availableBatches.map((batch) => (
                  <option value={batch.id} key={batch.id}>
                    {batch.name} ({batch.startTime} - {batch.endTime})
                  </option>
                ))}
              </select>
            </label>

            <label>
              Remarks
              <textarea
                rows="3"
                placeholder="Write any additional information..."
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
              />
            </label>

            {selectedCourse && (
              <p className="apply-message">
                Selected: {selectedCourse.name} | Fees:{' '}
                {formatCurrency(selectedCourse.fees)}
              </p>
            )}

            <button
              className="btn btn-primary"
              type="submit"
              disabled={submitting || !courses.length}
            >
              {submitting ? 'Submitting...' : 'Submit Application →'}
            </button>
          </form>

          <div className="my-applications">
            <h3>My Applications</h3>

            <DataTable
              rows={applications}
              emptyMessage="You have not applied for any course yet."
              columns={[
                { label: 'COURSE', key: 'courseName' },
                { label: 'BATCH', key: 'batchName' },
                {
                  label: 'APPLIED ON',
                  render: (item) => formatDate(item.appliedAt),
                },
                {
                  label: 'STATUS',
                  render: (item) => <StatusBadge status={item.status} />,
                },
                {
                  label: 'FEE STATUS',
                  render: (item) => <FeeBadge status={item.feeStatus} />,
                },
              ]}
            />
          </div>
        </>
      )}
    </>
  );
}

// ======================================================
// ATTENDANCE MANAGEMENT
// ======================================================

function AttendancePanel({ user, notify }) {
  const isStudent = user.role === 'Student';
  const isAdmin = user.role === 'Admin';
  const isFaculty = user.role === 'Faculty';

  const [attendance, setAttendance] = useState([]);
  const [admissions, setAdmissions] = useState([]);
  const [batches, setBatches] = useState([]);

  const [studentId, setStudentId] = useState('');
  const [batchId, setBatchId] = useState('');
  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // ==================== LOAD ATTENDANCE DATA ====================

  const load = async () => {
    setLoading(true);
    setError('');

    try {
      if (isStudent) {
        const result = await api.attendance(user.userId);
        setAttendance(safeArray(result));
      } else if (isAdmin) {
        const [admissionData, batchData, attendanceData] =
          await Promise.all([
            api.admissions(),
            api.batches(),
            api.getAllAttendance(),
          ]);

        setAdmissions(safeArray(admissionData));
        setBatches(safeArray(batchData));
        setAttendance(safeArray(attendanceData));
      } else if (isFaculty) {
        const [admissionData, batchData] = await Promise.all([
          api.admissions(),
          api.batches(),
        ]);

        setAdmissions(safeArray(admissionData));
        setBatches(safeArray(batchData));
      }
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [user.userId, user.role]);

  // ==================== FACULTY ASSIGNED BATCHES ====================

  const assignedBatches = useMemo(() => {
    if (!isFaculty) return batches;

    return batches.filter(
      (batch) => String(batch.facultyId) === String(user.userId)
    );
  }, [batches, isFaculty, user.userId]);

  // ==================== SELECTED BATCH ====================

  const selectedBatch = assignedBatches.find(
    (batch) => String(batch.id) === String(batchId)
  );

  // ==================== APPROVED STUDENTS ====================

  const approvedStudents = useMemo(() => {
    return admissions.filter((item) => {
      const approved = String(item.status || '')
        .toLowerCase()
        .includes('approv');

      if (!approved) return false;

      // Faculty can only see students in their assigned batches.
      if (isFaculty) {
        const belongsToAssignedBatch = assignedBatches.some(
          (batch) =>
            (
              item.batchId != null &&
              String(item.batchId) === String(batch.id)
            ) ||
            (
              item.batchName &&
              String(item.batchName).trim().toLowerCase() ===
                String(batch.name || '').trim().toLowerCase()
            )
        );

        if (!belongsToAssignedBatch) return false;
      }

      // Filter students according to the selected batch.
      if (batchId) {
        return (
          (
            item.batchId != null &&
            String(item.batchId) === String(batchId)
          ) ||
          (
            item.batchName &&
            String(item.batchName).trim().toLowerCase() ===
              String(selectedBatch?.name || '').trim().toLowerCase()
          )
        );
      }

      return true;
    });
  }, [admissions, assignedBatches, batchId, isFaculty, selectedBatch]);

  // ==================== MARK ATTENDANCE ====================

  const mark = async (present) => {
    if (!batchId || !studentId || !attendanceDate) {
      notify('Please select a batch, student and date.');
      return;
    }

    // Extra frontend protection for Faculty.
    if (
      isFaculty &&
      !assignedBatches.some(
        (batch) => String(batch.id) === String(batchId)
      )
    ) {
      notify('You are not assigned to this batch.');
      return;
    }

    const selectedStudent = approvedStudents.find(
      (student) => String(student.studentId) === String(studentId)
    );

    if (!selectedStudent) {
      notify('Please select a valid student from this batch.');
      return;
    }

    setSaving(true);

    try {
      await api.markAttendance({
        batchId: Number(batchId),
        studentId: Number(studentId),
        attendanceDate,
        present,
      });

      notify('Attendance saved successfully.');
      setStudentId('');

      if (isAdmin) {
        const result = await api.getAllAttendance();
        setAttendance(safeArray(result));
      }
    } catch (err) {
      notify(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState />;

  // ==================== STUDENT ATTENDANCE ====================

  if (isStudent) {
    return (
      <>
        <PageHeading
          eyebrow="STUDENT PORTAL"
          title="My Attendance"
          description="View your attendance records."
        />

        {error && <ErrorMessage message={error} />}

        <Panel title="Attendance History">
          <DataTable
            rows={attendance}
            emptyMessage="No attendance records found."
            columns={[
              {
                label: 'DATE',
                render: (item) => formatDate(item.attendanceDate),
              },
              { label: 'BATCH', key: 'batchName' },
              {
                label: 'STATUS',
                render: (item) => (
                  <StatusBadge
                    status={item.present ? 'Present' : 'Absent'}
                  />
                ),
              },
            ]}
          />
        </Panel>
      </>
    );
  }

  // ==================== ADMIN AND FACULTY ATTENDANCE ====================

  return (
    <>
      <PageHeading
        eyebrow="ATTENDANCE MANAGEMENT"
        title="Manage Attendance"
        description="Record and manage attendance for approved students."
      />

      {error && <ErrorMessage message={error} />}

      {/* MARK ATTENDANCE */}

      <Panel
        title="Mark Attendance"
        subtitle="Select batch, student and date."
      >
        <div className="apply-form">
          <label>
            Batch
            <select
              value={batchId}
              onChange={(e) => {
                setBatchId(e.target.value);
                setStudentId('');
              }}
            >
              <option value="">Select Batch</option>

              {assignedBatches.map((batch) => (
                <option value={batch.id} key={batch.id}>
                  {batch.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Student
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              disabled={!batchId}
            >
              <option value="">Select Student</option>

              {approvedStudents.map((student) => (
                <option
                  value={student.studentId}
                  key={student.id}
                >
                  {student.studentName}
                </option>
              ))}
            </select>
          </label>

          <label>
            Attendance Date
            <input
              type="date"
              value={attendanceDate}
              onChange={(e) => setAttendanceDate(e.target.value)}
            />
          </label>

          <div
            style={{
              display: 'flex',
              gap: 10,
              gridColumn: '1/-1',
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              className="btn btn-primary"
              disabled={saving}
              onClick={() => mark(true)}
            >
              {saving ? 'Saving...' : 'Mark Present'}
            </button>

            <button
              type="button"
              className="btn btn-outline"
              disabled={saving}
              onClick={() => mark(false)}
            >
              {saving ? 'Saving...' : 'Mark Absent'}
            </button>
          </div>
        </div>
      </Panel>

      {/* APPROVED STUDENTS */}

      <Panel
        title="Approved Students"
        subtitle={
          isFaculty
            ? 'Students from your assigned batches only.'
            : 'Students available for attendance.'
        }
      >
        <DataTable
          rows={approvedStudents}
          emptyMessage="No approved students found for this batch."
          columns={[
            { label: 'STUDENT', key: 'studentName' },
            { label: 'COURSE', key: 'courseName' },
            { label: 'BATCH', key: 'batchName' },
          ]}
        />
      </Panel>

      {/* ADMIN ATTENDANCE HISTORY */}

      {isAdmin && (
        <Panel
          title="Attendance History"
          subtitle="View all recorded student attendance."
        >
          <DataTable
            rows={attendance}
            emptyMessage="No attendance records found."
            columns={[
              { label: 'STUDENT', key: 'studentName' },
              { label: 'BATCH', key: 'batchName' },
              {
                label: 'DATE',
                render: (item) => formatDate(item.attendanceDate),
              },
              {
                label: 'STATUS',
                render: (item) => (
                  <StatusBadge
                    status={item.present ? 'Present' : 'Absent'}
                  />
                ),
              },
            ]}
          />
        </Panel>
      )}
    </>
  );
}

// ======================================================
// FEES AND PAYMENTS
// ======================================================


function FeePanel({ user, notify }) {
  const isStudent = user.role === 'Student';
  const isAdmin = user.role === 'Admin';

  const [students, setStudents] = useState([]);
  const [admissions, setAdmissions] = useState([]);
  const [fees, setFees] = useState([]);

  const [studentId, setStudentId] = useState(
    isStudent ? String(user.userId) : ''
  );

  const [form, setForm] = useState({
    admissionId: '',
    amount: '',
    paymentMode: 'Cash',
    referenceNo: '',
    remarks: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // ==================== LOAD INITIAL DATA ====================

  const load = async () => {
    setLoading(true);
    setError('');

    try {
      if (isStudent) {
        const result = await api.fees(user.userId);
        setFees(safeArray(result));
      } else if (isAdmin) {
        const [studentData, admissionData, feeData] =
          await Promise.all([
            api.students(),
            api.admissions(),
            api.getAllFees(),
          ]);

        setStudents(safeArray(studentData));
        setAdmissions(safeArray(admissionData));
        setFees(safeArray(feeData));
      } else {
        const [studentData, admissionData] =
          await Promise.all([
            api.students(),
            api.admissions(),
          ]);

        setStudents(safeArray(studentData));
        setAdmissions(safeArray(admissionData));
      }
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [user.userId, user.role]);

  // ==================== FILTER PAYMENT HISTORY ====================

  useEffect(() => {
    if (isStudent || !isAdmin) return;

    let active = true;

    const loadPayments = async () => {
      setError('');

      try {
        const result = studentId
          ? await api.fees(studentId)
          : await api.getAllFees();

        if (active) {
          setFees(safeArray(result));
        }
      } catch (err) {
        if (active) {
          setError(errorText(err));
        }
      }
    };

    loadPayments();

    return () => {
      active = false;
    };
  }, [studentId, isStudent, isAdmin]);

  // ==================== SELECTED STUDENT ADMISSIONS ====================

  const studentAdmissions = admissions.filter(
    (item) =>
      String(item.studentId) === String(studentId) &&
      String(item.status || '').toLowerCase().includes('approv')
  );

  // ==================== RECORD PAYMENT ====================

  const addPayment = async (event) => {
    event.preventDefault();

    if (!studentId || !form.amount || Number(form.amount) <= 0) {
      notify('Select a student and enter a valid amount.');
      return;
    }

    setSaving(true);

    try {
      const payload = {
        studentId: Number(studentId),
        amount: Number(form.amount),
        paymentMode: form.paymentMode,
        referenceNo: form.referenceNo.trim(),
        remarks: form.remarks.trim(),
      };

      if (form.admissionId) {
        payload.admissionId = Number(form.admissionId);
      }

      await api.addFee(payload);

      notify('Payment recorded successfully.');

      setForm({
        admissionId: '',
        amount: '',
        paymentMode: 'Cash',
        referenceNo: '',
        remarks: '',
      });

      // Refresh selected student's payment history
      const result = await api.fees(studentId);
      setFees(safeArray(result));

    } catch (err) {
      notify(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState />;

  // ==================== STUDENT FEE HISTORY ====================

  if (isStudent) {
    return (
      <>
        <PageHeading
          eyebrow="STUDENT PORTAL"
          title="Fee History"
          description="View your payment records."
        />

        {error && <ErrorMessage message={error} />}

        <Panel title="My Payments">
          <DataTable
            rows={fees}
            emptyMessage="No fee payments found."
            columns={[
              {
                label: 'PAYMENT DATE',
                render: (item) => formatDate(item.paidOn),
              },
              {
                label: 'AMOUNT',
                render: (item) => formatCurrency(item.amount),
              },
              { label: 'MODE', key: 'paymentMode' },
              { label: 'REFERENCE', key: 'referenceNo' },
              { label: 'REMARKS', key: 'remarks' },
            ]}
          />
        </Panel>
      </>
    );
  }

  // ==================== FACULTY VIEW ====================

  if (!isAdmin) {
    return (
      <>
        <PageHeading
          eyebrow="FACULTY PORTAL"
          title="Student Fee History"
          description="View payment records for a student."
        />

        <Panel title="Select Student">
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          >
            <option value="">Choose student</option>
            {students.map((student) => (
              <option value={student.id} key={student.id}>
                {student.fullName}
              </option>
            ))}
          </select>
        </Panel>

        {error && <ErrorMessage message={error} />}

        <Panel title="Payment History">
          <DataTable
            rows={fees}
            emptyMessage="Select a student to view payment history."
            columns={[
              { label: 'STUDENT', key: 'studentName' },
              {
                label: 'AMOUNT',
                render: (item) => formatCurrency(item.amount),
              },
              { label: 'MODE', key: 'paymentMode' },
              { label: 'REFERENCE', key: 'referenceNo' },
              {
                label: 'DATE',
                render: (item) => formatDate(item.paidOn),
              },
            ]}
          />
        </Panel>
      </>
    );
  }

  // ==================== ADMIN FINANCE MANAGEMENT ====================

  return (
    <>
      <PageHeading
        eyebrow="FINANCE MANAGEMENT"
        title="Fees & Payments"
        description="Record and review student payments."
      />

      {error && <ErrorMessage message={error} />}

      <Panel title="Record New Payment">
        <form className="apply-form" onSubmit={addPayment}>
          <label>
            Select Student
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              required
            >
              <option value="">Choose student</option>

              {students.map((student) => (
                <option value={student.id} key={student.id}>
                  {student.fullName}
                </option>
              ))}
            </select>
          </label>

          <label>
            Admission
            <select
              value={form.admissionId}
              onChange={(e) =>
                setForm({
                  ...form,
                  admissionId: e.target.value,
                })
              }
            >
              <option value="">Select admission (optional)</option>

              {studentAdmissions.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.courseName} - {item.batchName || 'No Batch'}
                </option>
              ))}
            </select>
          </label>

          <label>
            Amount
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={(e) =>
                setForm({
                  ...form,
                  amount: e.target.value,
                })
              }
              required
            />
          </label>

          <label>
            Payment Mode
            <select
              value={form.paymentMode}
              onChange={(e) =>
                setForm({
                  ...form,
                  paymentMode: e.target.value,
                })
              }
            >
              <option>Cash</option>
              <option>UPI</option>
              <option>Online</option>
              <option>Bank Transfer</option>
              <option>Card</option>
            </select>
          </label>

          <label>
            Reference Number
            <input
              value={form.referenceNo}
              onChange={(e) =>
                setForm({
                  ...form,
                  referenceNo: e.target.value,
                })
              }
              placeholder="Transaction reference"
            />
          </label>

          <label>
            Remarks
            <input
              value={form.remarks}
              onChange={(e) =>
                setForm({
                  ...form,
                  remarks: e.target.value,
                })
              }
              placeholder="Payment details"
            />
          </label>

          <button className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Record Payment →'}
          </button>
        </form>
      </Panel>

      <Panel title="Payment History">
        <DataTable
          rows={fees}
          emptyMessage={
            studentId
              ? 'No payments found for the selected student.'
              : 'No payments found.'
          }
          columns={[
            { label: 'STUDENT', key: 'studentName' },
            {
              label: 'AMOUNT',
              render: (item) => formatCurrency(item.amount),
            },
            { label: 'MODE', key: 'paymentMode' },
            { label: 'REFERENCE', key: 'referenceNo' },
            {
              label: 'DATE',
              render: (item) => formatDate(item.paidOn),
            },
          ]}
        />
      </Panel>
    </>
  );
}


// ======================================================
// GENERIC MANAGEMENT - COURSES AND BATCHES
// ======================================================


function GenericPanel({ active, user, notify }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modal, setModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [workingId, setWorkingId] = useState(null);

  const [editingCourse, setEditingCourse] = useState(null);
  const [editingBatch, setEditingBatch] = useState(null);

  // STUDENT EDIT STATES
  const [studentModal, setStudentModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentForm, setStudentForm] = useState({
    fullName: '',
    email: '',
    phone: '',
  });

  const [courses, setCourses] = useState([]);
  const [faculties, setFaculties] = useState([]);

  const [courseForm, setCourseForm] = useState({
    name: '',
    category: '',
    durationMonths: '',
    fees: '',
    totalSeats: '',
    description: '',
  });

  const [batchForm, setBatchForm] = useState({
    name: '',
    courseId: '',
    facultyId: '',
    startTime: '',
    endTime: '',
    capacity: '',
  });

  // ==================== LOAD DATA ====================

  const load = async () => {
    setLoading(true);
    setError('');

    try {
      if (active === 'Courses') {
        const result = await api.courses();
        setItems(safeArray(result));
      } else if (active === 'Batches' || active === 'My Batches') {
        const result = await api.batches();

        let list = safeArray(result);

        if (user.role === 'Faculty') {
          list = list.filter(
            (item) => String(item.facultyId) === String(user.userId)
          );
        }

        setItems(list);
      } else if (active === 'Student List') {
        const result = await api.students();
        setItems(safeArray(result));
      } else {
        setItems([]);
      }
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  // ==================== LOAD COURSE AND FACULTY OPTIONS ====================

  const loadBatchOptions = async () => {
    try {
      const [courseData, facultyData] = await Promise.all([
        api.courses(),
        api.faculties(),
      ]);

      setCourses(safeArray(courseData).filter((course) => course.active));
      setFaculties(safeArray(facultyData));
    } catch (err) {
      setError(errorText(err));
    }
  };

  useEffect(() => {
    load();

    if (active === 'Batches') {
      loadBatchOptions();
    }
  }, [active, user.role, user.userId]);

  // ==================== RESET FORMS ====================

  const resetCourseForm = () => {
    setCourseForm({
      name: '',
      category: '',
      durationMonths: '',
      fees: '',
      totalSeats: '',
      description: '',
    });

    setEditingCourse(null);
  };

  const resetBatchForm = () => {
    setBatchForm({
      name: '',
      courseId: '',
      facultyId: '',
      startTime: '',
      endTime: '',
      capacity: '',
    });

    setEditingBatch(null);
  };

  const closeModal = () => {
    setModal(false);
    resetCourseForm();
    resetBatchForm();
  };

  // ==================== COURSE MANAGEMENT ====================

  const openAddCourse = () => {
    resetCourseForm();
    setModal(true);
  };

  const openEditCourse = (course) => {
    setEditingCourse(course);

    setCourseForm({
      name: course.name || '',
      category: course.category || '',
      durationMonths: course.durationMonths ?? '',
      fees: course.fees ?? '',
      totalSeats: course.totalSeats ?? '',
      description: course.description || '',
    });

    setModal(true);
  };

  const saveCourse = async (event) => {
    event.preventDefault();

    if (
      !courseForm.name.trim() ||
      Number(courseForm.durationMonths) < 1 ||
      Number(courseForm.fees) < 0 ||
      Number(courseForm.totalSeats) < 1
    ) {
      notify('Please enter valid course information.');
      return;
    }

    const payload = {
      name: courseForm.name.trim(),
      category: courseForm.category.trim(),
      durationMonths: Number(courseForm.durationMonths),
      fees: Number(courseForm.fees),
      totalSeats: Number(courseForm.totalSeats),
      description: courseForm.description.trim(),
    };

    setSaving(true);

    try {
      if (editingCourse) {
        await api.updateCourse(editingCourse.id, payload);
        notify('Course updated successfully.');
      } else {
        await api.createCourse(payload);
        notify('Course created successfully.');
      }

      closeModal();
      await load();
    } catch (err) {
      notify(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  const deleteCourse = async (course) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${course.name}"?`
    );

    if (!confirmed) return;

    setWorkingId(course.id);

    try {
      await api.deleteCourse(course.id);
      notify('Course deleted successfully.');
      await load();
    } catch (err) {
      notify(errorText(err));
    } finally {
      setWorkingId(null);
    }
  };

  // ==================== BATCH MANAGEMENT ====================

  const openAddBatch = () => {
    resetBatchForm();
    setModal(true);
  };

  const openEditBatch = (batch) => {
    setEditingBatch(batch);

    setBatchForm({
      name: batch.name || '',
      courseId: String(batch.courseId || ''),
      facultyId: batch.facultyId ? String(batch.facultyId) : '',
      startTime: batch.startTime || '',
      endTime: batch.endTime || '',
      capacity: batch.capacity ?? '',
    });

    setModal(true);
  };

  const saveBatch = async (event) => {
    event.preventDefault();

    if (
      !batchForm.name.trim() ||
      !batchForm.courseId ||
      !batchForm.startTime ||
      !batchForm.endTime ||
      Number(batchForm.capacity) < 1
    ) {
      notify('Please complete all required batch fields.');
      return;
    }

    if (batchForm.endTime <= batchForm.startTime) {
      notify('End time must be later than start time.');
      return;
    }

    const payload = {
      name: batchForm.name.trim(),
      courseId: Number(batchForm.courseId),
      facultyId: batchForm.facultyId
        ? Number(batchForm.facultyId)
        : null,
      startTime: batchForm.startTime,
      endTime: batchForm.endTime,
      capacity: Number(batchForm.capacity),
    };

    setSaving(true);

    try {
      if (editingBatch) {
        await api.updateBatch(editingBatch.id, payload);
        notify('Batch updated successfully.');
      } else {
        await api.createBatch(payload);
        notify('Batch created successfully.');
      }

      closeModal();
      await load();
    } catch (err) {
      notify(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  const deleteBatch = async (batch) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${batch.name}"?`
    );

    if (!confirmed) return;

    setWorkingId(batch.id);

    try {
      await api.deleteBatch(batch.id);
      notify('Batch deleted successfully.');
      await load();
    } catch (err) {
      notify(errorText(err));
    } finally {
      setWorkingId(null);
    }
  };

  // ==================== STUDENT MANAGEMENT ====================

  // OPEN STUDENT EDIT FORM
  const openEditStudent = (student) => {
    setEditingStudent(student);

    setStudentForm({
      fullName: student.fullName || '',
      email: student.email || '',
      phone: student.phone || '',
    });

    setStudentModal(true);
  };

  // CLOSE STUDENT EDIT FORM
  const closeStudentModal = () => {
    setStudentModal(false);
    setEditingStudent(null);

    setStudentForm({
      fullName: '',
      email: '',
      phone: '',
    });
  };

  // SAVE STUDENT CHANGES
  const saveStudent = async (event) => {
    event.preventDefault();

    if (
      !studentForm.fullName.trim() ||
      !studentForm.email.trim()
    ) {
      notify('Student name and email are required.');
      return;
    }

    setSaving(true);

    try {
      await api.updateStudent(editingStudent.id, {
        fullName: studentForm.fullName.trim(),
        email: studentForm.email.trim(),
        phone: studentForm.phone.trim(),
      });

      notify('Student updated successfully.');

      closeStudentModal();
      await load();
    } catch (err) {
      notify(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  // DELETE STUDENT
  const deleteStudent = async (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.fullName}?`
    );

    if (!confirmed) return;

    setWorkingId(student.id);

    try {
      const result = await api.deleteStudent(student.id);

      notify(result?.message || 'Student deleted successfully.');

      await load();
    } catch (err) {
      notify(errorText(err));
    } finally {
      setWorkingId(null);
    }
  };

  // ==================== PAGE SETTINGS ====================

  const canCreate =
    user.role === 'Admin' &&
    ['Courses', 'Batches'].includes(active);

  const heading = {
    Courses: [
      'COURSE MANAGEMENT',
      'Manage Courses',
      'Create, edit and manage available courses.',
    ],
    Batches: [
      'BATCH MANAGEMENT',
      'Manage Batches',
      'Create, edit and manage coaching batches.',
    ],
    'My Batches': [
      'FACULTY PORTAL',
      'My Batches',
      'View batches assigned to you.',
    ],
    'Student List': [
      'FACULTY PORTAL',
      'Student List',
      'View and manage registered students.',
    ],
  }[active];

  // ==================== MANAGEMENT PAGES ====================

  if (heading) {
    return (
      <>
        <PageHeading
          eyebrow={heading[0]}
          title={heading[1]}
          description={heading[2]}
          action={
            canCreate ? (
              <button
                className="btn btn-primary"
                onClick={
                  active === 'Courses'
                    ? openAddCourse
                    : openAddBatch
                }
              >
                + Add {active === 'Courses' ? 'Course' : 'Batch'}
              </button>
            ) : null
          }
        />

        {error && <ErrorMessage message={error} />}

        <Panel
          title={active}
          subtitle="Records from your Learnify database."
          className="generic-panel"
          action={
            <button
              className="view-all"
              onClick={load}
              disabled={loading}
            >
              Refresh ↻
            </button>
          }
        >
          {loading ? (
            <LoadingState />
          ) : active === 'Courses' ? (
            <DataTable
              rows={items}
              emptyMessage="No courses found. Add your first course."
              columns={[
                { label: 'COURSE', key: 'name' },
                { label: 'CATEGORY', key: 'category' },
                {
                  label: 'DURATION',
                  render: (item) => `${item.durationMonths} Months`,
                },
                {
                  label: 'FEES',
                  render: (item) => formatCurrency(item.fees),
                },
                { label: 'SEATS', key: 'totalSeats' },
                {
                  label: 'STATUS',
                  render: (item) => (
                    <span className={`status ${item.active ? 'approved' : 'rejected'}`}>
                      {item.active ? 'Active' : 'Inactive'}
                    </span>
                  ),
                },
                {
                  label: 'ACTIONS',
                  render: (item) => (
                    <div style={{
                      display: 'flex',
                      gap: 8,
                      flexWrap: 'wrap',
                    }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-small"
                        disabled={!item.active || workingId === item.id}
                        onClick={() => openEditCourse(item)}
                      >
                        ✎ Edit
                      </button>

                      <button
                        type="button"
                        className="btn btn-small"
                        style={{
                          background: 'rgba(239, 68, 68, 0.12)',
                          color: '#ef6b75',
                          border: '1px solid rgba(239, 68, 68, 0.25)',
                        }}
                        disabled={!item.active || workingId === item.id}
                        onClick={() => deleteCourse(item)}
                      >
                        {workingId === item.id ? 'Wait...' : '✕ Delete'}
                      </button>
                    </div>
                  ),
                },
              ]}
            />
          ) : active === 'Student List' ? (
            
<DataTable
  rows={items}
  emptyMessage="No students found."
  columns={[
    {
      label: 'STUDENT',
      render: (student) => (
        <div className="student-cell">
          <span className="student-avatar">
            {getInitials(student.fullName)}
          </span>
          <b>{student.fullName}</b>
        </div>
      ),
    },
    {
      label: 'EMAIL',
      key: 'email',
    },
    {
      label: 'PHONE',
      key: 'phone',
    },
    ...(user.role === 'Admin'
      ? [
          {
            label: 'ACTIONS',
            render: (student) => (
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-small"
                  onClick={() => openEditStudent(student)}
                >
                  ✎ Edit
                </button>

                <button
                  type="button"
                  className="btn btn-small"
                  disabled={workingId === student.id}
                  onClick={() => deleteStudent(student)}
                >
                  ✕ Delete
                </button>
              </div>
            ),
          },
        ]
      : []),
  ]}
/>

          ) : (
            <DataTable
              rows={items}
              emptyMessage="No batches found. Create your first batch."
              columns={[
                { label: 'BATCH', key: 'name' },
                { label: 'COURSE', key: 'courseName' },
                {
                  label: 'FACULTY',
                  render: (item) => item.facultyName || 'Not Assigned',
                },
                {
                  label: 'TIMING',
                  render: (item) =>
                    `${item.startTime} - ${item.endTime}`,
                },
                { label: 'CAPACITY', key: 'capacity' },
                {
                  label: 'STATUS',
                  render: (item) => (
                    <span className={`status ${item.active ? 'approved' : 'rejected'}`}>
                      {item.active ? 'Active' : 'Inactive'}
                    </span>
                  ),
                },
                ...(active === 'Batches' && user.role === 'Admin'
                  ? [{
                      label: 'ACTIONS',
                      render: (item) => (
                        <div style={{
                          display: 'flex',
                          gap: 8,
                          flexWrap: 'wrap',
                        }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-small"
                            disabled={!item.active || workingId === item.id}
                            onClick={() => openEditBatch(item)}
                          >
                            ✎ Edit
                          </button>

                          <button
                            type="button"
                            className="btn btn-small"
                            style={{
                              background: 'rgba(239, 68, 68, 0.12)',
                              color: '#ef6b75',
                              border: '1px solid rgba(239, 68, 68, 0.25)',
                            }}
                            disabled={!item.active || workingId === item.id}
                            onClick={() => deleteBatch(item)}
                          >
                            {workingId === item.id ? 'Wait...' : '✕ Delete'}
                          </button>
                        </div>
                      ),
                    }]
                  : []),
              ]}
            />
          )}
        </Panel>

        {/* ==================== COURSE AND BATCH MODAL ==================== */}

        {modal && (
          <div
            className="modal-backdrop"
            onClick={(event) => {
              if (event.target === event.currentTarget && !saving) {
                closeModal();
              }
            }}
          >
            <div className="modal-card">
              <button
                type="button"
                className="modal-close"
                disabled={saving}
                onClick={closeModal}
              >
                ×
              </button>

              {active === 'Courses' ? (
                <>
                  <h2>{editingCourse ? 'Edit Course' : 'Create Course'}</h2>
                  <p>Enter the course information below.</p>

                  <form onSubmit={saveCourse}>
                    <label>
                      Course Name
                      <input
                        type="text"
                        required
                        maxLength="120"
                        value={courseForm.name}
                        onChange={(e) =>
                          setCourseForm({
                            ...courseForm,
                            name: e.target.value,
                          })
                        }
                      />
                    </label>

                    <label>
                      Category
                      <input
                        type="text"
                        maxLength="80"
                        value={courseForm.category}
                        onChange={(e) =>
                          setCourseForm({
                            ...courseForm,
                            category: e.target.value,
                          })
                        }
                      />
                    </label>

                    <label>
                      Duration (Months)
                      <input
                        type="number"
                        min="1"
                        required
                        value={courseForm.durationMonths}
                        onChange={(e) =>
                          setCourseForm({
                            ...courseForm,
                            durationMonths: e.target.value,
                          })
                        }
                      />
                    </label>

                    <label>
                      Fees (₹)
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        value={courseForm.fees}
                        onChange={(e) =>
                          setCourseForm({
                            ...courseForm,
                            fees: e.target.value,
                          })
                        }
                      />
                    </label>

                    <label>
                      Total Seats
                      <input
                        type="number"
                        min="1"
                        required
                        value={courseForm.totalSeats}
                        onChange={(e) =>
                          setCourseForm({
                            ...courseForm,
                            totalSeats: e.target.value,
                          })
                        }
                      />
                    </label>

                    <label>
                      Description
                      <textarea
                        rows="3"
                        maxLength="1000"
                        value={courseForm.description}
                        onChange={(e) =>
                          setCourseForm({
                            ...courseForm,
                            description: e.target.value,
                          })
                        }
                      />
                    </label>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={saving}
                    >
                      {saving
                        ? 'Please wait...'
                        : editingCourse
                          ? 'Update Course'
                          : 'Create Course'}
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <h2>{editingBatch ? 'Edit Batch' : 'Create Batch'}</h2>
                  <p>Enter the batch information below.</p>

                  <form onSubmit={saveBatch}>
                    <label>
                      Batch Name
                      <input
                        type="text"
                        required
                        maxLength="80"
                        placeholder="Example: Morning Batch A"
                        value={batchForm.name}
                        onChange={(e) =>
                          setBatchForm({
                            ...batchForm,
                            name: e.target.value,
                          })
                        }
                      />
                    </label>

                    <label>
                      Select Course
                      <select
                        required
                        value={batchForm.courseId}
                        onChange={(e) =>
                          setBatchForm({
                            ...batchForm,
                            courseId: e.target.value,
                          })
                        }
                      >
                        <option value="">Choose a course</option>
                        {courses.map((course) => (
                          <option value={course.id} key={course.id}>
                            {course.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label>
                      Assign Faculty
                      <select
                        value={batchForm.facultyId}
                        onChange={(e) =>
                          setBatchForm({
                            ...batchForm,
                            facultyId: e.target.value,
                          })
                        }
                      >
                        <option value="">Not Assigned</option>
                        {faculties.map((faculty) => (
                          <option value={faculty.id} key={faculty.id}>
                            {faculty.fullName} ({faculty.email})
                          </option>
                        ))}
                      </select>
                    </label>

                    <label>
                      Start Time
                      <input
                        type="time"
                        required
                        value={batchForm.startTime}
                        onChange={(e) =>
                          setBatchForm({
                            ...batchForm,
                            startTime: e.target.value,
                          })
                        }
                      />
                    </label>

                    <label>
                      End Time
                      <input
                        type="time"
                        required
                        value={batchForm.endTime}
                        onChange={(e) =>
                          setBatchForm({
                            ...batchForm,
                            endTime: e.target.value,
                          })
                        }
                      />
                    </label>

                    <label>
                      Batch Capacity
                      <input
                        type="number"
                        min="1"
                        required
                        placeholder="Enter maximum students"
                        value={batchForm.capacity}
                        onChange={(e) =>
                          setBatchForm({
                            ...batchForm,
                            capacity: e.target.value,
                          })
                        }
                      />
                    </label>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={saving}
                    >
                      {saving
                        ? 'Please wait...'
                        : editingBatch
                          ? 'Update Batch'
                          : 'Create Batch'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        )}

        {/* ==================== STUDENT EDIT MODAL ==================== */}

        {studentModal && (
          <div
            className="modal-backdrop"
            onClick={(event) => {
              if (
                event.target === event.currentTarget &&
                !saving
              ) {
                closeStudentModal();
              }
            }}
          >
            <div className="modal-card">
              <button
                type="button"
                className="modal-close"
                disabled={saving}
                onClick={closeStudentModal}
              >
                ×
              </button>

              <h2>Edit Student</h2>
              <p>Update the student's information below.</p>

              <form onSubmit={saveStudent}>
                <label>
                  Student Name
                  <input
                    type="text"
                    required
                    maxLength="100"
                    placeholder="Enter student name"
                    value={studentForm.fullName}
                    onChange={(e) =>
                      setStudentForm({
                        ...studentForm,
                        fullName: e.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Email Address
                  <input
                    type="email"
                    required
                    maxLength="160"
                    placeholder="Enter email address"
                    value={studentForm.email}
                    onChange={(e) =>
                      setStudentForm({
                        ...studentForm,
                        email: e.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Phone Number
                  <input
                    type="text"
                    maxLength="20"
                    placeholder="Enter phone number"
                    value={studentForm.phone}
                    onChange={(e) =>
                      setStudentForm({
                        ...studentForm,
                        phone: e.target.value,
                      })
                    }
                  />
                </label>

                <div style={{
                  display: 'flex',
                  gap: 10,
                  marginTop: 18,
                  flexWrap: 'wrap',
                }}>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={saving}
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>

                  <button
                    type="button"
                    className="view-all"
                    disabled={saving}
                    onClick={closeStudentModal}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </>
    );
  }

  return <PlaceholderPanel active={active} user={user} />;
}


// ======================================================
// PLACEHOLDER PAGES
// ======================================================



function TaskPanel({ user, notify }) {
  const isAdmin = user.role === 'Admin';
  const [tasks, setTasks] = useState([]);
  const [students, setStudents] = useState([]);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [workingId, setWorkingId] = useState(null);
  const [error, setError] = useState('');
  const [targetType, setTargetType] = useState('student');

  const [form, setForm] = useState({
    title: '',
    description: '',
    dueDate: '',
    studentId: '',
    batchId: '',
  });

  const load = async () => {
    setLoading(true);
    setError('');

    try {
      if (isAdmin) {
        const [taskData, studentData, batchData] = await Promise.all([
          api.tasks(),
          api.students(),
          api.batches(),
        ]);

        setTasks(safeArray(taskData));
        setStudents(safeArray(studentData));
        setBatches(safeArray(batchData));
      } else {
        const taskData = await api.myTasks();
        setTasks(safeArray(taskData));
      }
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [isAdmin]);

  const changeForm = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const createTask = async (event) => {
    event.preventDefault();
    setError('');

    if (!form.title.trim() || !form.dueDate) {
      setError('Please enter the task title and due date.');
      return;
    }

    if (targetType === 'student' && !form.studentId) {
      setError('Please select a student.');
      return;
    }

    if (targetType === 'batch' && !form.batchId) {
      setError('Please select a batch.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate,
      ...(targetType === 'student'
        ? { studentId: Number(form.studentId) }
        : { batchId: Number(form.batchId) }),
    };

    setSaving(true);

    try {
      await api.createTask(payload);

      setForm({
        title: '',
        description: '',
        dueDate: '',
        studentId: '',
        batchId: '',
      });

      notify?.('Task assigned successfully.');
      await load();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  const updateStatus = async (assignment, status) => {
    const id = assignment.assignmentId;

    if (!id) {
      setError('Task assignment ID is missing. Please refresh the page.');
      return;
    }

    setWorkingId(id);
    setError('');

    try {
      await api.updateTaskStatus(id, status);
      notify?.('Task status updated.');
      await load();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setWorkingId(null);
    }
  };

  const taskStatus = (status) => {
    const value = String(status || 'PENDING').toUpperCase();
    const css =
      value === 'COMPLETED'
        ? 'approved'
        : value === 'IN_PROGRESS'
          ? 'review'
          : 'pending';

    return <span className={`status ${css}`}>{value.replace('_', ' ')}</span>;
  };

  return (
    <div className="task-assignment-page">
      <PageHeading
        eyebrow={isAdmin ? 'TASK MANAGEMENT' : 'STUDENT PORTAL'}
        title={isAdmin ? 'Task Assignment' : 'My Tasks'}
        description={
          isAdmin
            ? 'Create, assign and manage student tasks.'
            : 'View your assigned work and update your task progress.'
        }
        action={
          <button
            className="btn btn-outline"
            type="button"
            onClick={load}
            disabled={loading}
          >
            Refresh ↻
          </button>
        }
      />

      {error && <ErrorMessage message={error} />}

      {isAdmin && (
        <section className="task-create-card">
          <div className="task-card-heading">
            <div className="task-heading-icon">＋</div>
            <div>
              <h2>Create New Task</h2>
              <p>Fill in the details below to assign work.</p>
            </div>
          </div>

          <form onSubmit={createTask} className="task-form">
            <div className="task-form-grid">
              <div className="task-field">
                <label htmlFor="task-title">Task Title</label>
                <input
                  id="task-title"
                  name="title"
                  value={form.title}
                  onChange={changeForm}
                  placeholder="e.g. Complete Java Assignment"
                  required
                />
              </div>

              <div className="task-field">
                <label htmlFor="task-due-date">Due Date</label>
                <input
                  id="task-due-date"
                  type="date"
                  name="dueDate"
                  value={form.dueDate}
                  onChange={changeForm}
                  min={new Date().toISOString().slice(0, 10)}
                  required
                />
              </div>

              <div className="task-field">
                <label htmlFor="task-target">Assign To</label>
                <select
                  id="task-target"
                  value={targetType}
                  onChange={(event) => setTargetType(event.target.value)}
                >
                  <option value="student">Individual Student</option>
                  <option value="batch">Entire Batch</option>
                </select>
              </div>

              <div className="task-field">
                {targetType === 'student' ? (
                  <>
                    <label htmlFor="task-student">Select Student</label>
                    <select
                      id="task-student"
                      name="studentId"
                      value={form.studentId}
                      onChange={changeForm}
                      required
                    >
                      <option value="">Choose a student</option>
                      {students.map((student) => (
                        <option key={student.id} value={student.id}>
                          {student.fullName || student.name || `Student ${student.id}`}
                        </option>
                      ))}
                    </select>
                  </>
                ) : (
                  <>
                    <label htmlFor="task-batch">Select Batch</label>
                    <select
                      id="task-batch"
                      name="batchId"
                      value={form.batchId}
                      onChange={changeForm}
                      required
                    >
                      <option value="">Choose a batch</option>
                      {batches.map((batch) => (
                        <option key={batch.id} value={batch.id}>
                          {batch.name || `Batch ${batch.id}`}
                        </option>
                      ))}
                    </select>
                  </>
                )}
              </div>

              <div className="task-field task-field-full">
                <label htmlFor="task-description">Description</label>
                <textarea
                  id="task-description"
                  name="description"
                  value={form.description}
                  onChange={changeForm}
                  rows={4}
                  placeholder="Write task instructions here..."
                />
              </div>
            </div>

            <div className="task-form-footer">
              <span>Check the details before assigning the task.</span>
              <button
                className="task-submit-button"
                type="submit"
                disabled={saving}
              >
                {saving ? 'Assigning...' : '＋ Assign Task'}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="task-list-section">
        <Panel
          title={isAdmin ? 'Assigned Tasks' : 'Assigned To Me'}
          subtitle={
            isAdmin
              ? 'Each row represents one student task assignment.'
              : 'Complete your work before the due date.'
          }
        >
          {loading ? (
            <LoadingState />
          ) : (
            <DataTable
              rows={tasks}
              emptyMessage={
                isAdmin
                  ? 'No tasks have been assigned yet.'
                  : 'You do not have any assigned tasks yet.'
              }
              columns={[
                {
                  label: 'TASK',
                  render: (item) => (
                    <>
                      <b>{item.title || '-'}</b>
                      {item.description && (
                        <div className="table-secondary">
                          {item.description}
                        </div>
                      )}
                    </>
                  ),
                },
                ...(isAdmin
                  ? [{
                      label: 'STUDENT',
                      render: (item) =>
                        item.studentName || `Student ${item.studentId || '-'}`,
                    }]
                  : []),
                ...(isAdmin
                  ? [{
                      label: 'BATCH',
                      render: (item) => item.batchName || '-',
                    }]
                  : []),
                {
                  label: 'DUE DATE',
                  render: (item) => formatDate(item.dueDate),
                },
                {
                  label: 'STATUS',
                  render: (item) => taskStatus(item.status),
                },
                ...(!isAdmin
                  ? [{
                      label: 'UPDATE STATUS',
                      render: (item) => (
                        <div className="task-status-actions">
                          <button
                            type="button"
                            className="btn btn-outline btn-small"
                            disabled={
                              workingId === item.assignmentId ||
                              item.status === 'IN_PROGRESS' ||
                              item.status === 'COMPLETED'
                            }
                            onClick={() => updateStatus(item, 'IN_PROGRESS')}
                          >
                            Start
                          </button>

                          <button
                            type="button"
                            className="btn btn-primary btn-small"
                            disabled={
                              workingId === item.assignmentId ||
                              item.status === 'COMPLETED'
                            }
                            onClick={() => updateStatus(item, 'COMPLETED')}
                          >
                            {workingId === item.assignmentId
                              ? 'Saving...'
                              : 'Complete'}
                          </button>
                        </div>
                      ),
                    }]
                  : []),
              ]}
            />
          )}
        </Panel>
      </section>
    </div>
  );
}


function PlaceholderPanel({ active, user }) {
  const [report, setReport] = useState(null);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState('');

  const loadReport = async () => {
    setReportLoading(true);
    setReportError('');

    try {
      const data = await api.reportSummary();
      setReport(data);
    } catch (error) {
      setReportError(getError(error));
    } finally {
      setReportLoading(false);
    }
  };

  useEffect(() => {
    if (active === 'Reports') {
      loadReport();
    }
  }, [active]);

  if (active === 'My Profile') {
    return (
      <>
        <PageHeading
          eyebrow="STUDENT PORTAL"
          title="My Profile"
          description="Your registered account information."
        />

        <Panel title="Personal Information">
          <div className="management-list">
            <div className="management-item">
              <span className="management-icon">♙</span>
              <div>
                <b>Full Name</b>
                <small>{user.fullName}</small>
              </div>
            </div>

            <div className="management-item">
              <span className="management-icon">✉</span>
              <div>
                <b>Email Address</b>
                <small>{user.email}</small>
              </div>
            </div>

            <div className="management-item">
              <span className="management-icon">♙</span>
              <div>
                <b>Account Role</b>
                <small>{user.role}</small>
              </div>
            </div>

            <div className="management-item">
              <span className="management-icon">#</span>
              <div>
                <b>User ID</b>
                <small>{user.userId}</small>
              </div>
            </div>
          </div>
        </Panel>
      </>
    );
  }

  if (active === 'Reports') {
    const admissionStatus = report?.admissionStatus || {};

    const statusItems = [
      {
        name: 'Pending',
        key: 'PENDING',
        color: '#F59E0B',
      },
      {
        name: 'Approved',
        key: 'APPROVED',
        color: '#16A34A',
      },
      {
        name: 'Rejected',
        key: 'REJECTED',
        color: '#DC2626',
      },
    ];

    const reportCards = [
      {
        title: 'Total Applications',
        value: report?.totalApplications ?? 0,
        icon: '▤',
        color: '#2563EB',
      },
      {
        title: 'Pending Admissions',
        value: admissionStatus.PENDING ?? 0,
        icon: '◷',
        color: '#F59E0B',
      },
      {
        title: 'Approved Admissions',
        value: admissionStatus.APPROVED ?? 0,
        icon: '✓',
        color: '#16A34A',
      },
      {
        title: 'Rejected Admissions',
        value: admissionStatus.REJECTED ?? 0,
        icon: '✕',
        color: '#DC2626',
      },
      {
        title: 'Total Payments',
        value: report?.totalPayments ?? 0,
        icon: '▥',
        color: '#0D9488',
      },
      {
        title: 'Fees Collected',
        value: formatCurrency(report?.feesCollected),
        icon: '₹',
        color: '#172554',
      },
    ];

    const totalApplications = Number(report?.totalApplications) || 0;

    return (
      <div className="reports-page">
        <PageHeading
          eyebrow="ADMINISTRATION"
          title="Reports & Analytics"
          description="Track admissions, payments and your coaching institute's performance."
        />

        <Panel title="Reports and Analytics">
          {/* Report Header */}
          <div className="reports-header">
            <div>
              <h3>Management Overview</h3>
              <p>
                Live information from your Learnify database.
              </p>
            </div>

            <button
              type="button"
              onClick={loadReport}
              disabled={reportLoading}
              className="primary-btn"
            >
              {reportLoading ? 'Refreshing...' : '↻ Refresh Reports'}
            </button>
          </div>

          {/* Loading */}
          {reportLoading && !report && (
            <div className="report-empty-state">
              <div className="placeholder-illustration">◷</div>
              <h3>Loading Reports...</h3>
              <p>Please wait while we fetch your report information.</p>
            </div>
          )}

          {/* Error */}
          {reportError && (
            <div
              style={{
                padding: '16px',
                marginBottom: '20px',
                borderRadius: '12px',
                background: '#FEF2F2',
                border: '1px solid #FECACA',
                color: '#B91C1C',
              }}
            >
              <b>Unable to load reports</b>
              <p style={{ marginBottom: 0 }}>{reportError}</p>

              <button
                type="button"
                onClick={loadReport}
                className="primary-btn"
                style={{ marginTop: '12px' }}
              >
                Try Again
              </button>
            </div>
          )}

          {/* Report Data */}
          {report && !reportLoading && (
            <>
              {/* Statistics Cards */}
              <div className="report-stats">
                {reportCards.map((card) => (
                  <div
                    className="report-stat-card"
                    key={card.title}
                  >
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '12px',
                        background: `${card.color}15`,
                        color: card.color,
                        fontSize: '23px',
                        fontWeight: '700',
                        marginBottom: '16px',
                      }}
                    >
                      {card.icon}
                    </div>

                    <p>{card.title}</p>

                    <h2>{card.value}</h2>
                  </div>
                ))}
              </div>

              {/* Admission Status */}
              <div className="report-chart-grid">
                <div className="report-panel">
                  <div className="report-header">
                    <div>
                      <h3>Admission Status Overview</h3>
                      <p>
                        Application status distribution.
                      </p>
                    </div>
                  </div>

                  <div style={{ marginTop: '24px' }}>
                    {statusItems.map((item) => {
                      const count =
                        Number(admissionStatus[item.key]) || 0;

                      const percentage =
                        totalApplications > 0
                          ? Math.min(
                              (count / totalApplications) * 100,
                              100
                            )
                          : 0;

                      return (
                        <div
                          key={item.key}
                          style={{ marginBottom: '24px' }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              marginBottom: '10px',
                              gap: '10px',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                              }}
                            >
                              <span
                                style={{
                                  width: '11px',
                                  height: '11px',
                                  borderRadius: '50%',
                                  background: item.color,
                                }}
                              />

                              <b>{item.name}</b>
                            </div>

                            <b>{count}</b>
                          </div>

                          <div
                            style={{
                              height: '10px',
                              width: '100%',
                              background: '#E2E8F0',
                              borderRadius: '20px',
                              overflow: 'hidden',
                            }}
                          >
                            <div
                              style={{
                                height: '100%',
                                width: `${percentage}%`,
                                background: item.color,
                                borderRadius: '20px',
                                transition: 'width 0.5s ease',
                              }}
                            />
                          </div>

                          <small
                            style={{
                              display: 'block',
                              marginTop: '6px',
                              color: '#64748B',
                            }}
                          >
                            {percentage.toFixed(1)}% of total applications
                          </small>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Summary */}
                <div className="report-panel">
                  <div className="report-header">
                    <div>
                      <h3>Performance Summary</h3>
                      <p>
                        Your institute at a glance.
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gap: '18px',
                      marginTop: '24px',
                    }}
                  >
                    <div
                      style={{
                        padding: '18px',
                        borderRadius: '12px',
                        background: '#EFF6FF',
                        borderLeft: '4px solid #2563EB',
                      }}
                    >
                      <small style={{ color: '#475569' }}>
                        Total Applications
                      </small>

                      <h2
                        style={{
                          margin: '6px 0 0',
                          color: '#172554',
                        }}
                      >
                        {report.totalApplications ?? 0}
                      </h2>
                    </div>

                    <div
                      style={{
                        padding: '18px',
                        borderRadius: '12px',
                        background: '#F0FDF4',
                        borderLeft: '4px solid #16A34A',
                      }}
                    >
                      <small style={{ color: '#475569' }}>
                        Successful Admissions
                      </small>

                      <h2
                        style={{
                          margin: '6px 0 0',
                          color: '#15803D',
                        }}
                      >
                        {admissionStatus.APPROVED ?? 0}
                      </h2>
                    </div>

                    <div
                      style={{
                        padding: '18px',
                        borderRadius: '12px',
                        background: '#FEF2F2',
                        borderLeft: '4px solid #DC2626',
                      }}
                    >
                      <small style={{ color: '#475569' }}>
                        Rejected Applications
                      </small>

                      <h2
                        style={{
                          margin: '6px 0 0',
                          color: '#B91C1C',
                        }}
                      >
                        {admissionStatus.REJECTED ?? 0}
                      </h2>
                    </div>
                  </div>
                </div>
              </div>

              {/* Report Information */}
              <div
                style={{
                  marginTop: '22px',
                  padding: '16px',
                  borderRadius: '12px',
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  color: '#475569',
                  fontSize: '13px',
                }}
              >
                <b style={{ color: '#172554' }}>
                  Learnify Report Information
                </b>

                <p style={{ margin: '6px 0 0' }}>
                  All report information is fetched from your actual
                  Learnify database.
                </p>
              </div>
            </>
          )}

          {/* No Data */}
          {!report && !reportLoading && !reportError && (
            <div className="report-empty-state">
              <div className="placeholder-illustration">▤</div>
              <h3>No Report Information</h3>
              <p>
                Report information is not available right now.
              </p>
            </div>
          )}
        </Panel>
      </div>
    );
  }


if (active === 'Help & Support') {
  return (
    <div className="help-support-page">

      <PageHeading
        eyebrow="LEARNIFY SUPPORT"
        title="Help & Support"
        description="We're here to help you manage your coaching portal."
      />

      <div className="help-support-banner">
        <div>
          <span className="help-banner-icon">✦</span>
          <h2>How can we help you?</h2>
          <p>
            Find answers and guidance for using the Learnify
            Coaching Management System.
          </p>
        </div>
      </div>

      <div className="help-support-grid">

        <div className="help-info-card">
          <span>♙</span>
          <h3>Account & Login</h3>
          <p>Get help with login, account access and profile information.</p>
        </div>

        <div className="help-info-card">
          <span>▤</span>
          <h3>Admissions</h3>
          <p>Learn how to submit applications and check admission status.</p>
        </div>

        <div className="help-info-card">
          <span>▦</span>
          <h3>Courses & Batches</h3>
          <p>Find course details, batch timings and faculty information.</p>
        </div>

        <div className="help-info-card">
          <span>₹</span>
          <h3>Fees & Payments</h3>
          <p>Get information about payments and fee history.</p>
        </div>

        <div className="help-info-card">
          <span>✓</span>
          <h3>Attendance</h3>
          <p>Learn how to view attendance records and history.</p>
        </div>

        <div className="help-info-card">
          <span>✉</span>
          <h3>Administrator Support</h3>
          <p>Contact your administrator if you experience a problem.</p>
        </div>

      </div>

      <div className="help-contact-card">
        <h3>Still need help?</h3>
        <p>
          Contact your Learnify administrator for assistance
          with portal-related questions.
        </p>
        <span>Learn. Grow. Succeed.</span>
      </div>

    </div>
  );
}


  return (
    <>
      <PageHeading
        eyebrow="LEARNIFY"
        title={active}
        description="Learnify coaching management portal."
      />

      <Panel title={active}>
        <div className="placeholder-content">
          <div className="placeholder-illustration">✦</div>
          <h2>Welcome to Learnify</h2>
          <p>Learn. Grow. Succeed.</p>
        </div>
      </Panel>
    </>
  );
}


// ======================================================
// DASHBOARD OVERVIEW
// ======================================================


function AdminOverview({ user, notify, onNavigate }) {
  const [admissions, setAdmissions] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');

    try {
      const [
        admissionData,
        studentData,
        courseData,
        dashboardData,
      ] = await Promise.all([
        api.admissions(),
        api.students(),
        api.courses(),
        api.dashboardStats(),
      ]);

      setAdmissions(safeArray(admissionData));
      setStudents(safeArray(studentData));
      setCourses(safeArray(courseData));
      setStats(dashboardData || {});
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const pending = admissions.filter(
    (item) =>
      getStatus(item.status) === 'pending' ||
      getStatus(item.status) === 'review'
  ).length;

  const approved = admissions.filter(
    (item) => getStatus(item.status) === 'approved'
  ).length;

  const feesCollected = Number(stats.feesCollected || 0);

  const formattedFees = feesCollected.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
  });

  return (
    <>
      <PageHeading
        eyebrow="ADMIN DASHBOARD"
        title="Welcome to Learnify"
        description={`Hello ${user.fullName}, here is your coaching management overview.`}
        action={
          <button className="btn btn-outline" onClick={load}>
            Refresh ↻
          </button>
        }
      />

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <LoadingState />
      ) : (
        <>
          <div className="stat-grid">
            <StatCard
              icon="♙"
              title="Total Students"
              value={students.length}
              color="purple"
            />

            <StatCard
              icon="▤"
              title="Active Courses"
              value={courses.length}
              color="blue"
            />

            <StatCard
              icon="▣"
              title="Total Batches"
              value={stats.totalBatches ?? 0}
              color="green"
            />

            <StatCard
              icon="₹"
              title="Total Fees Collected"
              value={`₹${formattedFees}`}
              color="purple"
            />

            <StatCard
              icon="◷"
              title="Pending Admissions"
              value={pending}
              color="orange"
            />

            <StatCard
              icon="✓"
              title="Approved Admissions"
              value={approved}
              color="green"
            />
          </div>

          <div className="dash-grid">
            <Panel
              title="Admission Overview"
              subtitle="Current application status distribution."
            >
              <div className="placeholder-cards">
                <div>
                  <b>{admissions.length}</b>
                  <span>Total Applications</span>
                </div>
                <div>
                  <b>{approved}</b>
                  <span>Approved</span>
                </div>
                <div>
                  <b>{pending}</b>
                  <span>Pending / Review</span>
                </div>
              </div>
            </Panel>

            <Panel title="Quick Actions">
              <div className="quick-actions">
                <button onClick={() => onNavigate('Admissions')}>
                  <span className="quick-icon purple">▣</span>
                  <span>
                    <b>Review Admissions</b>
                    <small>Approve or reject applications</small>
                  </span>
                  <i>→</i>
                </button>

                <button onClick={() => onNavigate('Courses')}>
                  <span className="quick-icon blue">▤</span>
                  <span>
                    <b>Manage Courses</b>
                    <small>Create and view courses</small>
                  </span>
                  <i>→</i>
                </button>

                <button onClick={() => onNavigate('Students')}>
                  <span className="quick-icon green">♙</span>
                  <span>
                    <b>View Students</b>
                    <small>See registered students</small>
                  </span>
                  <i>→</i>
                </button>
              </div>
            </Panel>
          </div>

          <Panel
            title="Recent Admissions"
            subtitle="Latest applications received."
            className="students-panel"
            action={
              <button
                className="view-all"
                onClick={() => onNavigate('Admissions')}
              >
                View All →
              </button>
            }
          >
            <DataTable
              rows={[...admissions].slice(-5).reverse()}
              emptyMessage="No applications received yet."
              columns={[
                { label: 'STUDENT', key: 'studentName' },
                { label: 'COURSE', key: 'courseName' },
                { label: 'BATCH', key: 'batchName' },
                {
                  label: 'STATUS',
                  render: (item) => (
                    <StatusBadge status={item.status} />
                  ),
                },
                {
                  label: 'DATE',
                  render: (item) => formatDate(item.appliedAt),
                },
              ]}
            />
          </Panel>
        </>
      )}
    </>
  );
}


function FacultyOverview({ user, onNavigate }) {
  const [admissions, setAdmissions] = useState([]);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.admissions(), api.batches()])
      .then(([admissionData, batchData]) => {
        setAdmissions(safeArray(admissionData));
        setBatches(
          safeArray(batchData).filter(
            (item) => String(item.facultyId) === String(user.userId)
          )
        );
      })
      .catch((err) => setError(errorText(err)))
      .finally(() => setLoading(false));
  }, [user.userId]);

  const approved = admissions.filter(
    (item) => getStatus(item.status) === 'approved'
  );

  return (
    <>
      <PageHeading
        eyebrow="FACULTY DASHBOARD"
        title={`Welcome, ${user.fullName}`}
        description="Manage your assigned batches and student attendance."
      />

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <LoadingState />
      ) : (
        <>
          <div className="stat-grid">
            <StatCard icon="▦" title="My Batches" value={batches.length} color="purple" />
            <StatCard icon="♙" title="Approved Students" value={approved.length} color="blue" />
            <StatCard icon="✓" title="Attendance" value="Manage" color="green" />
            <StatCard icon="✦" title="Account" value="Active" color="orange" />
          </div>

          <div className="dash-grid">
            <Panel title="My Assigned Batches">
              <DataTable
                rows={batches}
                emptyMessage="No batches assigned to you."
                columns={[
                  { label: 'BATCH', key: 'name' },
                  { label: 'COURSE', key: 'courseName' },
                  { label: 'START', key: 'startTime' },
                  { label: 'END', key: 'endTime' },
                ]}
              />
            </Panel>

            <Panel title="Quick Actions">
              <div className="quick-actions">
                <button onClick={() => onNavigate('Attendance')}>
                  <span className="quick-icon green">✓</span>
                  <span>
                    <b>Mark Attendance</b>
                    <small>Record student attendance</small>
                  </span>
                  <i>→</i>
                </button>

                <button onClick={() => onNavigate('Student List')}>
                  <span className="quick-icon blue">♙</span>
                  <span>
                    <b>Student List</b>
                    <small>View registered students</small>
                  </span>
                  <i>→</i>
                </button>
              </div>
            </Panel>
          </div>
        </>
      )}
    </>
  );
}

function StudentOverview({ user, onNavigate }) {
  const [applications, setApplications] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      api.admissions(),
      api.attendance(user.userId),
      api.fees(user.userId),
    ])
      .then(([applicationData, attendanceData, feeData]) => {
        setApplications(safeArray(applicationData));
        setAttendance(safeArray(attendanceData));
        setFees(safeArray(feeData));
      })
      .catch((err) => setError(errorText(err)))
      .finally(() => setLoading(false));
  }, [user.userId]);

  return (
    <>
      <PageHeading
        eyebrow="STUDENT DASHBOARD"
        title={`Welcome, ${user.fullName}`}
        description="Track your courses, attendance and payments."
        action={
          <button
            className="btn btn-primary"
            onClick={() => onNavigate('My Courses')}
          >
            Explore Courses →
          </button>
        }
      />

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <LoadingState />
      ) : (
        <>
          <div className="stat-grid">
            <StatCard icon="▤" title="My Applications" value={applications.length} color="purple" />
            <StatCard icon="✓" title="Attendance Records" value={attendance.length} color="blue" />
            <StatCard icon="₹" title="Payment Records" value={fees.length} color="green" />
            <StatCard icon="✦" title="Account" value="Active" color="orange" />
          </div>

          <div className="dash-grid">
            <Panel title="My Applications">
              <DataTable
                rows={applications}
                emptyMessage="You have not applied for any course yet."
                columns={[
                  { label: 'COURSE', key: 'courseName' },
                  { label: 'BATCH', key: 'batchName' },
                  {
                    label: 'STATUS',
                    render: (item) => <StatusBadge status={item.status} />,
                  },
                ]}
              />
            </Panel>

            <Panel title="Quick Actions">
              <div className="quick-actions">
                <button onClick={() => onNavigate('My Courses')}>
                  <span className="quick-icon purple">▤</span>
                  <span>
                    <b>Explore Courses</b>
                    <small>Apply for a new course</small>
                  </span>
                  <i>→</i>
                </button>

                <button onClick={() => onNavigate('My Tasks')}>
                  <span className="quick-icon purple">▣</span>
                  <span>
                    <b>My Tasks</b>
                    <small>View and complete assigned work</small>
                  </span>
                  <i>→</i>
                </button>

                <button onClick={() => onNavigate('My Attendance')}>
                  <span className="quick-icon blue">✓</span>
                  <span>
                    <b>My Attendance</b>
                    <small>Check attendance history</small>
                  </span>
                  <i>→</i>
                </button>

                <button onClick={() => onNavigate('Fee History')}>
                  <span className="quick-icon green">₹</span>
                  <span>
                    <b>Fee History</b>
                    <small>View payment records</small>
                  </span>
                  <i>→</i>
                </button>
              </div>
            </Panel>
          </div>
        </>
      )}
    </>
  );
}

// ======================================================
// MAIN APP
// ======================================================

export default function App() {
  // Show the Home page first when the application is opened.
  // Users can choose Get Started or Login from the Home page.
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState('landing');

  const [authMode, setAuthMode] = useState('login');
  const [active, setActive] = useState('Overview');

  const [toast, setToast] = useState('');

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 3500);
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setActive(
      user.role === 'Admin'
        ? 'Overview'
        : user.role === 'Faculty'
          ? 'Overview'
          : 'My Overview'
    );
    setPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('learnifyToken');
    localStorage.removeItem('learnifyUser');

    setCurrentUser(null);
    setPage('landing');
    setActive('Overview');
    setToast('');
  };

  const openLogin = () => {
    setAuthMode('login');
    setPage('auth');
  };

  const openRegister = () => {
    setAuthMode('register');
    setPage('auth');
  };

  const navigate = (name) => {
    setActive(name);
  };

  if (page === 'landing') {
    return (
      <LandingPage
        onLogin={openLogin}
        onRegister={openRegister}
      />
    );
  }

  if (page === 'auth') {
    return (
      <AuthPage
        initialMode={authMode}
        onBack={() => setPage('landing')}
        onSuccess={handleLoginSuccess}
      />
    );
  }

  if (!currentUser || !localStorage.getItem('learnifyToken')) {
    return (
      <LandingPage
        onLogin={openLogin}
        onRegister={openRegister}
      />
    );
  }

  const role = currentUser.role;

  let content;

  if (active === 'Overview' && role === 'Admin') {
    content = (
      <AdminOverview
        user={currentUser}
        notify={notify}
        onNavigate={navigate}
      />
    );
  } else if (active === 'Overview' && role === 'Faculty') {
    content = (
      <FacultyOverview
        user={currentUser}
        onNavigate={navigate}
      />
    );
  } else if (active === 'My Overview' && role === 'Student') {
    content = (
      <StudentOverview
        user={currentUser}
        onNavigate={navigate}
      />
    );
  } else if (active === 'Tasks' && role === 'Admin') {
    content = <TaskPanel user={currentUser} notify={notify} />;
  } else if (active === 'My Tasks' && role === 'Student') {
    content = <TaskPanel user={currentUser} notify={notify} />;
  } else if (active === 'Admissions' && role === 'Admin') {
    content = <AdmissionsPanel notify={notify} />;
  } else if (active === 'Students' && role === 'Admin') {
    content = <StudentManagementPanel />;

    } else if (active === 'Faculty' && role === 'Admin') {
  content = <FacultyManagementPanel notify={notify} />;

  } else if (
    ['Courses', 'Batches', 'My Batches', 'Student List'].includes(active)
  ) {
    content = (
      <GenericPanel
        active={active}
        user={currentUser}
        notify={notify}
      />
    );
  } else if (
    ['My Courses'].includes(active) && role === 'Student'
  ) {
    content = <CourseApplyPanel notify={notify} />;
  } else if (
    ['Attendance', 'My Attendance'].includes(active)
  ) {
    content = (
      <AttendancePanel
        user={currentUser}
        notify={notify}
      />
    );
  } else if (
    ['Fees & Payments', 'Fee History'].includes(active)
  ) {
    content = (
      <FeePanel
        user={currentUser}
        notify={notify}
      />
    );
  } else if (active === 'My Profile' && role === 'Student') {
    content = <PlaceholderPanel active={active} user={currentUser} />;
  } else if (active === 'Reports' && role === 'Admin') {
    content = <PlaceholderPanel active={active} user={currentUser} />;
  } else {
    content = <PlaceholderPanel active={active} user={currentUser} />;
  }

  return (
    <>
      <DashboardLayout
        user={currentUser}
        active={active}
        onNavigate={navigate}
        onLogout={handleLogout}
      >
        {content}
      </DashboardLayout>

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
