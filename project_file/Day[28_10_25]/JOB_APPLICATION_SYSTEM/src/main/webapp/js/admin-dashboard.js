 // Admin Dashboard JavaScript Functionality
$(document).ready(function() {
  // Initialize dashboard
  initializeDashboard();
  
  // Navigation between sections
  $('.dashboard-nav .nav-link').click(function(e) {
    e.preventDefault();
    
    // Remove active class from all nav items
    $('.dashboard-nav .nav-link').removeClass('active');
    $(this).addClass('active');
    
    // Hide all sections
    $('.dashboard-section').hide();
    
    // Show selected section
    const section = $(this).data('section');
    $(`#${section}-content`).show();
    
    // Load section specific data
    loadSectionData(section);
  });
  
  // Initialize DataTables
  initializeDataTables();
  
  // Real-time updates every 30 seconds
  setInterval(function() {
    refreshDashboardData();
    refreshChartData();
  }, 30000);
  
});

function initializeDashboard() {
  loadDashboardStats();
  loadRecentActivity();
  loadQuickStats();
  initializeChart();
  loadJobsData();
}

function loadDashboardStats() {
  // Real servlet call for dashboard statistics
  $.get('/JOB_APPLICATION_SYSTEM/AdminStatsServlet', function(data) {
    if (data.status === 'success') {
      // Animate counters with real data
      animateCounter('#totalUsers', data.totalUsers);
      animateCounter('#totalRecruiters', data.totalRecruiters);
      animateCounter('#totalJobs', data.totalJobs);
      animateCounter('#totalApplications', data.totalApplications);
      
      // Update quick stats
      $('#pendingRecruiters').text(data.pendingRecruiters);
      $('#jobsToday').text(data.jobsToday);
      $('#applicationsToday').text(data.applicationsToday);
      $('#activeSessions').text(data.activeSessions);
    } else {
      showErrorToast('Error loading dashboard statistics: ' + data.message);
    }
  }).fail(function() {
    showErrorToast('Failed to load dashboard statistics');
    // Fallback to sample data
    animateCounter('#totalUsers', 1245);
    animateCounter('#totalRecruiters', 156);
    animateCounter('#totalJobs', 89);
    animateCounter('#totalApplications', 2387);
  });
}

function animateCounter(selector, finalValue) {
  $(selector).addClass('counter-animation');
  let currentValue = 0;
  const increment = finalValue / 100;
  const timer = setInterval(function() {
    currentValue += increment;
    if (currentValue >= finalValue) {
      $(selector).text(finalValue.toLocaleString());
      clearInterval(timer);
    } else {
      $(selector).text(Math.floor(currentValue).toLocaleString());
    }
  }, 20);
}

function loadRecentActivity() {
  const activities = [
    {
      time: '2 minutes ago',
      action: 'New user registered',
      details: 'John Smith created an account',
      type: 'user'
    },
    {
      time: '15 minutes ago',
      action: 'Job posted',
      details: 'TechCorp posted Software Developer position',
      type: 'job'
    },
    {
      time: '1 hour ago',
      action: 'Application submitted',
      details: '5 new applications received',
      type: 'application'
    },
    {
      time: '2 hours ago',
      action: 'Recruiter approved',
      details: 'ABC Company recruiter account activated',
      type: 'recruiter'
    }
  ];
  
  let activityHtml = '';
  activities.forEach(function(activity) {
    activityHtml += `
      <div class="activity-item">
        <div class="d-flex justify-content-between">
          <span class="font-weight-bold">${activity.action}</span>
          <small class="text-muted">${activity.time}</small>
        </div>
        <small class="text-gray-600">${activity.details}</small>
      </div>
    `;
  });
  
  $('#activityList').html(activityHtml);
}

function loadQuickStats() {
  // Simulate real-time stats
  $('#pendingRecruiters').text('12');
  $('#jobsToday').text('8');
  $('#applicationsToday').text('45');
  $('#activeSessions').text('89');
}

