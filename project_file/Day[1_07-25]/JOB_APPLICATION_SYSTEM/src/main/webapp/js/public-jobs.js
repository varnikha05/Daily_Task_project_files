let currentPage = 1;
const limit = 10;
let totalJobs = 0;
let totalPages = 0;
let isLoading = false;

document.addEventListener('DOMContentLoaded', function() {
  loadJobs();
  loadStats(); // Load homepage stats

  // Next button functionality
  document.getElementById('pj-next').addEventListener('click', function(e) {
    e.preventDefault();
    if (currentPage < totalPages && !isLoading) {
      currentPage++;
      loadJobs();
    }
  });

  // Previous button functionality
  document.getElementById('pj-prev').addEventListener('click', function(e) {
    e.preventDefault();
    if (currentPage > 1 && !isLoading) {
      currentPage--;
      loadJobs();
    }
  });

  // Search button functionality
  document.getElementById('searchBtn').addEventListener('click', function(e) {
    e.preventDefault();
    currentPage = 1;
    loadJobs();
  });

  // Allow Enter key to trigger search
  document.getElementById('searchTitle').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      currentPage = 1;
      loadJobs();
    }
  });
});

function loadStats() {
  fetch('/JOB_APPLICATION_SYSTEM/PublicStatsServlet')
    .then(response => response.json())
    .then(data => {
      const elements = document.querySelectorAll('.number');
      elements.forEach(el => {
        const caption = el.parentNode.parentNode.querySelector('.caption');
        if (caption) {
          const text = caption.textContent.trim();
          if (text === 'Candidates') el.textContent = data.totalCandidates;
          if (text === 'Jobs Posted') el.textContent = data.totalJobs;
          if (text === 'Jobs Filled') el.textContent = data.jobsFilled;
          if (text === 'Companies') el.textContent = data.totalCompanies;
        }
      });
    })
    .catch(err => console.error('Stats error:', err));
}

function loadJobs() {
  if (isLoading) return;

  isLoading = true;
  showLoading();

  const title = document.getElementById('searchTitle').value.trim() || "";
  const locationSelect = document.getElementById('searchLocation');
  const location = locationSelect && locationSelect.value ? locationSelect.value : "";
  const jobTypeSelect = document.getElementById('searchJobType');
  const jobType = jobTypeSelect && jobTypeSelect.value ? jobTypeSelect.value : "";

  const params = new URLSearchParams({
    limit: limit,
    page: currentPage,
    title: title,
    location: location,
    jobType: jobType
  });

  fetch(`/JOB_APPLICATION_SYSTEM/PublicJobsServlet?${params.toString()}`)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      totalJobs = data.totalJobs || 0;
      totalPages = Math.ceil(totalJobs / limit);
      renderJobs(data.jobs || []);
      updatePagination();
      updateJobCounter();
    })
    .catch(err => {
      console.error('Error loading jobs:', err);
      showError();
    })
    .finally(() => {
      isLoading = false;
    });
}

function showLoading() {
  const list = document.getElementById('publicJobsList');
  list.innerHTML = `
    <li class="text-center py-5" id="publicJobsLoading">
      <div class="spinner-border text-primary" role="status">
        <span class="sr-only">Loading...</span>
      </div>
      <p class="mt-3 mb-0 text-muted">Loading jobs...</p>
    </li>
  `;
}

function showError() {
  const list = document.getElementById('publicJobsList');
  list.innerHTML = `
    <li class="text-center py-4">
      <div class="alert alert-danger">
        <h5>Error Loading Jobs</h5>
        <p>Unable to load jobs at the moment. Please try again later.</p>
        <button class="btn btn-outline-danger btn-sm" onclick="loadJobs()">Retry</button>
      </div>
    </li>
  `;
}

