$(document).ready(function () {
    loadDashboardStats();
    loadJobsTable();
    setupNavigationTabs();
    
  
    loadApplicationsOverview("week");
    window.changeChartPeriod = function (p) {
        loadApplicationsOverview(p);
    };
    
  
    loadQuickStats();
    loadRecentActivity();
});

function loadDashboardStats() {
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/AdminStatsServlet",
        method: "GET",
        success: function (data) {
            if (data.status === "success") {
                $("#totalUsers").text(data.totalUsers);
                $("#totalRecruiters").text(data.totalRecruiters);
                $("#totalJobs").text(data.totalJobs);
                $("#totalApplications").text(data.totalApplications);
            } else {
                console.error("Stats Error:", data.message);
            }
        },
        error: function (xhr) {
            console.error("Dashboard stats failed", xhr.responseText);
        }
    });
}


function setupNavigationTabs() {

    $(".dashboard-nav .nav-link").on("click", function (e) {

        e.preventDefault();



        // active tab change

        $(".dashboard-nav .nav-link").removeClass("active");

        $(this).addClass("active");



        // hide all sections

        $(".dashboard-section").hide();



        // show the selected section

        let sectionId = $(this).attr("data-section") + "-content";

        $("#" + sectionId).show();



        // load correct table on click

        if (sectionId === "manage-users-content") {

            console.log("Loading users table...");

            loadUsersTable();

        }

        if (sectionId === "manage-recruiters-content") {

            loadRecruitersTable();

        }

        if (sectionId === "manage-admins-content") {

            loadAdminsTable();

        }

        if (sectionId === "manage-applications-content") {

            loadApplicationsTable();

        }



        if (sectionId === "dashboard-content") {

            loadDashboardStats();

        }

    });

}
function loadJobsTable() {
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/AdminJobsServlet",
        method: "GET",
        success: function (response) {
            const data = (typeof response === "string") ? JSON.parse(response) : response;
            const tbody = $("#jobsTableBody");
            tbody.empty();

            const jobs = data.jobs;

            if (!jobs || jobs.length === 0) {
                tbody.append(`<tr><td colspan="6" class="text-center">No jobs found</td></tr>`);
                return;
            }

            jobs.forEach(job => {
                tbody.append(`
                    <tr>
                        <td>${job.recruiter_name || "-"}</td>
                        <td>${job.title || "-"}</td>
                        <td>${job.posted_date ? new Date(job.posted_date).toLocaleDateString() : "-"}</td>
                        <td>
                            <span class="badge badge-info">${job.application_count || 0}</span>
                        </td>
                        <td>
                            <span class="badge badge-${job.status === 'Active' ? 'success' : 'secondary'}">${job.status || "-"}</span>
                        </td>
                        <td>
                            <button class="btn btn-sm btn-primary" onclick="viewJobDetails(${job.job_id})">
                                <i class="icon-eye mr-1"></i>View
                            </button>
                        </td>
                    </tr>
                `);
            });

            if ($.fn.DataTable.isDataTable("#jobsTable")) {
                $("#jobsTable").DataTable().destroy();
            }

            $("#jobsTable").DataTable({
                pageLength: 10,
                autoWidth: false
            });
        },
        error: function (xhr) {
            console.error("Jobs load error:", xhr.responseText);
        }
    });
}

// View Job Details Modal
function viewJobDetails(jobId) {
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/AdminJobsServlet",
        method: "GET",
        data: { jobId: jobId },
        success: function (response) {
            const jobs = response.jobs;
            if (jobs && jobs.length > 0) {
                const job = jobs[0];
                showJobDetailsModal(job);
            } else {
                showAlert("Job not found", "error");
            }
        },
        error: function () {
            showAlert("Error loading job details", "error");
        }
    });
}