function initializeChart() {
  // Sample data for the chart
  const data = [
    {
      label: "Applications",
      data: generateChartData(),
      color: "#89ba16",
      lines: { show: true, fill: true, fillColor: { colors: [{ opacity: 0.1 }, { opacity: 0.3 }] } },
      points: { show: true }
    }
  ];
  
  const options = {
    series: {
      lines: { show: true },
      points: { show: true }
    },
    grid: {
      hoverable: true,
      clickable: true,
      borderColor: "#ddd",
      borderWidth: 1,
      labelMargin: 10,
      axisMargin: 0,
      backgroundColor: { colors: ["#fff", "#fff"] }
    },
    xaxis: {
      mode: "time",
      timeformat: "%m/%d",
      minTickSize: [1, "day"]
    },
    yaxis: {
      min: 0
    },
    tooltip: true,
    tooltipOpts: {
      content: "%s: %y applications on %x"
    }
  };
  
  $.plot("#applicationsChart", data, options);
}

function generateChartData() {
  const data = [];
  const now = new Date();
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const value = Math.floor(Math.random() * 50) + 10;
    data.push([date.getTime(), value]);
  }
  
  return data;
}

function initializeDataTables() {
  // Initialize Jobs Table
  $('#jobsTable').DataTable({
    "pageLength": 10,
    "responsive": true,
    "order": [[ 2, "desc" ]],
    "columnDefs": [
      { "orderable": false, "targets": 5 }
    ]
  });
  
  // Initialize other tables when their sections are loaded
}

function loadJobsData() {
  // Real servlet call for jobs with JOIN data
  $.get('/JOB_APPLICATION_SYSTEM/AdminJobsServlet', function(response) {
    if (response.status === 'success') {
      let tableHtml = '';
      response.data.forEach(function(job, index) {
        const statusClass = job.status === 'Active' ? 'success' : 
                          job.status === 'Pending' ? 'warning' : 
                          job.status === 'Expired' ? 'danger' : 'info';
        
        const postedDate = new Date(job.posted_date).toLocaleDateString();
        
        tableHtml += `
          <tr data-job-id="${job.job_id}">
            <td>${job.company_name || 'N/A'}</td>
            <td>${job.title}</td>
            <td>${postedDate}</td>
            <td><span class="badge badge-info">${job.application_count}</span></td>
            <td><span class="badge badge-${statusClass}">${job.status.toUpperCase()}</span></td>
            <td>
              <button class="btn btn-sm btn-outline-primary" onclick="viewJobDetails(${job.job_id}, '${job.title}')">
                <i class="icon-eye"></i> View
              </button>
              <button class="btn btn-sm btn-outline-success" onclick="approveJob(${job.job_id})">
                <i class="icon-check"></i> Approve
              </button>
              <button class="btn btn-sm btn-outline-danger" onclick="deleteJob(${job.job_id})">
                <i class="icon-trash"></i> Delete
              </button>
            </td>
          </tr>
        `;
      });
      
      $('#jobsTableBody').html(tableHtml);
    } else {
      showErrorToast('Error loading jobs: ' + response.message);
    }
  }).fail(function() {
    showErrorToast('Failed to load jobs data');
  });
}

function loadSectionData(section) {
  switch(section) {
    case 'manage-users':
      loadUsersData();
      break;
    case 'manage-recruiters':
      loadRecruitersData();
      break;
    case 'manage-admins':
      loadAdminsData();
      break;
    case 'manage-applications':
      loadApplicationsData();
      break;
  }
}

function loadUsersData() {
  // Real servlet call for users with application statistics
  $.get('/JOB_APPLICATION_SYSTEM/AdminUsersServlet', function(response) {
    if (response.status === 'success') {
      let tableHtml = '';
      response.data.forEach(function(user) {
        const registrationDate = new Date(user.created_date).toLocaleDateString();
        const statusClass = 'success'; // All active users
        
        tableHtml += `
          <tr data-user-id="${user.user_id}">
            <td>U${String(user.user_id).padStart(3, '0')}</td>
            <td>${user.full_name}</td>
            <td>${user.email}</td>
            <td>${user.phone || 'N/A'}</td>
            <td>${registrationDate}</td>
            <td>
              <span class="badge badge-info" title="Total Applications">${user.total_applications}</span>
              <span class="badge badge-warning" title="Pending">${user.pending_applications}</span>
              <span class="badge badge-success" title="Selected">${user.selected_applications}</span>
            </td>
            <td><span class="badge badge-${statusClass}">ACTIVE</span></td>
            <td>
              <button class="btn btn-sm btn-outline-primary" onclick="editUser(${user.user_id}, '${user.full_name}')">Edit</button>
              <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${user.user_id}, '${user.full_name}')">Delete</button>
            </td>
          </tr>
        `;
      });
      
      $('#usersTableBody').html(tableHtml);
      
      // Initialize DataTable if not already initialized
      if (!$.fn.DataTable.isDataTable('#usersTable')) {
        $('#usersTable').DataTable({
          "pageLength": 10,
          "responsive": true
        });
      }
    } else {
      showErrorToast('Error loading users: ' + response.message);
    }
  }).fail(function() {
    showErrorToast('Failed to load users data');
  });
}

