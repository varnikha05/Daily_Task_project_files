/**
 * Admin Dashboard Complete JavaScript
 * Includes DataTables, AJAX calls, Charts, and all CRUD operations
 * Works with your GSON-free servlet backend
 */

$(document).ready(function() {
    
    // Initialize Dashboard
    initializeDashboard();
    
    // Navigation handling
    $('.nav-link[data-section]').click(function(e) {
        e.preventDefault();
        const section = $(this).data('section');
        showSection(section);
        
        // Update active nav item
        $('.nav-link').removeClass('active');
        $(this).addClass('active');
    });
    
    // Show Dashboard by default
    showSection('dashboard');
});

// Global DataTable configurations
const dataTableConfig = {
    responsive: true,
    pageLength: 25,
    lengthMenu: [[10, 25, 50, 100, -1], [10, 25, 50, 100, "All"]],
    dom: 'Bfrtip',
    buttons: [
        'copy', 'csv', 'excel', 'pdf', 'print'
    ],
    language: {
        search: "Search:",
        lengthMenu: "Show _MENU_ entries",
        info: "Showing _START_ to _END_ of _TOTAL_ entries",
        infoEmpty: "No entries found",
        infoFiltered: "(filtered from _MAX_ total entries)",
        paginate: {
            first: "First",
            last: "Last",
            next: "Next",
            previous: "Previous"
        }
    }
};

// Initialize Dashboard
function initializeDashboard() {
    loadDashboardStats();
    setupRefreshButton();
    setupFormHandlers();
    setupFilterHandlers();
}

// Section Management
function showSection(sectionName) {
    // Hide all sections
    $('.content-section').removeClass('active');
    
    // Show selected section
    $(`#${sectionName}-section`).addClass('active');
    
    // Load section data
    switch(sectionName) {
        case 'dashboard':
            loadDashboardStats();
            break;
        case 'users':
            loadUsersTable();
            break;
        case 'recruiters':
            loadRecruitersTable();
            break;
        case 'jobs':
            loadJobsTable();
            break;
        case 'applications':
            loadApplicationsTable();
            break;
    }
}

// ============== DASHBOARD STATISTICS ==============
function loadDashboardStats() {
    showLoading('dashboard');
    
    $.ajax({
        url: 'AdminStatsServlet',
        method: 'GET',
        dataType: 'json',
        success: function(response) {
            if (response.status === 'success') {
                updateDashboardCards(response);
                createCharts(response);
            } else {
                showError('Failed to load statistics: ' + response.message);
            }
            hideLoading('dashboard');
        },
        error: function(xhr, status, error) {
            showError('Error loading dashboard statistics: ' + error);
            hideLoading('dashboard');
        }
    });
}

function updateDashboardCards(data) {
    $('#totalUsers').text(data.totalUsers || 0);
    $('#totalJobs').text(data.totalJobs || 0);
    $('#totalApplications').text(data.totalApplications || 0);
    $('#totalRecruiters').text(data.totalRecruiters || 0);
}

