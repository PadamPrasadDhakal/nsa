// ===== NAVIGATION FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    if (navLinks) {
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
          navLinks.classList.remove('active');
        });
      });
    }
  }
});

// ===== VIEW ALL FUNCTIONALITY =====
function viewAll(section) {
  console.log(`View All clicked for: ${section}`);
}

// ===== JOBS PAGE FUNCTIONALITY =====

// Sample job data
const jobsData = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'Tech StartUp',
    location: 'Seoul',
    date: 'May 1, 2024',
    description: 'We are looking for an experienced frontend developer to join our growing team.',
    category: 'tech',
    type: 'full-time',
    icon: '<i class="fas fa-code"></i>'
  },
  {
    id: 2,
    title: 'Restaurant Manager',
    company: 'Seoul Bistro',
    location: 'Gangnam',
    date: 'May 2, 2024',
    description: 'Managing a high-end restaurant in the heart of Seoul. Experience required.',
    category: 'food',
    type: 'full-time',
    icon: '<i class="fas fa-utensils"></i>'
  },
  {
    id: 3,
    title: 'Tutor - English & Math',
    company: 'Education Plus',
    location: 'Jongno',
    date: 'May 3, 2024',
    description: 'Part-time tutoring position for high school students.',
    category: 'education',
    type: 'part-time',
    icon: '<i class="fas fa-graduation-cap"></i>'
  },
  {
    id: 4,
    title: 'Content Writer',
    company: 'Digital Media Co',
    location: 'Remote',
    date: 'May 4, 2024',
    description: 'Create engaging content for our blog and social media channels.',
    category: 'tech',
    type: 'freelance',
    icon: '<i class="fas fa-pen-fancy"></i>'
  },
  {
    id: 5,
    title: 'Graphic Designer',
    company: 'Design Studio',
    location: 'Hongdae',
    date: 'May 5, 2024',
    description: 'Design marketing materials and brand assets for various clients.',
    category: 'tech',
    type: 'part-time',
    icon: '<i class="fas fa-palette"></i>'
  },
  {
    id: 6,
    title: 'Sales Executive',
    company: 'Enterprise Solutions',
    location: 'Seoul',
    date: 'May 6, 2024',
    description: 'Exciting opportunity to join our sales team and grow your career.',
    category: 'business',
    type: 'full-time',
    icon: '<i class="fas fa-chart-line"></i>'
  }
];

// Initialize jobs page
function initJobsPage() {
  const searchBtn = document.querySelector('.btn-search-jobs');
  const postJobBtn = document.querySelector('.btn-post-job');
  const postJobForm = document.querySelector('.post-job-form');

  if (searchBtn) {
    searchBtn.addEventListener('click', filterJobs);
  }

  if (postJobBtn) {
    postJobBtn.addEventListener('click', handlePostJob);
  }

  // Render initial jobs
  renderJobs(jobsData);
}

// Render jobs to the page
function renderJobs(jobs) {
  const jobListings = document.querySelector('.job-listings');
  if (!jobListings) return;

  const jobHTML = jobs.map(job => {
    const typeClass = job.type.replace('-', '-');
    return `
      <div class="job-card">
        <div class="job-card-header">
          <div class="job-icon">${job.icon}</div>
          <div class="job-card-title">
            <h3>${job.title}</h3>
            <p>${job.company}</p>
          </div>
        </div>
        <div class="job-card-meta">
          <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
          <span><i class="fas fa-calendar-alt"></i> ${job.date}</span>
        </div>
        <div class="job-card-description">
          ${job.description}
        </div>
        <a class="view-details-link" onclick="viewJobDetails(${job.id})">View Details →</a>
      </div>
    `;
  }).join('');

  // Clear existing and add filtered jobs
  const existingJobs = jobListings.querySelectorAll('.job-card');
  existingJobs.forEach(card => card.remove());

  const container = document.createElement('div');
  container.innerHTML = jobHTML;
  jobListings.appendChild(container);
}

