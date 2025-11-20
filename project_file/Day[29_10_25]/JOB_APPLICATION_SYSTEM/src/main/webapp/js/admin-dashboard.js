
$(document).ready(function () {
    loadDashboardStats();
    loadJobsTable();
    setupNavigationTabs();
 
    // Applications Overview Default Load
    loadApplicationsOverview("week");
    window.changeChartPeriod = function (p) {
        loadApplicationsOverview(p);
    };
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
 
        $(".dashboard-nav .nav-link").removeClass("active");
        $(this).addClass("active");
 
        $(".dashboard-section").hide();
 
        const sectionId = $(this).attr("data-section") + "-content";
        $("#" + sectionId).show();
 
        if (sectionId === "dashboard-content") loadDashboardStats();
        if (sectionId === "manage-users-content") loadUsersTable();
        if (sectionId === "manage-recruiters-content") loadRecruitersTable();
        if (sectionId === "manage-admins-content") loadAdminsTable();
        if (sectionId === "manage-applications-content") loadApplicationsTable();
    });
}
 
 
 
function loadJobsTable() {
 
    const searchRecruiter = $("#searchRecruiter").val().trim();
    const status = $("#filterStatus").val();
    const dateFrom = $("#filterDateFrom").val();
    const dateTo = $("#filterDateTo").val();
 
    let url = "/JOB_APPLICATION_SYSTEM/AdminJobsServlet?";
 
    if (searchRecruiter) url += "recruiter=" + encodeURIComponent(searchRecruiter) + "&";
    if (status) url += "status=" + encodeURIComponent(status) + "&";
    if (dateFrom) url += "dateFrom=" + encodeURIComponent(dateFrom) + "&";
    if (dateTo) url += "dateTo=" + encodeURIComponent(dateTo) + "&";
 
    $.ajax({
        url: url,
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
                const jobId = job.job_id || job.jobId;
 
                tbody.append(`
                    <tr>
                        <td>${job.recruiter_name || "-"}</td>
                        <td>${job.title || "-"}</td>
                        <td>${job.posted_date || "-"}</td>
                        <td>${job.application_count || 0}</td>
                        <td>${job.status || "-"}</td>
 
                        <td>
                            <a class="btn btn-sm btn-primary"
                               href="admin-job-details.html?job_id=${jobId}"
                               target="_blank">
                               View
                            </a>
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
 
 
 

function applyFilters() {
    loadJobsTable();
}
 
 
 

function resetFilters() {
    $("#searchRecruiter").val("");
    $("#filterStatus").val("");
    $("#filterDateFrom").val("");
    $("#filterDateTo").val("");
    loadJobsTable();
}
 
 
 function loadUsersTable() {
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/AdminUsersServlet",
        method: "GET",
        success: function (data) {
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
            $("#usersTable").DataTable({ pageLength: 10 });
        }
    });
}
 
 
 

function loadRecruitersTable() {
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/AdminRecruitersServlet",
        method: "GET",
        success: function (data) {
            const tbody = $("#recruitersTableBody");
            tbody.empty();
 
            if (!data.recruiters || data.recruiters.length === 0) {
                tbody.append("<tr><td colspan='8' class='text-center'>No recruiters found</td></tr>");
                return;
            }
 
            data.recruiters.forEach(r => {
                tbody.append(`
                    <tr>
                        <td>${r.recruiterId}</td>
                        <td>${r.companyName}</td>
                        <td>${r.contactName}</td>
                        <td>${r.email}</td>
                        <td>${r.phone}</td>
                        <td>${r.jobsPosted}</td>
                        <td>${r.status}</td>
                        <td><button class="btn btn-sm btn-info">View</button></td>
                    </tr>
                `);
            });
 
            if ($.fn.DataTable.isDataTable("#recruitersTable")) {
                $("#recruitersTable").DataTable().destroy();
            }
            $("#recruitersTable").DataTable({ pageLength: 10 });
        }
    });
}
 
 
 

function loadAdminsTable() {
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/AdminAdminsServlet",
        method: "GET",
        success: function (data) {
            const tbody = $("#adminsTableBody");
            tbody.empty();
 
            if (!data.admins || data.admins.length === 0) {
                tbody.append("<tr><td colspan='7' class='text-center'>No admins found</td></tr>");
                return;
            }
 
            data.admins.forEach(a => {
                tbody.append(`
                    <tr>
                        <td>${a.adminId}</td>
                        <td>${a.fullName}</td>
                        <td>${a.email}</td>
                        <td>${a.role}</td>
                        <td>${a.lastLogin}</td>
                        <td>${a.status}</td>
                        <td><button class="btn btn-sm btn-info">View</button></td>
                    </tr>
                `);
            });
 
            if ($.fn.DataTable.isDataTable("#adminsTable")) {
                $("#adminsTable").DataTable().destroy();
            }
            $("#adminsTable").DataTable({ pageLength: 10 });
        }
    });
}
 
 
 

function loadApplicationsTable() {
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/AdminApplicationsServlet",
        method: "GET",
        success: function (data) {
            const tbody = $("#applicationsTableBody");
            tbody.empty();
 
            if (!data.applications || data.applications.length === 0) {
                tbody.append("<tr><td colspan='7' class='text-center'>No applications found</td></tr>");
                return;
            }
 
            data.applications.forEach(app => {
                tbody.append(`
                    <tr>
                        <td>${app.applicationId}</td>
                        <td>${app.jobTitle}</td>
                        <td>${app.applicantName}</td>
                        <td>${app.recruiterName}</td>
                        <td>${app.appliedDate}</td>
                        <td>${app.status}</td>
                        <td><button class="btn btn-sm btn-primary">View</button></td>
                    </tr>
                `);
            });
 
            if ($.fn.DataTable.isDataTable("#applicationsTable")) {
                $("#applicationsTable").DataTable().destroy();
            }
            $("#applicationsTable").DataTable({ pageLength: 10 });
        }
    });
}
 
 

function loadApplicationsOverview(period) {
    $.ajax({
        url: "/JOB_APPLICATION_SYSTEM/AdminApplicationsServlet",
        method: "GET",
        data: { period: period || "week" },
 
        success: function (data) {
 
            const body = $("#applicationsTableBody");
            body.empty();
 
            if (!data.applications || data.applications.length === 0) {
                body.append('<tr><td colspan="7" class="text-center">No applications found</td></tr>');
            } else {
                data.applications.forEach(a => {
                    body.append(`
                        <tr>
                          <td>${a.applicationId}</td>
                          <td>${escapeHtml(a.jobTitle)}</td>
                          <td>${escapeHtml(a.applicantName)}</td>
                          <td>${escapeHtml(a.recruiterName)}</td>
                          <td>${a.appliedDate}</td>
                          <td>${escapeHtml(a.status || "-")}</td>
                          <td><button class="btn btn-sm btn-outline-primary">View</button></td>
                        </tr>
                    `);
                });
            }
 
 
   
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
                console.warn("Flot not loaded, Chart skipped:", e);
                $("#applicationsChart").text("Chart unavailable");
            }
        },
 
        error: function (xhr) {
            console.error(xhr.responseText || xhr.statusText);
        }
    });
}
 
 

function escapeHtml(s) {
    return (s == null ? "" : String(s)).replace(/[&<>"']/g, c => (
        { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
}
 