function createCharts(data) {
    // Applications Trend Chart
    const ctx1 = document.getElementById('applicationsChart').getContext('2d');
    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Applications',
                data: [
                    data.dailyApplications?.monday || 0,
                    data.dailyApplications?.tuesday || 0,
                    data.dailyApplications?.wednesday || 0,
                    data.dailyApplications?.thursday || 0,
                    data.dailyApplications?.friday || 0,
                    data.dailyApplications?.saturday || 0,
                    data.dailyApplications?.sunday || 0
                ],
                borderColor: 'rgb(75, 192, 192)',
                backgroundColor: 'rgba(75, 192, 192, 0.1)',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
    
    // Status Distribution Chart
    const ctx2 = document.getElementById('statusChart').getContext('2d');
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Applied', 'Interview Scheduled', 'Selected', 'Rejected'],
            datasets: [{
                data: [
                    data.statusCounts?.applied || 0,
                    data.statusCounts?.interview_scheduled || 0,
                    data.statusCounts?.selected || 0,
                    data.statusCounts?.rejected || 0
                ],
                backgroundColor: [
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#FF6384'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// ============== USERS MANAGEMENT ==============
function loadUsersTable() {
    if ($.fn.DataTable.isDataTable('#usersTable')) {
        $('#usersTable').DataTable().destroy();
    }
    
    $('#usersTable').DataTable({
        ...dataTableConfig,
        ajax: {
            url: 'AdminUsersServlet',
            type: 'GET',
            data: function(d) {
                return {
                    search: $('#userSearch').val(),
                    qualification: $('#userQualification').val(),
                    skills: $('#userSkills').val()
                };
            },
            dataSrc: function(json) {
                if (json.status === 'success') {
                    return json.data;
                } else {
                    showError('Error loading users: ' + json.message);
                    return [];
                }
            }
        },
        columns: [
            { data: 'user_id' },
            { data: 'full_name' },
            { data: 'email' },
            { data: 'phone' },
            { data: 'qualification' },
            { 
                data: 'skills',
                render: function(data, type, row) {
                    return data ? (data.length > 50 ? data.substring(0, 50) + '...' : data) : '';
                }
            },
            { 
                data: null,
                render: function(data, type, row) {
                    return `
                        <span class="badge bg-primary">${row.total_applications || 0}</span>
                        <span class="badge bg-warning">${row.pending_applications || 0} Pending</span>
                        <span class="badge bg-success">${row.selected_applications || 0} Selected</span>
                    `;
                }
            },
            {
                data: null,
                orderable: false,
                render: function(data, type, row) {
                    return `
                        <div class="btn-group" role="group">
                            <button class="btn btn-sm btn-outline-primary" onclick="editUser(${row.user_id})" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-info" onclick="viewUser(${row.user_id})" title="View">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${row.user_id})" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                }
            }
        ]
    });
}

// User CRUD Operations
function addUser(formData) {
    $.ajax({
        url: 'AdminUsersServlet',
        method: 'POST',
        data: {
            action: 'add',
            ...formData
        },
        dataType: 'json',
        success: function(response) {
            if (response.status === 'success') {
                showSuccess('User added successfully');
                $('#addUserModal').modal('hide');
                $('#addUserForm')[0].reset();
                $('#usersTable').DataTable().ajax.reload();
            } else {
                showError('Error adding user: ' + response.message);
            }
        },
        error: function(xhr, status, error) {
            showError('Error adding user: ' + error);
        }
    });
}

function editUser(userId) {
    // Implementation for edit user modal
    showInfo('Edit user functionality - to be implemented with modal');
}

function viewUser(userId) {
    // Implementation for view user modal
    showInfo('View user functionality - to be implemented with modal');
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        $.ajax({
            url: 'AdminUsersServlet',
            method: 'POST',
            data: {
                action: 'delete',
                user_id: userId
            },
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    showSuccess('User deleted successfully');
                    $('#usersTable').DataTable().ajax.reload();
                } else {
                    showError('Error deleting user: ' + response.message);
                }
            },
            error: function(xhr, status, error) {
                showError('Error deleting user: ' + error);
            }
        });
    }
}

// ============== RECRUITERS MANAGEMENT ==============
function loadRecruitersTable() {
    if ($.fn.DataTable.isDataTable('#recruitersTable')) {
        $('#recruitersTable').DataTable().destroy();
    }
    
    $('#recruitersTable').DataTable({
        ...dataTableConfig,
        ajax: {
            url: 'AdminRecruitersServlet',
            type: 'GET',
            data: function(d) {
                return {
                    search: $('#recruiterSearch').val(),
                    status: $('#recruiterStatus').val(),
                    company: $('#companyFilter').val()
                };
            },
            dataSrc: function(json) {
                if (json.status === 'success') {
                    return json.data;
                } else {
                    showError('Error loading recruiters: ' + json.message);
                    return [];
                }
            }
        },
        columns: [
            { data: 'recruiter_id' },
            { data: 'recruiter_name' },
            { data: 'company_name' },
            { data: 'email' },
            { data: 'phone' },
            { 
                data: 'status',
                render: function(data, type, row) {
                    let badgeClass = 'bg-secondary';
                    if (data === 'Approved') badgeClass = 'bg-success';
                    else if (data === 'Pending') badgeClass = 'bg-warning';
                    else if (data === 'Rejected') badgeClass = 'bg-danger';
                    
                    return `<span class="badge ${badgeClass}">${data}</span>`;
                }
            },
            { 
                data: null,
                render: function(data, type, row) {
                    return `
                        <span class="badge bg-info">${row.total_jobs || 0} Total</span>
                        <span class="badge bg-success">${row.active_jobs || 0} Active</span>
                    `;
                }
            },
            {
                data: null,
                orderable: false,
                render: function(data, type, row) {
                    let approveBtn = '';
                    let rejectBtn = '';
                    
                    if (row.status === 'Pending') {
                        approveBtn = `<button class="btn btn-sm btn-success me-1" onclick="approveRecruiter(${row.recruiter_id})" title="Approve">
                                        <i class="fas fa-check"></i>
                                    </button>`;
                        rejectBtn = `<button class="btn btn-sm btn-danger me-1" onclick="rejectRecruiter(${row.recruiter_id})" title="Reject">
                                       <i class="fas fa-times"></i>
                                   </button>`;
                    }
                    
                    return `
                        <div class="btn-group" role="group">
                            ${approveBtn}
                            ${rejectBtn}
                            <button class="btn btn-sm btn-outline-primary" onclick="editRecruiter(${row.recruiter_id})" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" onclick="deleteRecruiter(${row.recruiter_id})" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                }
            }
        ]
    });
}

// Recruiter Operations
function approveRecruiter(recruiterId) {
    if (confirm('Are you sure you want to approve this recruiter?')) {
        $.ajax({
            url: 'AdminRecruitersServlet',
            method: 'POST',
            data: {
                action: 'approve',
                recruiter_id: recruiterId
            },
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    showSuccess('Recruiter approved successfully');
                    $('#recruitersTable').DataTable().ajax.reload();
                } else {
                    showError('Error approving recruiter: ' + response.message);
                }
            },
            error: function(xhr, status, error) {
                showError('Error approving recruiter: ' + error);
            }
        });
    }
}

function rejectRecruiter(recruiterId) {
    if (confirm('Are you sure you want to reject this recruiter?')) {
        $.ajax({
            url: 'AdminRecruitersServlet',
            method: 'POST',
            data: {
                action: 'reject',
                recruiter_id: recruiterId
            },
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    showSuccess('Recruiter rejected successfully');
                    $('#recruitersTable').DataTable().ajax.reload();
                } else {
                    showError('Error rejecting recruiter: ' + response.message);
                }
            },
            error: function(xhr, status, error) {
                showError('Error rejecting recruiter: ' + error);
            }
        });
    }
}

function editRecruiter(recruiterId) {
    showInfo('Edit recruiter functionality - to be implemented');
}

function deleteRecruiter(recruiterId) {
    if (confirm('Are you sure you want to delete this recruiter?')) {
        $.ajax({
            url: 'AdminRecruitersServlet',
            method: 'POST',
            data: {
                action: 'delete',
                recruiter_id: recruiterId
            },
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    showSuccess('Recruiter deleted successfully');
                    $('#recruitersTable').DataTable().ajax.reload();
                } else {
                    showError('Error deleting recruiter: ' + response.message);
                }
            },
            error: function(xhr, status, error) {
                showError('Error deleting recruiter: ' + error);
            }
        });
    }
}