function loadRecruitersData() {
  // Real servlet call for recruiters with job statistics
  $.get('/JOB_APPLICATION_SYSTEM/AdminRecruitersServlet', function(response) {
    if (response.status === 'success') {
      let tableHtml = '';
      response.data.forEach(function(recruiter) {
        const statusClass = recruiter.role === 'Recruiter' ? 'success' : 
                          recruiter.role === 'Pending' ? 'warning' : 
                          recruiter.role === 'Rejected' ? 'danger' : 'info';
        
        tableHtml += `
          <tr data-recruiter-id="${recruiter.recruiter_id}">
            <td>R${String(recruiter.recruiter_id).padStart(3, '0')}</td>
            <td>${recruiter.company_name}</td>
            <td>${recruiter.recruiter_name}</td>
            <td>${recruiter.email}</td>
            <td>${recruiter.phone || 'N/A'}</td>
            <td>
              <span class="badge badge-info" title="Total Jobs">${recruiter.total_jobs_posted}</span>
              <span class="badge badge-success" title="Active Jobs">${recruiter.active_jobs}</span>
            </td>
            <td><span class="badge badge-${statusClass}">${recruiter.role.toUpperCase()}</span></td>
            <td>
              <button class="btn btn-sm btn-outline-primary" onclick="editRecruiter(${recruiter.recruiter_id}, '${recruiter.recruiter_name}')">Edit</button>
              ${recruiter.role === 'Pending' ? 
                `<button class="btn btn-sm btn-outline-success" onclick="approveRecruiter(${recruiter.recruiter_id}, '${recruiter.recruiter_name}')">Approve</button>` : 
                ''
              }
              <button class="btn btn-sm btn-outline-danger" onclick="deleteRecruiter(${recruiter.recruiter_id}, '${recruiter.recruiter_name}')">Delete</button>
            </td>
          </tr>
        `;
      });
      
      $('#recruitersTableBody').html(tableHtml);
      
      if (!$.fn.DataTable.isDataTable('#recruitersTable')) {
        $('#recruitersTable').DataTable({
          "pageLength": 10,
          "responsive": true
        });
      }
    } else {
      showErrorToast('Error loading recruiters: ' + response.message);
    }
  }).fail(function() {
    showErrorToast('Failed to load recruiters data');
  });
}