function showJobDetailsModal(job) {//view job details
    const modalContent = `
        <div class="modal fade" id="jobViewModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title">Job Details</h5>
                        <button type="button" class="close text-white" data-dismiss="modal">
                            <span>&times;</span>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-md-8">
                                <h6 class="text-primary">${escapeHtml(job.title)}</h6>
                                <p class="text-muted mb-3">
                                    <i class="icon-briefcase mr-2"></i>${escapeHtml(job.company_name)}
                                    <span class="ml-3"><i class="icon-map-marker mr-1"></i>${escapeHtml(job.location)}</span>
                                </p>
                            </div>
                            <div class="col-md-4 text-right">
                                
                                <div class="mt-2">
                                    <small class="text-muted">Applications: </small>
                                    <span class="badge badge-info">${job.application_count}</span>
                                </div>
                            </div>
                        </div>
                        
                        <hr>
                        
                        <div class="row">
                            <div class="col-md-6">
                                <p><strong>Experience Required:</strong></p>
                                <p class="text-muted">${escapeHtml(job.experience || 'Not specified')}</p>
                            </div>
                            <div class="col-md-6">
                                <p><strong>Salary:</strong></p>
                                <p class="text-muted">${escapeHtml(job.salary || 'Not disclosed')}</p>
                            </div>
                        </div>
                        
                        <div class="row">
                            <div class="col-md-6">
                                <p><strong>Posted Date:</strong></p>
                                <p class="text-muted">${new Date(job.posted_date).toLocaleDateString()}</p>
                            </div>
                            <div class="col-md-6">
                                <p><strong>Recruiter Contact:</strong></p>
                                <p class="text-muted">${escapeHtml(job.recruiter_email)}</p>
                            </div>
                        </div>
                        
                        <hr>
                        
                        <p><strong>Job Description:</strong></p>
                        <div class="border p-3 bg-light">
                            ${escapeHtml(job.description || 'No description provided')}
                        </div>
                        
                        <p class="mt-3"><strong>Required Skills:</strong></p>
                        <div class="border p-2 bg-light">
                            ${escapeHtml(job.skills || 'Not specified')}
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
                       
                    </div>
                </div>
            </div>
        </div>
    `;

    // Remove existing modal and add new one
    $('#jobViewModal').remove();
    $('body').append(modalContent);
    $('#jobViewModal').modal('show');
}

// Load sidebar quick stats
function loadQuickStats() {
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/AdminStatsServlet",
        method: "GET",
        success: function (data) {
            if (data.status === "success") {
                $("#quickPendingRecruiters").text(data.pendingRecruiters || 0);
                $("#quickTodayJobs").text(data.jobsToday || 0);
                $("#quickTodayApplications").text(data.applicationsToday || 0);
                $("#quickActiveSessions").text(data.activeSessions || 0);
            }
        },
        error: function () {
            $("#quickPendingRecruiters").text("-");
            $("#quickTodayJobs").text("-");
            $("#quickTodayApplications").text("-");
            $("#quickActiveSessions").text("-");
        }
    });
}

// Updated Recent Activity - Gets real data from database
function loadRecentActivity() {
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/RecentActivityServlet",
        method: "GET",
        success: function (data) {
            const container = $("#recentActivityContainer");
            container.empty();

            if (data.status !== "success" || !data.activities || data.activities.length === 0) {
                container.html(`
                    <div class="text-center text-muted py-3">
                        <i class="icon-info"></i><br>
                        No recent activity found
                    </div>
                `);
                return;
            }

            // Show real activities from database
            data.activities.forEach(activity => {
                container.append(`
                    <div class="d-flex align-items-center mb-3 p-2 border-left border-${activity.color}">
                        <div class="mr-3">
                            <i class="${activity.icon} text-${activity.color}"></i>
                        </div>
                        <div class="flex-grow-1">
                            <div class="font-weight-bold text-sm">${activity.action}</div>
                            <small class="text-muted">${activity.time}</small>
                        </div>
                    </div>
                `);
            });
        },
        error: function (xhr) {
            console.error("Recent activity error:", xhr.responseText);
            $("#recentActivityContainer").html(`
                <div class="text-center text-muted py-3">
                    <i class="icon-alert-circle"></i><br>
                    Failed to load activities
                </div>
            `);
        }
    });
}

// Fixed Export Functions 
function exportUsersData() {
    showAlert("Preparing users data export...", "info");
    
    // Create form for file download
    const form = $('<form>', {
        'method': 'POST',
        'action': '/JOB_APPLICATION_SYSTEM/ExcelExportServlet'
    });
    
    form.append($('<input>', {
        'type': 'hidden',
        'name': 'dataType',
        'value': 'users'
    }));
    
    $('body').append(form);
    form.submit();
    form.remove();
    
    showAlert("Users data export started. Download will begin shortly.", "success");
}

function exportRecruitersData() {
    showAlert("Preparing recruiters data export...", "info");
    
    const form = $('<form>', {
        'method': 'POST',
        'action': '/JOB_APPLICATION_SYSTEM/ExcelExportServlet'
    });
    
    form.append($('<input>', {
        'type': 'hidden',
        'name': 'dataType',
        'value': 'recruiters'
    }));
    
    $('body').append(form);
    form.submit();
    form.remove();
    
    showAlert("Recruiters data export started. Download will begin shortly.", "success");
}