// ============== JOBS MANAGEMENT ==============
function loadJobsTable() {
    if ($.fn.DataTable.isDataTable('#jobsTable')) {
        $('#jobsTable').DataTable().destroy();
    }
    
    $('#jobsTable').DataTable({
        ...dataTableConfig,
        ajax: {
            url: 'AdminJobsServlet',
            type: 'GET',
            data: function(d) {
                return {
                    search: $('#jobSearch').val(),
                    status: $('#jobStatus').val(),
                    location: $('#jobLocation').val(),
                    recruiter: $('#jobRecruiter').val()
                };
            },
            dataSrc: function(json) {
                if (json.status === 'success') {
                    return json.data;
                } else {
                    showError('Error loading jobs: ' + json.message);
                    return [];
                }
            }
        },
        columns: [
            { data: 'job_id' },
            { 
                data: 'title',
                render: function(data, type, row) {
                    return `<strong>${data}</strong>`;
                }
            },
            { data: 'company_name' },
            { data: 'location' },
            { data: 'experience' },
            { data: 'salary' },
            { 
                data: 'status',
                render: function(data, type, row) {
                    let badgeClass = 'bg-secondary';
                    if (data === 'Active') badgeClass = 'bg-success';
                    else if (data === 'Closed') badgeClass = 'bg-danger';
                    else if (data === 'Draft') badgeClass = 'bg-warning';
                    
                    return `<span class="badge ${badgeClass}">${data}</span>`;
                }
            },
            { 
                data: 'application_count',
                render: function(data, type, row) {
                    return `<span class="badge bg-info">${data || 0}</span>`;
                }
            },
            {
                data: null,
                orderable: false,
                render: function(data, type, row) {
                    return `
                        <div class="btn-group" role="group">
                            <button class="btn btn-sm btn-outline-primary" onclick="editJob(${row.job_id})" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-info" onclick="viewJob(${row.job_id})" title="View">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" onclick="deleteJob(${row.job_id})" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                }
            }
        ]
    });
}

// Job Operations
function editJob(jobId) {
    showInfo('Edit job functionality - to be implemented');
}

function viewJob(jobId) {
    showInfo('View job functionality - to be implemented');
}

function deleteJob(jobId) {
    if (confirm('Are you sure you want to delete this job?')) {
        $.ajax({
            url: 'AdminJobsServlet',
            method: 'POST',
            data: {
                action: 'delete',
                job_id: jobId
            },
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    showSuccess('Job deleted successfully');
                    $('#jobsTable').DataTable().ajax.reload();
                } else {
                    showError('Error deleting job: ' + response.message);
                }
            },
            error: function(xhr, status, error) {
                showError('Error deleting job: ' + error);
            }
        });
    }
}

// ============== APPLICATIONS MANAGEMENT ==============
function loadApplicationsTable() {
    if ($.fn.DataTable.isDataTable('#applicationsTable')) {
        $('#applicationsTable').DataTable().destroy();
    }
    
    $('#applicationsTable').DataTable({
        ...dataTableConfig,
        ajax: {
            url: 'AdminApplicationsServlet',
            type: 'GET',
            data: function(d) {
                return {
                    search: $('#applicationSearch').val(),
                    status: $('#applicationStatus').val(),
                    company: $('#applicationCompany').val(),
                    date_from: $('#dateFrom').val(),
                    date_to: $('#dateTo').val()
                };
            },
            dataSrc: function(json) {
                if (json.status === 'success') {
                    return json.data;
                } else {
                    showError('Error loading applications: ' + json.message);
                    return [];
                }
            }
        },
        columns: [
            { data: 'application_id' },
            { 
                data: 'user_name',
                render: function(data, type, row) {
                    return `<strong>${data}</strong><br><small class="text-muted">${row.user_email}</small>`;
                }
            },
            { 
                data: 'job_title',
                render: function(data, type, row) {
                    return `<strong>${data}</strong><br><small class="text-muted">${row.location}</small>`;
                }
            },
            { data: 'company_name' },
            { 
                data: 'status',
                render: function(data, type, row) {
                    let badgeClass = 'bg-secondary';
                    if (data === 'Applied') badgeClass = 'bg-primary';
                    else if (data === 'Interview Scheduled') badgeClass = 'bg-warning';
                    else if (data === 'Selected') badgeClass = 'bg-success';
                    else if (data === 'Rejected') badgeClass = 'bg-danger';
                    
                    return `<span class="badge ${badgeClass}">${data}</span>`;
                }
            },
            { 
                data: 'applied_date',
                render: function(data, type, row) {
                    return new Date(data).toLocaleDateString();
                }
            },
            { 
                data: 'interview_date',
                render: function(data, type, row) {
                    return data ? new Date(data).toLocaleDateString() : '-';
                }
            },
            {
                data: null,
                orderable: false,
                render: function(data, type, row) {
                    return `
                        <div class="btn-group" role="group">
                            <button class="btn btn-sm btn-outline-success" onclick="scheduleInterview(${row.application_id})" title="Schedule Interview">
                                <i class="fas fa-calendar"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-primary" onclick="updateApplicationStatus(${row.application_id})" title="Update Status">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-info" onclick="viewApplication(${row.application_id})" title="View Details">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" onclick="deleteApplication(${row.application_id})" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                }
            }
        ]
    });
}

// Application Operations
function scheduleInterview(applicationId) {
    const interviewDate = prompt('Enter interview date (YYYY-MM-DD HH:MM):');
    const remarks = prompt('Enter remarks (optional):');
    
    if (interviewDate) {
        $.ajax({
            url: 'AdminApplicationsServlet',
            method: 'POST',
            data: {
                action: 'schedule_interview',
                application_id: applicationId,
                interview_date: interviewDate,
                remarks: remarks || ''
            },
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    showSuccess('Interview scheduled successfully');
                    $('#applicationsTable').DataTable().ajax.reload();
                } else {
                    showError('Error scheduling interview: ' + response.message);
                }
            },
            error: function(xhr, status, error) {
                showError('Error scheduling interview: ' + error);
            }
        });
    }
}