function loadAdminsData() {
  // Sample admins data
  const admins = [
    {
      id: 'A001',
      fullName: 'Admin User',
      email: 'admin@jobboard.com',
      role: 'Super Admin',
      lastLogin: '2024-10-18 09:30',
      status: 'active'
    },
    {
      id: 'A002',
      fullName: 'Jane Doe',
      email: 'jane@jobboard.com',
      role: 'Admin',
      lastLogin: '2024-10-17 14:20',
      status: 'active'
    }
  ];
  
  let tableHtml = '';
  admins.forEach(function(admin, index) {
    tableHtml += `
      <tr>
        <td>${admin.id}</td>
        <td>${admin.fullName}</td>
        <td>${admin.email}</td>
        <td>${admin.role}</td>
        <td>${admin.lastLogin}</td>
        <td><span class="badge badge-success">${admin.status.toUpperCase()}</span></td>
        <td>
          <button class="btn btn-sm btn-outline-primary" onclick="editAdmin(${index})">Edit</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteAdmin(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
  
  $('#adminsTableBody').html(tableHtml);
  
  if (!$.fn.DataTable.isDataTable('#adminsTable')) {
    $('#adminsTable').DataTable({
      "pageLength": 10,
      "responsive": true
    });
  }
}

function loadApplicationsData() {
  // Real servlet call for applications with comprehensive JOIN data
  $.get('/JOB_APPLICATION_SYSTEM/AdminApplicationsServlet', function(response) {
    if (response.status === 'success') {
      let tableHtml = '';
      response.data.forEach(function(app) {
        const statusClass = app.application_status === 'Applied' ? 'warning' : 
                          app.application_status === 'Interview Scheduled' ? 'info' : 
                          app.application_status === 'Selected' ? 'success' :
                          app.application_status === 'Rejected' ? 'danger' : 'secondary';
        
        const appliedDate = new Date(app.applied_date).toLocaleDateString();
        
        tableHtml += `
          <tr data-application-id="${app.application_id}">
            <td>APP${String(app.application_id).padStart(3, '0')}</td>
            <td>${app.job_title}</td>
            <td>${app.user_name}</td>
            <td>${app.company_name}</td>
            <td>${appliedDate}</td>
            <td><span class="badge badge-${statusClass}">${app.application_status.toUpperCase()}</span></td>
            <td>
              <button class="btn btn-sm btn-outline-primary" onclick="viewApplication(${app.application_id}, '${app.job_title}', '${app.user_name}')">View</button>
              ${app.application_status === 'Applied' ? 
                `<button class="btn btn-sm btn-outline-success" onclick="approveApplication(${app.application_id})">Approve</button>
                 <button class="btn btn-sm btn-outline-warning" onclick="scheduleInterview(${app.application_id})">Interview</button>` : 
                ''
              }
              <button class="btn btn-sm btn-outline-danger" onclick="rejectApplication(${app.application_id})">Reject</button>
            </td>
          </tr>
        `;
      });
      
      $('#applicationsTableBody').html(tableHtml);
      
      if (!$.fn.DataTable.isDataTable('#applicationsTable')) {
        $('#applicationsTable').DataTable({
          "pageLength": 10,
          "responsive": true
        });
      }
    } else {
      showErrorToast('Error loading applications: ' + response.message);
    }
  }).fail(function() {
    showErrorToast('Failed to load applications data');
  });
}

// Action functions
function applyFilters() {
  const recruiter = $('#searchRecruiter').val();
  const status = $('#filterStatus').val();
  const dateFrom = $('#filterDateFrom').val();
  const dateTo = $('#filterDateTo').val();
  
  // TODO: Implement actual filtering with servlet call
  console.log('Applying filters:', { recruiter, status, dateFrom, dateTo });
  showSuccessToast('Filters applied successfully!');
}

function resetFilters() {
  $('#searchRecruiter').val('');
  $('#filterStatus').val('');
  $('#filterDateFrom').val('');
  $('#filterDateTo').val('');
  loadJobsData(); // Reload original data
  showSuccessToast('Filters reset successfully!');
}

function changeChartPeriod(period) {
  console.log('Changing chart period to:', period);
  showSuccessToast(`Chart period changed to: ${period}`);
  // TODO: Implement chart data refresh based on period
  initializeChart(); // Refresh chart with new data
}

function refreshDashboardData() {
  loadDashboardStats();
  loadRecentActivity();
  loadQuickStats();
}

function refreshChartData() {
  initializeChart();
}

// CRUD Operations with real servlet calls
function viewJobDetails(jobId, jobTitle) {
  showSuccessToast(`Opening details for: ${jobTitle}`);
  // TODO: Open modal with detailed job information
}

function approveJob(jobId) {
  if (confirm('Are you sure you want to approve this job?')) {
    $.post('/JOB_APPLICATION_SYSTEM/AdminJobsServlet', {
      action: 'update',
      job_id: jobId,
      status: 'Active'
    }, function(response) {
      if (response.status === 'success') {
        showSuccessToast('Job approved successfully!');
        loadJobsData();
      } else {
        showErrorToast('Error approving job: ' + response.message);
      }
    }).fail(function() {
      showErrorToast('Failed to approve job');
    });
  }
}

function deleteJob(jobId) {
  if (confirm('Are you sure you want to delete this job?')) {
    $.post('/JOB_APPLICATION_SYSTEM/AdminJobsServlet', {
      action: 'delete',
      job_id: jobId
    }, function(response) {
      if (response.status === 'success') {
        showSuccessToast('Job deleted successfully!');
        loadJobsData();
      } else {
        showErrorToast('Error deleting job: ' + response.message);
      }
    }).fail(function() {
      showErrorToast('Failed to delete job');
    });
  }
}

function addNewUser() {
  showSuccessToast('Opening add user form...');
  // TODO: Open modal form or navigate to add user page
}

function editUser(index) {
  showSuccessToast('Opening edit user form...');
  // TODO: Open modal form with user data
}

function deleteUser(userId, userName) {
  if (confirm(`Are you sure you want to delete user: ${userName}?`)) {
    $.post('/JOB_APPLICATION_SYSTEM/AdminUsersServlet', {
      action: 'delete',
      user_id: userId
    }, function(response) {
      if (response.status === 'success') {
        showSuccessToast('User deleted successfully!');
        loadUsersData();
      } else {
        showErrorToast('Error deleting user: ' + response.message);
      }
    }).fail(function() {
      showErrorToast('Failed to delete user');
    });
  }
}

function addNewRecruiter() {
  showSuccessToast('Opening add recruiter form...');
  // TODO: Open modal form or navigate to add recruiter page
}

function editRecruiter(index) {
  showSuccessToast('Opening edit recruiter form...');
  // TODO: Open modal form with recruiter data
}

function approveRecruiter(recruiterId, recruiterName) {
  if (confirm(`Are you sure you want to approve recruiter: ${recruiterName}?`)) {
    $.post('/JOB_APPLICATION_SYSTEM/AdminRecruitersServlet', {
      action: 'approve',
      recruiter_id: recruiterId
    }, function(response) {
      if (response.status === 'success') {
        showSuccessToast('Recruiter approved successfully!');
        loadRecruitersData();
      } else {
        showErrorToast('Error approving recruiter: ' + response.message);
      }
    }).fail(function() {
      showErrorToast('Failed to approve recruiter');
    });
  }
}

function deleteRecruiter(recruiterId, recruiterName) {
  if (confirm(`Are you sure you want to delete recruiter: ${recruiterName}?`)) {
    $.post('/JOB_APPLICATION_SYSTEM/AdminRecruitersServlet', {
      action: 'delete',
      recruiter_id: recruiterId
    }, function(response) {
      if (response.status === 'success') {
        showSuccessToast('Recruiter deleted successfully!');
        loadRecruitersData();
      } else {
        showErrorToast('Error deleting recruiter: ' + response.message);
      }
    }).fail(function() {
      showErrorToast('Failed to delete recruiter');
    });
  }
}

function addNewAdmin() {
  showSuccessToast('Opening add admin form...');
  // TODO: Open modal form or navigate to add admin page
}

function editAdmin(index) {
  showSuccessToast('Opening edit admin form...');
  // TODO: Open modal form with admin data
}

function deleteAdmin(index) {
  if (confirm('Are you sure you want to delete this admin?')) {
    showErrorToast('Admin deleted successfully!');
    loadAdminsData();
    // TODO: Connect to servlet
  }
}

function viewApplication(applicationId, jobTitle, userName) {
  showSuccessToast(`Opening application: ${userName} for ${jobTitle}`);
  // TODO: Open modal with detailed application information
}

function approveApplication(applicationId) {
  if (confirm('Are you sure you want to approve this application?')) {
    $.post('/JOB_APPLICATION_SYSTEM/AdminApplicationsServlet', {
      action: 'approve',
      application_id: applicationId
    }, function(response) {
      if (response.status === 'success') {
        showSuccessToast('Application approved successfully!');
        loadApplicationsData();
      } else {
        showErrorToast('Error approving application: ' + response.message);
      }
    }).fail(function() {
      showErrorToast('Failed to approve application');
    });
  }
}

function rejectApplication(applicationId) {
  if (confirm('Are you sure you want to reject this application?')) {
    $.post('/JOB_APPLICATION_SYSTEM/AdminApplicationsServlet', {
      action: 'reject',
      application_id: applicationId
    }, function(response) {
      if (response.status === 'success') {
        showSuccessToast('Application rejected successfully!');
        loadApplicationsData();
      } else {
        showErrorToast('Error rejecting application: ' + response.message);
      }
    }).fail(function() {
      showErrorToast('Failed to reject application');
    });
  }
}

function scheduleInterview(applicationId) {
  const interviewDate = prompt('Enter interview date and time (YYYY-MM-DD HH:MM):');
  if (interviewDate) {
    $.post('/JOB_APPLICATION_SYSTEM/AdminApplicationsServlet', {
      action: 'scheduleInterview',
      application_id: applicationId,
      interview_date: interviewDate
    }, function(response) {
      if (response.status === 'success') {
        showSuccessToast('Interview scheduled successfully!');
        loadApplicationsData();
      } else {
        showErrorToast('Error scheduling interview: ' + response.message);
      }
    }).fail(function() {
      showErrorToast('Failed to schedule interview');
    });
  }
}

// Profile and system functions
function showProfile() {
  showSuccessToast('Opening profile settings...');
  // TODO: Open profile management modal or page
}

function showSystemSettings() {
  showSuccessToast('Opening system settings...');
  // TODO: Open system configuration page
}

function showReports() {
  showSuccessToast('Opening reports...');
  // TODO: Open comprehensive reports page with analytics
}

function showAuditLog() {
  showSuccessToast('Opening audit log...');
  // TODO: Open page showing system activity logs
}

function logout() {
  if (confirm('Are you sure you want to logout?')) {
    // Clear any local storage/session storage
    localStorage.clear();
    sessionStorage.clear();
    
    // Redirect to logout servlet which will invalidate session
    window.location.href = 'LogoutServlet';
    //   window.location.href = 'index.html';
    // });
  }
}

// Real-time indicator animation
function animateRealTimeIndicator() {
  $('#realTimeIndicator').fadeOut(500, function() {
    $(this).fadeIn(500);
  });
}

// Simulate real-time updates
setInterval(function() {
  animateRealTimeIndicator();
  
  // Randomly update some metrics to show real-time feel
  const elements = ['#totalUsers', '#totalRecruiters', '#totalJobs', '#totalApplications'];
  const randomElement = elements[Math.floor(Math.random() * elements.length)];
  const currentValue = parseInt($(randomElement).text().replace(/,/g, ''));
  const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
  const newValue = Math.max(0, currentValue + change);
  $(randomElement).text(newValue.toLocaleString());
  
  // Update quick stats occasionally
  if (Math.random() > 0.7) {
    $('#applicationsToday').text(Math.floor(Math.random() * 50) + 20);
    $('#activeSessions').text(Math.floor(Math.random() * 100) + 50);
  }
}, 15000); // Update every 15 seconds for demo

// Search functionality for the main jobs table
$('#searchRecruiter').on('input', function() {
  const searchTerm = $(this).val().toLowerCase();
  $('#jobsTableBody tr').each(function() {
    const recruiterName = $(this).find('td:first').text().toLowerCase();
    const jobTitle = $(this).find('td:nth-child(2)').text().toLowerCase();
    
    if (recruiterName.includes(searchTerm) || jobTitle.includes(searchTerm)) {
      $(this).show();
    } else {
      $(this).hide();
    }
  });
});

// Toast notification system (simple implementation)
function showToast(message, type = 'success') {
  const toastClass = type === 'success' ? 'alert-success' : 
                    type === 'error' ? 'alert-danger' : 
                    type === 'warning' ? 'alert-warning' : 'alert-info';
                    
  const toast = $(`
    <div class="alert ${toastClass} alert-dismissible fade show position-fixed" 
         style="top: 20px; right: 20px; z-index: 9999; min-width: 300px;">
      ${message}
      <button type="button" class="close" data-dismiss="alert">
        <span>&times;</span>
      </button>
    </div>
  `);
  
  $('body').append(toast);
  
  // Auto remove after 5 seconds
  setTimeout(function() {
    toast.alert('close');
  }, 5000);
}

// Example usage of toast notifications
window.showSuccessToast = function(message) {
  showToast(message, 'success');
};

window.showErrorToast = function(message) {
  showToast(message, 'error');
};

// Initialize tooltips (if Bootstrap tooltips are available)
$(function () {
  $('[data-toggle="tooltip"]').tooltip();
});