// Filter jobs based on criteria
function filterJobs() {
  const searchInput = document.querySelector('.search-bar');
  const jobTypeCheckboxes = document.querySelectorAll('input[name="jobType"]:checked');
  const locationSelect = document.querySelector('select[name="location"]');
  const categorySelect = document.querySelector('select[name="category"]');

  const searchTerm = searchInput.value.toLowerCase();
  const selectedTypes = Array.from(jobTypeCheckboxes).map(cb => cb.value);
  const selectedLocation = locationSelect.value;
  const selectedCategory = categorySelect.value;

  const filtered = jobsData.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm) || 
                          job.company.toLowerCase().includes(searchTerm);
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
    const matchesLocation = !selectedLocation || job.location.toLowerCase().includes(selectedLocation.toLowerCase());
    const matchesCategory = !selectedCategory || job.category === selectedCategory;

    return matchesSearch && matchesType && matchesLocation && matchesCategory;
  });

  renderJobs(filtered);
}

// View job details
function viewJobDetails(jobId) {
  const job = jobsData.find(j => j.id === jobId);
  alert(`Job: ${job.title}\n\nCompany: ${job.company}\nLocation: ${job.location}\n\nDescription:\n${job.description}`);
}

// Handle post job form submission
function handlePostJob(e) {
  const form = document.querySelector('.post-job-form');
  if (!form) return;

  const jobTitle = form.querySelector('input[name="jobTitle"]').value.trim();
  const company = form.querySelector('input[name="company"]').value.trim();
  const location = form.querySelector('input[name="location"]').value.trim();
  const description = form.querySelector('textarea[name="description"]').value.trim();

  if (!jobTitle || !company || !location || !description) {
    alert('Please fill in all required fields');
    return;
  }

  alert(`Job Posted Successfully!\n\nTitle: ${jobTitle}\nCompany: ${company}\nLocation: ${location}`);
  form.reset();
}

// ===== REGISTRATION PAGE FUNCTIONALITY =====

function initRegistrationPage() {
  const form = document.querySelector('.register-form');
  const createBtn = document.querySelector('.btn-create-account');
  const passwordInputs = document.querySelectorAll('input[type="password"]');
  const termsCheckbox = document.querySelector('input[name="terms"]');

  if (passwordInputs) {
    passwordInputs.forEach(input => {
      // Find the toggle button for this password field
      const toggleBtn = input.parentElement.querySelector('.toggle-eye');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
          togglePasswordVisibility(input);
        });
      }
    });
  }

  if (createBtn) {
    createBtn.addEventListener('click', handleRegistration);
  }

  if (termsCheckbox) {
    termsCheckbox.addEventListener('change', function() {
      if (createBtn) {
        createBtn.disabled = !this.checked;
      }
    });
  }
}

function togglePasswordVisibility(input) {
  if (input.type === 'password') {
    input.type = 'text';
    input.parentElement.querySelector('.toggle-eye i').classList.remove('fa-eye');
    input.parentElement.querySelector('.toggle-eye i').classList.add('fa-eye-slash');
  } else {
    input.type = 'password';
    input.parentElement.querySelector('.toggle-eye i').classList.remove('fa-eye-slash');
    input.parentElement.querySelector('.toggle-eye i').classList.add('fa-eye');
  }
}