function updateApplicationStatus(applicationId) {
    const status = prompt('Enter new status (Applied/Interview Scheduled/Selected/Rejected):');
    const remarks = prompt('Enter remarks (optional):');
    
    if (status) {
        $.ajax({
            url: 'AdminApplicationsServlet',
            method: 'POST',
            data: {
                action: 'update_status',
                application_id: applicationId,
                status: status,
                remarks: remarks || ''
            },
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    showSuccess('Application status updated successfully');
                    $('#applicationsTable').DataTable().ajax.reload();
                } else {
                    showError('Error updating application status: ' + response.message);
                }
            },
            error: function(xhr, status, error) {
                showError('Error updating application status: ' + error);
            }
        });
    }
}

function viewApplication(applicationId) {
    showInfo('View application details - to be implemented with modal');
}

function deleteApplication(applicationId) {
    if (confirm('Are you sure you want to delete this application?')) {
        $.ajax({
            url: 'AdminApplicationsServlet',
            method: 'POST',
            data: {
                action: 'delete',
                application_id: applicationId
            },
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    showSuccess('Application deleted successfully');
                    $('#applicationsTable').DataTable().ajax.reload();
                } else {
                    showError('Error deleting application: ' + response.message);
                }
            },
            error: function(xhr, status, error) {
                showError('Error deleting application: ' + error);
            }
        });
    }
}

