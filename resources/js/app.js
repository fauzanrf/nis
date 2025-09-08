import React, { useState, useEffect, createContext, useContext } from 'react';
import { Calendar, Clock, MapPin, User, LogOut, CheckCircle, XCircle, Plus, Eye, FileText, DollarSign, Users, AlertCircle } from 'lucide-react';

// CSS Styles - Internal CSS (tanpa Tailwind)
const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    background-color: #f8fafc;
    color: #1e293b;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  .card {
    background: white;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    border: 1px solid #e2e8f0;
    padding: 1.5rem;
    margin-bottom: 1rem;
  }

  .btn {
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    border: none;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    font-size: 0.875rem;
  }

  .btn-primary {
    background-color: #3b82f6;
    color: white;
  }

  .btn-primary:hover {
    background-color: #2563eb;
  }

  .btn-success {
    background-color: #10b981;
    color: white;
  }

  .btn-success:hover {
    background-color: #059669;
  }

  .btn-danger {
    background-color: #ef4444;
    color: white;
  }

  .btn-danger:hover {
    background-color: #dc2626;
  }

  .btn-secondary {
    background-color: #6b7280;
    color: white;
  }

  .btn-outline {
    background-color: transparent;
    border: 1px solid #d1d5db;
    color: #374151;
  }

  .form-group {
    margin-bottom: 1rem;
  }

  .form-label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #374151;
  }

  .form-input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-size: 1rem;
  }

  .form-input:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  .header {
    background: white;
    border-bottom: 1px solid #e2e8f0;
    padding: 1rem 0;
    margin-bottom: 2rem;
  }

  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .logo-icon {
    width: 32px;
    height: 32px;
    background-color: #3b82f6;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .user-info {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .tabs {
    border-bottom: 1px solid #e2e8f0;
    margin-bottom: 2rem;
  }

  .tab-nav {
    display: flex;
    gap: 2rem;
  }

  .tab-btn {
    padding: 1rem 0;
    border: none;
    background: none;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    color: #6b7280;
    font-weight: 500;
  }

  .tab-btn.active {
    color: #3b82f6;
    border-bottom-color: #3b82f6;
  }

  .grid {
    display: grid;
    gap: 1.5rem;
  }

  .grid-2 {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }

  .grid-3 {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  }

  .status-badge {
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 500;
  }

  .status-success {
    background-color: #dcfce7;
    color: #166534;
  }

  .status-warning {
    background-color: #fef3c7;
    color: #92400e;
  }

  .status-danger {
    background-color: #fee2e2;
    color: #991b1b;
  }

  .login-container {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    background: linear-gradient(135deg, #dbeafe 0%, #c7d2fe 100%);
  }

  .login-form {
    background: white;
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    width: 100%;
    max-width: 400px;
  }

  .modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    z-index: 1000;
  }

  .modal-content {
    background: white;
    border-radius: 12px;
    padding: 2rem;
    width: 100%;
    max-width: 500px;
    max-height: 90vh;
    overflow-y: auto;
  }

  .alert {
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
  }

  .alert-error {
    background-color: #fee2e2;
    color: #991b1b;
    border: 1px solid #fecaca;
  }

  .request-card {
    background: #f9fafb;
    padding: 1.5rem;
    border-radius: 8px;
    border: 1px solid #e5e7eb;
    margin-bottom: 1rem;
  }

  .request-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1rem;
  }

  .request-actions {
    display: flex;
    gap: 0.5rem;
  }

  .stat-card {
    text-align: center;
  }

  .stat-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
  }

  .stat-number {
    font-size: 2rem;
    font-weight: bold;
    color: #1f2937;
  }

  .stat-label {
    color: #6b7280;
    font-size: 0.875rem;
  }

  @media (max-width: 768px) {
    .container {
      padding: 0 0.5rem;
    }
    
    .header-content {
      flex-direction: column;
      gap: 1rem;
    }
    
    .tab-nav {
      flex-wrap: wrap;
      gap: 1rem;
    }
    
    .request-header {
      flex-direction: column;
      gap: 1rem;
    }
    
    .request-actions {
      align-self: stretch;
    }
  }