function handleRegistration(e) {
  const form = document.querySelector('.register-form');
  if (!form) return;

  const fullName = form.querySelector('input[name="fullName"]').value.trim();
  const email = form.querySelector('input[name="email"]').value.trim();
  const password = form.querySelector('input[name="password"]').value;
  const confirmPassword = form.querySelector('input[name="confirmPassword"]').value;
  const phone = form.querySelector('input[name="phone"]').value.trim();
  const terms = form.querySelector('input[name="terms"]').checked;

  let isValid = true;
  const errors = [];

  // Validation
  if (!fullName) {
    errors.push('Full Name is required');
    isValid = false;
  }

  if (!email || !validateEmail(email)) {
    errors.push('Valid email is required');
    isValid = false;
  }

  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters');
    isValid = false;
  }

  if (password !== confirmPassword) {
    errors.push('Passwords do not match');
    isValid = false;
  }

  if (!phone) {
    errors.push('Phone number is required');
    isValid = false;
  }

  if (!terms) {
    errors.push('You must accept the terms and conditions');
    isValid = false;
  }

  if (!isValid) {
    alert('Registration failed:\n\n' + errors.join('\n'));
    return;
  }

  alert(`Registration Successful!\n\nWelcome, ${fullName}!\nA confirmation email has been sent to ${email}`);
  form.reset();
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
  const page = document.body.getAttribute('data-page');
  
  if (page === 'jobs') {
    initJobsPage();
  } else if (page === 'register') {
    initRegistrationPage();
  }

  // Add event listeners to "View All" buttons
  const viewAllButtons = document.querySelectorAll('.view-all-link');
  viewAllButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.getAttribute('data-section');
      viewAll(section);
    });
  });

  // Add click handlers for navigation buttons
  const loginBtn = document.querySelector('.btn-login');
  const registerBtn = document.querySelector('.btn-register');

  if (loginBtn) {
    loginBtn.addEventListener('click', function() {
      // Could navigate to login page or show modal
      console.log('Login button clicked');
    });
  }

  if (registerBtn) {
    registerBtn.addEventListener('click', function() {
      window.location.href = 'register.html';
    });
  }

  // Join NSA button
  const joinNsaBtn = document.querySelector('.btn-join-nsa');
  if (joinNsaBtn) {
    joinNsaBtn.addEventListener('click', function() {
      window.location.href = 'register.html';
    });
  }

  // View Events button
  const viewEventsBtn = document.querySelector('.btn-view-events');
  if (viewEventsBtn) {
    viewEventsBtn.addEventListener('click', function() {
      window.location.href = 'events.html';
    });
  }
});

// ===== EVENTS PAGE FUNCTIONALITY =====

const eventsData = [
  {
    id: 1,
    title: 'Spring Festival Celebration',
    date: 'May 15, 2024',
    time: '10:00 AM - 6:00 PM',
    location: 'Seoul Park',
    type: 'cultural',
    description: 'Join us for our grand Spring Festival with traditional Nepali performances, food, and cultural exhibitions.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    title: 'Basketball Tournament',
    date: 'May 20, 2024',
    time: '2:00 PM - 8:00 PM',
    location: 'Gangnam Sports Complex',
    type: 'sports',
    description: 'Friendly basketball match among NSA members. All levels welcome!',
    image: 'https://images.unsplash.com/photo-1546519638-68711109d298?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    title: 'Career Development Workshop',
    date: 'May 25, 2024',
    time: '3:00 PM - 5:00 PM',
    location: 'University Hall',
    type: 'educational',
    description: 'Learn resume building, interview tips, and career planning strategies from industry experts.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    title: 'Movie Night & Social Gathering',
    date: 'May 28, 2024',
    time: '6:00 PM - 9:00 PM',
    location: 'Hongdae Cinema',
    type: 'social',
    description: 'Enjoy a Nepali movie night with fellow members. Light snacks will be provided.',
    image: 'https://images.unsplash.com/photo-1489599849228-ed2dc6a6c17b?w=400&h=300&fit=crop'
  },
  {
    id: 5,
    title: 'Web Development Workshop',
    date: 'June 1, 2024',
    time: '1:00 PM - 4:00 PM',
    location: 'Remote',
    type: 'workshop',
    description: 'Learn modern web development with HTML, CSS, and JavaScript. Hands-on coding session.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop'
  },
  {
    id: 6,
    title: 'Cultural Exchange Program',
    date: 'June 5, 2024',
    time: '4:00 PM - 7:00 PM',
    location: 'International Center',
    type: 'cultural',
    description: 'Exchange stories and experiences with Korean students and other international communities.',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop'
  }
];