// ============== EVENT HANDLERS ==============
function setupRefreshButton() {
    $('#refreshStats').click(function() {
        loadDashboardStats();
    });
}

function setupFormHandlers() {
    // Add User Form
    $('#addUserForm').submit(function(e) {
        e.preventDefault();
        const formData = {};
        $(this).serializeArray().forEach(function(field) {
            formData[field.name] = field.value;
        });
        addUser(formData);
    });
}

function setupFilterHandlers() {
    // User Filters
    $('#userSearch, #userQualification, #userSkills').on('input change', function() {
        if ($.fn.DataTable.isDataTable('#usersTable')) {
            $('#usersTable').DataTable().ajax.reload();
        }
    });
    
    $('#clearUserFilters').click(function() {
        $('#userSearch, #userQualification, #userSkills').val('');
        if ($.fn.DataTable.isDataTable('#usersTable')) {
            $('#usersTable').DataTable().ajax.reload();
        }
    });
    
    // Recruiter Filters
    $('#recruiterSearch, #recruiterStatus, #companyFilter').on('input change', function() {
        if ($.fn.DataTable.isDataTable('#recruitersTable')) {
            $('#recruitersTable').DataTable().ajax.reload();
        }
    });
    
    $('#clearRecruiterFilters').click(function() {
        $('#recruiterSearch, #recruiterStatus, #companyFilter').val('');
        if ($.fn.DataTable.isDataTable('#recruitersTable')) {
            $('#recruitersTable').DataTable().ajax.reload();
        }
    });
    
    // Job Filters
    $('#jobSearch, #jobStatus, #jobLocation, #jobRecruiter').on('input change', function() {
        if ($.fn.DataTable.isDataTable('#jobsTable')) {
            $('#jobsTable').DataTable().ajax.reload();
        }
    });
    
    $('#clearJobFilters').click(function() {
        $('#jobSearch, #jobStatus, #jobLocation, #jobRecruiter').val('');
        if ($.fn.DataTable.isDataTable('#jobsTable')) {
            $('#jobsTable').DataTable().ajax.reload();
        }
    });
    
    // Application Filters
    $('#applicationSearch, #applicationStatus, #applicationCompany, #dateFrom, #dateTo').on('input change', function() {
        if ($.fn.DataTable.isDataTable('#applicationsTable')) {
            $('#applicationsTable').DataTable().ajax.reload();
        }
    });
    
    $('#clearApplicationFilters').click(function() {
        $('#applicationSearch, #applicationStatus, #applicationCompany, #dateFrom, #dateTo').val('');
        if ($.fn.DataTable.isDataTable('#applicationsTable')) {
            $('#applicationsTable').DataTable().ajax.reload();
        }
    });
}

// ============== UTILITY FUNCTIONS ==============
function showSuccess(message) {
    // Using Bootstrap alerts - you can replace with your preferred notification system
    showAlert(message, 'success');
}

function showError(message) {
    showAlert(message, 'danger');
}

function showInfo(message) {
    showAlert(message, 'info');
}

function showAlert(message, type) {
    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show position-fixed" 
             style="top: 20px; right: 20px; z-index: 9999; min-width: 300px;" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    
    $('body').append(alertHtml);
    
    // Auto-remove after 5 seconds
    setTimeout(function() {
        $('.alert').fadeOut('slow', function() {
            $(this).remove();
        });
    }, 5000);
}

function showLoading(section) {
    $(`#${section}-section`).append(`
        <div class="loading-overlay">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>
    `);
}

function hideLoading(section) {
    $(`#${section}-section .loading-overlay`).remove();
}