function renderJobs(jobs) {
  const list = document.getElementById('publicJobsList');

  if (!jobs || jobs.length === 0) {
    list.innerHTML = `
      <li class="text-center py-5">
        <div class="text-muted">
          <i class="icon-briefcase" style="font-size: 3rem; opacity: 0.3;"></i>
          <h5 class="mt-3">No jobs found</h5>
          <p>Try adjusting your search criteria or check back later for new opportunities.</p>
        </div>
      </li>
    `;
    return;
  }

  list.innerHTML = '';

  jobs.forEach(job => {
    const li = document.createElement('li');
    li.className = 'job-listing d-block d-sm-flex pb-3 pb-sm-0 align-items-center';

    const salaryDisplay = job.salary ? `₹${job.salary} LPA` : 'Salary not disclosed';
    const jobType = job.jobType || 'Full Time';

    li.innerHTML = `
      <div class="job-listing-about d-sm-flex custom-width w-100 justify-content-between mx-4" 
           style="background: #ffffff; border: 1px solid #dee2e6; border-radius: 8px; padding: 25px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.08);">
        <div class="job-listing-position" style="flex: 1; margin-right: 30px; min-width: 0;">
          <h3 style="margin: 0 0 12px 0; font-size: 1.25rem; font-weight: 600; color: #333; line-height: 1.4; word-wrap: break-word;">
            <a href="/JOB_APPLICATION_SYSTEM/job-details.html?id=${job.jobId}" 
               style="text-decoration: none; color: #333; display: block;">
               ${job.title}
            </a>
          </h3>
          <div style="margin-bottom: 15px; clear: both;">
            <span style="color: #666; font-size: 1rem; font-weight: 500; display: block;">
              ${job.companyName || 'Company Name'}
            </span>
          </div>
          <div style="margin-bottom: 12px; clear: both;">
            <div style="display: inline-block; margin-right: 25px; color: #888; font-size: 0.9rem;">
              <i class="icon-room" style="margin-right: 6px; font-size: 0.85rem;"></i>
              ${job.location || 'Location not specified'}
            </div>
            <div style="display: inline-block; margin-right: 20px; color: #28a745; font-weight: 600; font-size: 0.95rem;">
              ${salaryDisplay}
            </div>
          </div>
          <div style="clear: both;">
            <span style="background: #f8f9fa; color: #6c757d; padding: 6px 12px; border-radius: 15px; font-size: 0.8rem; font-weight: 500; border: 1px solid #e9ecef; display: inline-block;">
              ${jobType}
            </span>
          </div>
        </div>
        <div class="job-listing-meta" style="display: flex; align-items: center; flex-shrink: 0; margin-left: 15px;">
          <button onclick="window.location.href='/JOB_APPLICATION_SYSTEM/job-details.html?id=${job.jobId}'" 
                  style="background: #28a745; color: white; border: none; border-radius: 4px; font-size: 0.85rem; padding: 8px 16px; cursor: pointer; font-weight: normal;">
             Apply Now
          </button>
        </div>
      </div>
    `;

    list.appendChild(li);
  });
}

function updatePagination() {
  const start = totalJobs > 0 ? (currentPage - 1) * limit + 1 : 0;
  const end = Math.min(currentPage * limit, totalJobs);
  const pageInfo = totalJobs > 0 ? `Showing ${start}-${end} of ${totalJobs} jobs` : 'No jobs found';

  document.querySelector('.page-info').textContent = pageInfo;

  const prevBtn = document.getElementById('pj-prev');
  const nextBtn = document.getElementById('pj-next');

  prevBtn.classList.toggle('disabled', currentPage <= 1);
  nextBtn.classList.toggle('disabled', currentPage >= totalPages || totalJobs === 0);

  updatePaginationNumbers();
}

function updatePaginationNumbers() {
  const paginationDiv = document.querySelector('.custom-pagination .d-inline-block');
  if (!paginationDiv) return;

  paginationDiv.innerHTML = '';

  if (totalPages <= 1) {
    const pageLink = document.createElement('a');
    pageLink.href = '#';
    pageLink.textContent = '1';
    pageLink.className = 'active';
    paginationDiv.appendChild(pageLink);
    return;
  }

  const maxVisiblePages = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage < maxVisiblePages - 1) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    const pageLink = document.createElement('a');
    pageLink.href = '#';
    pageLink.textContent = i;
    pageLink.className = i === currentPage ? 'active' : '';
    pageLink.addEventListener('click', function(e) {
      e.preventDefault();
      if (i !== currentPage && !isLoading) {
        currentPage = i;
        loadJobs();
      }
    });
    paginationDiv.appendChild(pageLink);
  }
}

function updateJobCounter() {
  const counterElement = document.getElementById('jobsPostedCounter');
  if (counterElement) {
    counterElement.setAttribute('data-number', totalJobs);
    counterElement.textContent = totalJobs;
  }

  const headingElement = document.getElementById('jobCountHeading');
  if (headingElement) {
    headingElement.textContent = totalJobs > 0 ? `Latest Jobs (${totalJobs} available)` : 'Latest Jobs';
  }
}