function initEventsPage() {
  renderEvents(eventsData);
  renderUpcomingEvents();
  setupEventModal();
  setupNewsletterForm();
  setupProposalButton();
}

function renderEvents(events) {
  const grid = document.getElementById('eventsGrid');
  if (!grid) return;

  grid.innerHTML = events.map(event => `
    <div class="event-card" onclick="showEventDetails(${event.id})">
      <div class="event-card-image">
        <img src="${event.image}" alt="${event.title}">
        <div class="event-date-badge">${new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
      </div>
      <div class="event-card-body">
        <span class="event-card-tag">${event.type.charAt(0).toUpperCase() + event.type.slice(1)}</span>
        <h3 class="event-card-title">${event.title}</h3>
        <div class="event-card-meta">
          <div><i class="fas fa-clock"></i> ${event.time}</div>
          <div><i class="fas fa-map-marker-alt"></i> ${event.location}</div>
        </div>
        <button class="event-card-btn">View Details</button>
      </div>
    </div>
  `).join('');
}

function filterEvents() {
  const search = document.getElementById('eventSearch').value.toLowerCase();
  const types = Array.from(document.querySelectorAll('input[name="eventType"]:checked')).map(cb => cb.value);
  const location = document.getElementById('eventLocation').value.toLowerCase();

  const filtered = eventsData.filter(event => {
    const matchSearch = event.title.toLowerCase().includes(search) || event.description.toLowerCase().includes(search);
    const matchType = types.length === 0 || types.includes('all') || types.includes(event.type);
    const matchLocation = !location || event.location.toLowerCase().includes(location);

    return matchSearch && matchType && matchLocation;
  });

  renderEvents(filtered);
}

function clearEventFilters() {
  document.getElementById('eventSearch').value = '';
  document.getElementById('eventDate').value = '';
  document.getElementById('eventLocation').value = '';
  document.querySelectorAll('input[name="eventType"]').forEach(cb => cb.checked = false);
  document.querySelector('input[value="all"]').checked = true;
  renderEvents(eventsData);
}

function renderUpcomingEvents() {
  const upcomingList = document.getElementById('upcomingList');
  if (!upcomingList) return;

  const upcoming = eventsData.slice(0, 3);
  upcomingList.innerHTML = upcoming.map(event => `
    <div class="upcoming-item" onclick="showEventDetails(${event.id})">
      <div class="upcoming-item-title">${event.title}</div>
      <div class="upcoming-item-date"><i class="fas fa-calendar"></i> ${event.date}</div>
    </div>
  `).join('');
}

function showEventDetails(eventId) {
  const event = eventsData.find(e => e.id === eventId);
  if (!event) return;

  const modalBody = document.getElementById('modalBody');
  modalBody.innerHTML = `
    <img src="${event.image}" alt="${event.title}" style="width: 100%; border-radius: 10px; margin-bottom: 1.5rem; max-height: 300px; object-fit: cover;">
    <h2 style="color: var(--primary-red); margin-bottom: 1rem;">${event.title}</h2>
    <p style="color: var(--text-light); margin-bottom: 1.5rem; line-height: 1.6;">${event.description}</p>
    
    <div style="background: #f9f9f9; padding: 1.5rem; border-radius: 10px; margin-bottom: 1.5rem;">
      <h3 style="color: var(--primary-red); margin-bottom: 1rem; font-size: 1.1rem;">Event Details</h3>
      <div style="display: grid; gap: 0.75rem; font-size: 0.95rem;">
        <div><strong><i class="fas fa-calendar"></i> Date:</strong> ${event.date}</div>
        <div><strong><i class="fas fa-clock"></i> Time:</strong> ${event.time}</div>
        <div><strong><i class="fas fa-map-marker-alt"></i> Location:</strong> ${event.location}</div>
        <div><strong><i class="fas fa-tag"></i> Type:</strong> ${event.type.charAt(0).toUpperCase() + event.type.slice(1)}</div>
      </div>
    </div>
    
    <button class="event-card-btn" style="width: 100%; padding: 0.9rem;" onclick="registerForEvent(${event.id})">Register Now</button>
  `;

  document.getElementById('eventModal').classList.add('show');
}