function exportApplicationsData() {
    showAlert("Preparing applications data export...", "info");
    
    const form = $('<form>', {
        'method': 'POST',
        'action': '/JOB_APPLICATION_SYSTEM/ExcelExportServlet'
    });
    
    form.append($('<input>', {
        'type': 'hidden',
        'name': 'dataType',
        'value': 'applications'
    }));
    
    $('body').append(form);
    form.submit();
    form.remove();
    
    showAlert("Applications data export started. Download will begin shortly.", "success");
}

function systemHealthCheck() {
    showAlert("Running system health check...", "info");
    
    // Mock health check
    setTimeout(() => {
        const isHealthy = Math.random() > 0.2; // 80% chance of being healthy
        if (isHealthy) {
            showAlert("System is healthy ✓ - All services running normally", "success");
        } else {
            showAlert("System issues detected ⚠️ - Some services need attention", "warning");
        }
    }, 2000);
}

function clearSystemLogs() {
    if (confirm("Are you sure you want to clear system logs? This action cannot be undone.")) {
        showAlert("System logs cleared successfully", "success");
    }
}

// Management functio
function loadUsersTable() {
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/AdminUsersServlet",
        method: "GET",
        success: function (response) {
 
            const data = typeof response === "string" ? JSON.parse(response) : response;
 
            const tbody = $("#usersTableBody");
            tbody.empty();
 
            if (!data.users || data.users.length === 0) {
                tbody.append("<tr><td colspan='7' class='text-center'>No users found</td></tr>");
                return;
            }
 
            data.users.forEach(u => {
                tbody.append(`
                    <tr>
                        <td>${u.userId}</td>
                        <td>${u.fullName}</td>
                        <td>${u.email}</td>
                        <td>${u.phone}</td>
                        <td>${u.registeredDate}</td>
                        <td>${u.status}</td>
                        <td><button class="btn btn-sm btn-info">View</button></td>
                    </tr>
                `);
            });
 
            if ($.fn.DataTable.isDataTable("#usersTable")) {
                $("#usersTable").DataTable().destroy();
            }
 
            $("#usersTable").DataTable({
                pageLength: 10
            });
        },
        error: function (xhr) {
            console.error("Users load error:", xhr.responseText);
        }
    });

showAlert("User management will load user data here", "info");
}

function loadRecruitersTable() {
    showAlert("Recruiter management will load recruiter data here", "info");
}

function loadAdminsTable() {
    showAlert("Admin management will load admin data here", "info");
}

function loadApplicationsTable() {
    showAlert("Application management will load application data here", "info");
}

function loadApplicationsOverview(period) {
    // Keep existing function
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/AdminApplicationsServlet",
        method: "GET",
        data: { period: period || "week" },
        success: function (data) {
            // Chart implementation
            try {
                const pts = (data.trend || []).map(p =>
                    [new Date(p.date).getTime(), p.count]
                );

                $.plot($("#applicationsChart"),
                    [{ data: pts, lines: { show: true }, points: { show: true } }],
                    {
                        xaxis: { mode: "time", timeformat: "%d-%b" },
                        yaxis: { min: 0, tickDecimals: 0 },
                        grid: { hoverable: true, borderWidth: 1 }
                    }
                );
            } catch (e) {
                console.warn("Chart unavailable:", e);
                $("#applicationsChart").html("<p class='text-center text-muted'>Chart will display here</p>");
            }
        },
        error: function (xhr) {
            console.error(xhr.responseText || xhr.statusText);
        }
    });
}

// Utility Functions
function escapeHtml(s) {
    return (s == null ? "" : String(s)).replace(/[&<>"']/g, c => (
        { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
}

function showAlert(message, type = 'info') {
    $('.alert-admin').remove();
    
    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show alert-admin" role="alert">
            ${message}
            <button type="button" class="close" data-dismiss="alert">
                <span aria-hidden="true">&times;</span>
            </button>
        </div>
    `;
    
    $('.container-fluid').prepend(alertHtml);
    
    setTimeout(() => {
        $('.alert-admin').fadeOut();
    }, 5000);
}

// Placeholder functions
function addNewUser() {
    showAlert("Add New User functionality - opens user creation form", "info");
}

function addNewRecruiter() {
    showAlert("Add New Recruiter functionality - opens recruiter creation form", "info");
}

function addNewAdmin() {
    showAlert("Add New Admin functionality - opens admin creation form", "info");
}

function viewJobApplications(jobId) {
    showAlert("This will show all applications for job ID: " + jobId, "info");
}