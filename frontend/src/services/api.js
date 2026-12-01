
const API_BASE =
  import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// ==================== COMMON API REQUEST ====================

async function request(path, options = {}) {
  const token = localStorage.getItem('learnifyToken');

  const headers = {
    Accept: 'application/json',
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      'Cannot connect to Learnify server. Please start the Spring Boot backend.'
    );
  }

  let data = null;

  try {
    const responseText = await response.text();
    data = responseText ? JSON.parse(responseText) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem('learnifyToken');
      localStorage.removeItem('learnifyUser');
    }

    throw new Error(
      data?.message ||
      data?.error ||
      `Request failed with status ${response.status}.`
    );
  }

  return data;
}

// ==================== LEARNIFY API FUNCTIONS ====================

export const api = {

  // ---------- AUTHENTICATION ----------

  login: (payload) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  register: (payload) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // ---------- COURSES ----------

  courses: () =>
    request('/courses'),

  createCourse: (payload) =>
    request('/courses', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateCourse: (id, payload) =>
    request(`/courses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteCourse: (id) =>
    request(`/courses/${id}`, {
      method: 'DELETE',
    }),

  // ---------- BATCHES ----------

  batches: () =>
    request('/batches'),

  createBatch: (payload) =>
    request('/batches', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateBatch: (id, payload) =>
    request(`/batches/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteBatch: (id) =>
    request(`/batches/${id}`, {
      method: 'DELETE',
    }),

  faculties: () =>
    request('/batches/faculty'),

  // ---------- FACULTY MANAGEMENT ----------

  getFaculties: () =>
    request('/faculty'),

  createFaculty: (payload) =>
    request('/faculty', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateFaculty: (id, payload) =>
    request(`/faculty/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteFaculty: (id) =>
    request(`/faculty/${id}`, {
      method: 'DELETE',
    }),

  // ---------- ADMISSIONS ----------

  admissions: () =>
    request('/admissions'),

  apply: (payload) =>
    request('/admissions', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  approveAdmission: (id) =>
    request(`/admissions/${id}/approve`, {
      method: 'PUT',
    }),

  rejectAdmission: (id) =>
    request(`/admissions/${id}/reject`, {
      method: 'PUT',
    }),

  assignBatch: (id, batchId) =>
    request(
      `/admissions/${id}/assign-batch?batchId=${encodeURIComponent(batchId)}`,
      {
        method: 'PUT',
      }
    ),

  // ---------- STUDENTS ----------

  students: () =>
    request('/students'),

  updateStudent: (id, payload) =>
    request(`/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteStudent: (id) =>
    request(`/students/${id}`, {
      method: 'DELETE',
    }),

  // ---------- ATTENDANCE ----------

  attendance: (studentId) =>
    request(`/attendance/student/${studentId}`),

  markAttendance: (payload) =>
    request('/attendance', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getAllAttendance: () =>
    request('/attendance'),

  // ---------- FEES AND PAYMENTS ----------

  getAllFees: () =>
    request('/fees'),

  fees: (studentId) =>
    request(`/fees/${studentId}`),

  addFee: (payload) =>
    request('/fees', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // ---------- TASK ASSIGNMENT ----------

  tasks: () =>
    request('/tasks'),

  myTasks: () =>
    request('/tasks/my'),

  createTask: (payload) =>
    request('/tasks', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateTaskStatus: (assignmentId, status) =>
    request(`/tasks/assignments/${assignmentId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),

  // ---------- DASHBOARD ----------

  dashboardStats: () =>
    request('/dashboard/stats'),

  // ---------- REPORTS ----------

  reportSummary: () =>
    request('/reports/summary'),

};