function setupEventModal() {
  const modal = document.getElementById('eventModal');
  const closeBtn = document.querySelector('.close');

  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      modal.classList.remove('show');
    });
  }

  window.addEventListener('click', function(event) {
    if (event.target === modal) {
      modal.classList.remove('show');
    }
  });
}

function registerForEvent(eventId) {
  const event = eventsData.find(e => e.id === eventId);
  alert(`You have successfully registered for "${event.title}"!\n\nCheck your email for confirmation details.`);
  document.getElementById('eventModal').classList.remove('show');
}

function setupProposalButton() {
  const proposalBtn = document.querySelector('.btn-propose-event');
  if (proposalBtn) {
    proposalBtn.addEventListener('click', function() {
      alert('Event proposal submission form coming soon!\n\nEmail us at: events@nsa-korea.org');
    });
  }
}

function setupNewsletterForm() {
  const form = document.querySelector('.newsletter-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      alert(`Thank you for subscribing!\nWe'll send updates to: ${email}`);
      form.reset();
    });
  }
}

// ===== ANNOUNCEMENTS PAGE FUNCTIONALITY =====

const announcementsData = [
  {
    id: 1,
    title: 'Spring Semester Registration Opens',
    category: 'academic',
    icon: '<i class="fas fa-graduation-cap"></i>',
    description: 'Course registration for spring semester is now open. Please visit the university portal to register for your courses.',
    date: 'May 1, 2024',
    author: 'Admin',
    postedBy: 'admin'
  },
  {
    id: 2,
    title: 'Scholarship Opportunities Available',
    category: 'scholarship',
    icon: '<i class="fas fa-award"></i>',
    description: 'Multiple scholarships are available for Nepali students. Apply now through the NSA office before May 31st.',
    date: 'May 3, 2024',
    author: 'Admin',
    postedBy: 'admin'
  },
  {
    id: 3,
    title: 'NSA General Assembly Meeting',
    category: 'event',
    icon: '<i class="fas fa-bell"></i>',
    description: 'Join us for the annual general assembly meeting where we discuss upcoming events and initiatives.',
    date: 'May 5, 2024',
    author: 'John Doe',
    postedBy: 'user'
  },
  {
    id: 4,
    title: 'Library Hours Extended',
    category: 'notice',
    icon: '<i class="fas fa-info-circle"></i>',
    description: 'University library will now be open until 10 PM on weekdays to support student studying.',
    date: 'May 4, 2024',
    author: 'Admin',
    postedBy: 'admin'
  },
  {
    id: 5,
    title: 'Community Service Volunteer Drive',
    category: 'general',
    icon: '<i class="fas fa-heart"></i>',
    description: 'We are organizing a volunteer day to help local community. If interested, please sign up in the NSA office.',
    date: 'May 2, 2024',
    author: 'Jane Smith',
    postedBy: 'user'
  },
  {
    id: 6,
    title: 'Korean Language Workshop for Beginners',
    category: 'event',
    icon: '<i class="fas fa-language"></i>',
    description: 'Free Korean language workshop for beginner level students. No prior experience required.',
    date: 'April 28, 2024',
    author: 'Admin',
    postedBy: 'admin'
  }
];

const announcementsPerPage = 5;
let currentAnnouncementPage = 1;

function initAnnouncementsPage() {
  renderAnnouncements(announcementsData);
  setupAnnouncementPagination(announcementsData);
}

function renderAnnouncements(announcements) {
  const listContainer = document.getElementById('announcementsList');
  if (!listContainer) return;

  const startIdx = (currentAnnouncementPage - 1) * announcementsPerPage;
  const endIdx = startIdx + announcementsPerPage;
  const pagedAnnouncements = announcements.slice(startIdx, endIdx);

  listContainer.innerHTML = pagedAnnouncements.map(announcement => `
    <div class="announcement-card">
      <div class="announcement-card-icon">${announcement.icon}</div>
      <div class="announcement-card-body">
        <div class="announcement-card-header">
          <h3 class="announcement-card-title">${announcement.title}</h3>
          <span class="announcement-card-tag">${announcement.category.charAt(0).toUpperCase() + announcement.category.slice(1)}</span>
        </div>
        <p class="announcement-card-description">${announcement.description}</p>
        <div class="announcement-card-meta">
          <div class="announcement-card-meta-item">
            <i class="fas fa-calendar"></i>
            <span>${announcement.date}</span>
          </div>
          <div class="announcement-card-meta-item">
            <i class="fas fa-user"></i>
            <span>${announcement.author}</span>
          </div>
        </div>
        <button class="announcement-card-btn" onclick="viewAnnouncementDetails(${announcement.id})">View Details</button>
      </div>
    </div>
  `).join('');

  setupAnnouncementPagination(announcements);
}

function filterAnnouncements() {
  const search = document.getElementById('announcementSearch').value.toLowerCase();
  const categories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
  const postedBy = document.querySelector('input[name="postedBy"]:checked').value;

  const filtered = announcementsData.filter(announcement => {
    const matchSearch = announcement.title.toLowerCase().includes(search) || announcement.description.toLowerCase().includes(search);
    const matchCategory = categories.length === 0 || categories.includes('all') || categories.includes(announcement.category);
    const matchPostedBy = !postedBy || announcement.postedBy === postedBy;

    return matchSearch && matchCategory && matchPostedBy;
  });

  currentAnnouncementPage = 1;
  renderAnnouncements(filtered);
}

function clearAnnouncementFilters() {
  document.getElementById('announcementSearch').value = '';
  document.getElementById('announcementDate').value = '';
  document.querySelectorAll('input[name="category"]').forEach(cb => cb.checked = false);
  document.querySelector('input[value="all"]').checked = true;
  document.querySelectorAll('input[name="postedBy"]').forEach(rb => rb.checked = false);
  document.querySelector('input[value=""]').checked = true;
  currentAnnouncementPage = 1;
  renderAnnouncements(announcementsData);
}

function setupAnnouncementPagination(announcements) {
  const paginationContainer = document.getElementById('announcementsPagination');
  if (!paginationContainer) return;

  const totalPages = Math.ceil(announcements.length / announcementsPerPage);
  const maxVisiblePages = 5;
  let startPage = Math.max(1, currentAnnouncementPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage < maxVisiblePages - 1) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  let paginationHTML = '';

  if (currentAnnouncementPage > 1) {
    paginationHTML += `<button onclick="goToAnnouncementPage(${currentAnnouncementPage - 1})">← Previous</button>`;
  }

  for (let i = startPage; i <= endPage; i++) {
    if (i === currentAnnouncementPage) {
      paginationHTML += `<span class="active">${i}</span>`;
    } else {
      paginationHTML += `<button onclick="goToAnnouncementPage(${i})">${i}</button>`;
    }
  }

  if (currentAnnouncementPage < totalPages) {
    paginationHTML += `<button onclick="goToAnnouncementPage(${currentAnnouncementPage + 1})">Next →</button>`;
  }

  paginationContainer.innerHTML = paginationHTML;
}

function goToAnnouncementPage(page) {
  currentAnnouncementPage = page;
  filterAnnouncements();
  window.scrollTo(0, 0);
}

function viewAnnouncementDetails(announcementId) {
  const announcement = announcementsData.find(a => a.id === announcementId);
  alert(`${announcement.title}\n\n${announcement.description}\n\nPosted by: ${announcement.author}\nDate: ${announcement.date}`);
}

// ===== FINAL INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
  const page = document.body.getAttribute('data-page');
  
  if (page === 'events') {
    initEventsPage();
  } else if (page === 'announcements') {
    initAnnouncementsPage();
  }
});