`;

// Inject CSS
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = styles;
  document.head.appendChild(styleElement);
}

// Auth Context
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// API Service
const API_BASE_URL = 'http://localhost:8000/api';

const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

// Login Component
const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Mock login for testing
      if (formData.email === 'admin@example.com' && formData.password === 'password') {
        login({ name: 'Admin User', email: 'admin@example.com', role: 'admin' }, 'mock-token');
      } else if (formData.email === 'employee@example.com' && formData.password === 'password') {
        login({ name: 'John Employee', email: 'employee@example.com', role: 'employee' }, 'mock-token');
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="stat-icon" style={{ backgroundColor: '#dbeafe', color: '#3b82f6', margin: '0 auto 1rem' }}>
            <User size={24} />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>HR Management System</h1>
          <p style={{ color: '#6b7280' }}>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              value={formData.password}
              onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: '#6b7280' }}>
          <strong>Demo credentials:</strong><br />
          Admin: admin@example.com / password<br />
          Employee: employee@example.com / password
        </div>
      </div>
    </div>
  );
};

// Header Component
const Header = () => {
  const { user, logout } = useAuth();

  return (
    <div className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">
              <User size={20} color="white" />
            </div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: '600' }}>HR System</h1>
          </div>
          
          <div className="user-info">
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontWeight: '500' }}>{user.name}</p>
              <p style={{ fontSize: '0.75rem', color: '#6b7280', textTransform: 'capitalize' }}>{user.role}</p>
            </div>
            <button
              onClick={logout}
              className="btn btn-outline"
              style={{ padding: '0.5rem' }}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Admin Dashboard
const AdminDashboard = () => {
  const [pendingOvertimes, setPendingOvertimes] = useState([
    {
      id: 1,
      employee: { user: { name: 'John Doe' } },
      date: '2024-01-15',
      start_time: '18:00',
      end_time: '20:00',
      description: 'Project deadline work',
      total_amount: 75.00,
      status: 'pending'
    },
    {
      id: 2,
      employee: { user: { name: 'Jane Smith' } },
      date: '2024-01-16',
      start_time: '19:00',
      end_time: '21:30',
      description: 'Client presentation preparation',
      total_amount: 93.75,
      status: 'pending'
    }
  ]);

  const [pendingLeaves, setPendingLeaves] = useState([
    {
      id: 1,
      employee: { user: { name: 'Mike Johnson' } },
      start_date: '2024-01-20',
      end_date: '2024-01-22',
      type: 'sick',
      reason: 'Medical appointment and recovery',
      total_days: 3,
      status: 'pending'
    }
  ]);

  const handleOvertimeApproval = (id, status) => {
    setPendingOvertimes(prev => 
      prev.filter(overtime => overtime.id !== id)
    );
  };

  const handleLeaveApproval = (id, status) => {
    setPendingLeaves(prev => 
      prev.filter(leave => leave.id !== id)
    );
  };

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Admin Dashboard</h1>
        <p style={{ color: '#6b7280' }}>Manage employee requests and approvals</p>
      </div>

      {/* Stats */}
      <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fed7aa', color: '#ea580c' }}>
            <Clock size={24} />
          </div>
          <div className="stat-number">{pendingOvertimes.length}</div>
          <div className="stat-label">Pending Overtime</div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#dcfce7', color: '#16a34a' }}>
            <Calendar size={24} />
          </div>
          <div className="stat-number">{pendingLeaves.length}</div>
          <div className="stat-label">Pending Leaves</div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#dbeafe', color: '#2563eb' }}>
            <Users size={24} />
          </div>
          <div className="stat-number">{pendingOvertimes.length + pendingLeaves.length}</div>
          <div className="stat-label">Total Requests</div>
        </div>
      </div>

      {/* Requests */}
      <div className="card">
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Pending Requests</h2>
        
        {/* Overtime Requests */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Overtime Requests</h3>
          {pendingOvertimes.length === 0 ? (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>No pending overtime requests</p>
          ) : (
            pendingOvertimes.map((overtime) => (
              <div key={overtime.id} className="request-card">
                <div className="request-header">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                      <h4 style={{ fontWeight: '600' }}>{overtime.employee.user.name}</h4>
                      <span className="status-badge status-warning">Overtime</span>
                    </div>
                    <div className="grid grid-2" style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                      <p><strong>Date:</strong> {overtime.date}</p>
                      <p><strong>Time:</strong> {overtime.start_time} - {overtime.end_time}</p>
                      <p><strong>Amount:</strong> ${overtime.total_amount}</p>
                    </div>
                    <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
                      <strong>Description:</strong> {overtime.description}
                    </p>
                  </div>
                  <div className="request-actions">
                    <button
                      onClick={() => handleOvertimeApproval(overtime.id, 'approved')}
                      className="btn btn-success"
                    >
                      <CheckCircle size={16} />
                      Approve
                    </button>
                    <button
                      onClick={() => handleOvertimeApproval(overtime.id, 'rejected')}
                      className="btn btn-danger"
                    >
                      <XCircle size={16} />
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Leave Requests */}
        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Leave Requests</h3>
          {pendingLeaves.length === 0 ? (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>No pending leave requests</p>
          ) : (
            pendingLeaves.map((leave) => (
              <div key={leave.id} className="request-card">
                <div className="request-header">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                      <h4 style={{ fontWeight: '600' }}>{leave.employee.user.name}</h4>
                      <span className={`status-badge ${
                        leave.type === 'sick' ? 'status-danger' : 'status-success'
                      }`}>
                        {leave.type.charAt(0).toUpperCase() + leave.type.slice(1)} Leave
                      </span>
                    </div>
                    <div className="grid grid-2" style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                      <p><strong>From:</strong> {leave.start_date}</p>
                      <p><strong>To:</strong> {leave.end_date}</p>
                      <p><strong>Duration:</strong> {leave.total_days} day(s)</p>
                    </div>
                    <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
                      <strong>Reason:</strong> {leave.reason}
                    </p>
                  </div>
                  <div className="request-actions">
                    <button
                      onClick={() => handleLeaveApproval(leave.id, 'approved')}
                      className="btn btn-success"
                    >
                      <CheckCircle size={16} />
                      Approve
                    </button>
                    <button
                      onClick={() => handleLeaveApproval(leave.id, 'rejected')}
                      className="btn btn-danger"
                    >
                      <XCircle size={16} />
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// Employee Dashboard
const EmployeeDashboard = () => {
  const [activeTab, setActiveTab] = useState('attendance');
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [showOvertimeForm, setShowOvertimeForm] = useState(false);
  const [showLeaveForm, setShowLeaveForm] = useState(false);

  const [attendances] = useState([
    {
      id: 1,
      date: '2024-01-15',
      check_in: '08:30:00',
      check_out: '17:30:00',
      status: 'present',
      location_address: 'Office Building'
    },
    {
      id: 2,
      date: '2024-01-16',
      check_in: '09:15:00',
      check_out: '17:45:00',
      status: 'late',
      location_address: 'Office Building'
    }
  ]);

  const [overtimes] = useState([
    {
      id: 1,
      date: '2024-01-15',
      start_time: '18:00',
      end_time: '20:00',
      total_amount: 75.00,
      status: 'approved',
      description: 'Project deadline work'
    }
  ]);

  const [leaves] = useState([
    {
      id: 1,
      start_date: '2024-01-10',
      end_date: '2024-01-12',
      type: 'annual',
      reason: 'Family vacation',
      status: 'approved',
      total_days: 3
    }
  ]);

  const handleCheckIn = () => {
    const newAttendance = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      check_in: new Date().toLocaleTimeString('en-US', { hour12: false }),
      check_out: null,
      status: new Date().getHours() > 9 ? 'late' : 'present',
      location_address: 'Current Location'
    };
    setTodayAttendance(newAttendance);
  };

  const handleCheckOut = () => {
    if (todayAttendance && !todayAttendance.check_out) {
      setTodayAttendance(prev => ({
        ...prev,
        check_out: new Date().toLocaleTimeString('en-US', { hour12: false })
      }));
    }
  };

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Employee Dashboard</h1>
        <p style={{ color: '#6b7280' }}>Manage your attendance, overtime, and leave requests</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Today's Attendance</h3>
          {todayAttendance ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#6b7280' }}>Check-in:</span>
                <span style={{ fontWeight: '500' }}>{todayAttendance.check_in}</span>
              </div>
              {todayAttendance.check_out ? (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#6b7280' }}>Check-out:</span>
                  <span style={{ fontWeight: '500' }}>{todayAttendance.check_out}</span>
                </div>
              ) : (
                <button
                  onClick={handleCheckOut}
                  className="btn btn-danger"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Check Out
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={handleCheckIn}
              className="btn btn-success"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Check In
            </button>
          )}
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              onClick={() => setShowOvertimeForm(true)}
              className="btn btn-secondary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Plus size={16} />
              Request Overtime
            </button>
            <button
              onClick={() => setShowLeaveForm(true)}
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Calendar size={16} />
              Request Leave
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="card">
        <div className="tabs">
          <div className="tab-nav">
            <button
              className={`tab-btn ${activeTab === 'attendance' ? 'active' : ''}`}
              onClick={() => setActiveTab('attendance')}
            >
              <Clock size={16} />
              Attendance
            </button>
            <button
              className={`tab-btn ${activeTab === 'overtime' ? 'active' : ''}`}
              onClick={() => setActiveTab('overtime')}
            >
              <Plus size={16} />
              Overtime
            </button>
            <button
              className={`tab-btn ${activeTab === 'leave' ? 'active' : ''}`}
              onClick={() => setActiveTab('leave')}
            >
              <Calendar size={16} />
              Leave
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'attendance' && (
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Attendance History</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {attendances.map((attendance) => (
                <div key={attendance.id} className="request-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: attendance.status === 'present' ? '#10b981' : 
                                         attendance.status === 'late' ? '#f59e0b' : '#ef4444'
                        }}
                      />
                      <div>
                        <p style={{ fontWeight: '500' }}>{attendance.date}</p>
                        <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>{attendance.location_address}</p>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '0.875rem', fontWeight: '500' }}>
                        {attendance.check_in} - {attendance.check_out || 'Not checked out'}
                      </p>
                      <span className={`status-badge ${
                        attendance.status === 'present' ? 'status-success' :
                        attendance.status === 'late' ? 'status-warning' : 'status-danger'
                      }`}>
                        {attendance.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'overtime' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Overtime Requests</h3>
              <button
                onClick={() => setShowOvertimeForm(true)}
                className="btn btn-primary"
              >
                <Plus size={16} />
                New Request
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {overtimes.map((overtime) => (
                <div key={overtime.id} className="request-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <p style={{ fontWeight: '500' }}>{overtime.date}</p>
                      <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        {overtime.start_time} - {overtime.end_time}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                        {overtime.description}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontWeight: '500' }}>${overtime.total_amount}</p>
                      <span className={`status-badge ${
                        overtime.status === 'approved' ? 'status-success' :
                        overtime.status === 'rejected' ? 'status-danger' : 'status-warning'
                      }`}>
                        {overtime.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'leave' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Leave Requests</h3>
              <button
                onClick={() => setShowLeaveForm(true)}
                className="btn btn-primary"
              >
                <Plus size={16} />
                New Request
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {leaves.map((leave) => (
                <div key={leave.id} className="request-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <p style={{ fontWeight: '500' }}>
                          {leave.start_date} - {leave.end_date}
                        </p>
                        <span className={`status-badge ${
                          leave.type === 'sick' ? 'status-danger' :
                          leave.type === 'annual' ? 'status-success' : 'status-warning'
                        }`}>
                          {leave.type}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>{leave.reason}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontWeight: '500' }}>{leave.total_days} day(s)</p>
                      <span className={`status-badge ${
                        leave.status === 'approved' ? 'status-success' :
                        leave.status === 'rejected' ? 'status-danger' : 'status-warning'
                      }`}>
                        {leave.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Forms */}
      {showOvertimeForm && <OvertimeForm onClose={() => setShowOvertimeForm(false)} />}
      {showLeaveForm && <LeaveForm onClose={() => setShowLeaveForm(false)} />}
    </div>
  );
};

// Overtime Form Modal
const OvertimeForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    start_time: '',
    end_time: '',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Overtime request submitted successfully!');
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Request Overtime</h2>
          <button
            onClick={onClose}
            className="btn btn-outline"
            style={{ padding: '0.5rem' }}
          >
            <XCircle size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Date</label>
            <input
              type="date"
              className="form-input"
              value={formData.date}
              onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
              required
            />
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Start Time</label>
              <input
                type="time"
                className="form-input"
                value={formData.start_time}
                onChange={(e) => setFormData(prev => ({ ...prev, start_time: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">End Time</label>
              <input
                type="time"
                className="form-input"
                value={formData.end_time}
                onChange={(e) => setFormData(prev => ({ ...prev, end_time: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-input"
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Reason for overtime..."
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '1rem' }}>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-outline"
              style={{ flex: 1, justifyContent: 'center' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ flex: 1, justifyContent: 'center' }}
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Leave Form Modal
const LeaveForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    start_date: '',
    end_date: '',
    type: 'annual',
    reason: ''
  });

  const calculateTotalDays = () => {
    if (formData.start_date && formData.end_date) {
      const start = new Date(formData.start_date);
      const end = new Date(formData.end_date);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      return diffDays;
    }
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Leave request submitted successfully!');
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Request Leave</h2>
          <button
            onClick={onClose}
            className="btn btn-outline"
            style={{ padding: '0.5rem' }}
          >
            <XCircle size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Leave Type</label>
            <select
              className="form-input"
              value={formData.type}
              onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
              required
            >
              <option value="annual">Annual Leave</option>
              <option value="sick">Sick Leave</option>
              <option value="personal">Personal Leave</option>
              <option value="weekly_off">Weekly Off</option>
            </select>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input
                type="date"
                className="form-input"
                value={formData.start_date}
                onChange={(e) => setFormData(prev => ({ ...prev, start_date: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">End Date</label>
              <input
                type="date"
                className="form-input"
                value={formData.end_date}
                onChange={(e) => setFormData(prev => ({ ...prev, end_date: e.target.value }))}
                required
              />
            </div>
          </div>

          {formData.start_date && formData.end_date && (
            <div style={{ 
              backgroundColor: '#dbeafe', 
              padding: '0.75rem', 
              borderRadius: '8px', 
              marginBottom: '1rem',
              color: '#1e40af'
            }}>
              Total days: {calculateTotalDays()} day(s)
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Reason</label>
            <textarea
              className="form-input"
              rows="3"
              value={formData.reason}
              onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
              placeholder="Reason for leave..."
              required
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '1rem' }}>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-outline"
              style={{ flex: 1, justifyContent: 'center' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ flex: 1, justifyContent: 'center' }}
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#f8fafc'
      }}>
        <div style={{ 
          width: '40px', 
          height: '40px', 
          border: '4px solid #e5e7eb',
          borderTop: '4px solid #3b82f6',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
      </div>
    );
  };

  if (!user) {
    return <LoginPage />;
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Header />
      <main>
        {user.role === 'admin' ? <AdminDashboard /> : <EmployeeDashboard />}
      </main>
    </div>
  );
};

// Add spinning animation
if (typeof document !== 'undefined') {
  const keyframes = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  const styleSheet = document.createElement('style');
  styleSheet.textContent = keyframes;
  document.head.appendChild(styleSheet);
}

// Root Component
const HRManagementSystem = () => {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
};

export default HRManagementSystem;