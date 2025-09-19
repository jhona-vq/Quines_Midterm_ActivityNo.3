// Medical Dashboard JavaScript

// Global data storage
let doctors = [
    { id: 1, name: "Dr. Andrew", qualification: "Surgeon", rating: 5, description: "And excellence partiality estimating terminated day everything.", image: "/images/andrew.png" },
    { id: 2, name: "Dr. Brown", qualification: "Oncologist", rating: 5, description: "And excellence partiality estimating terminated day everything.", image: "/images/brown.png" },
    { id: 3, name: "Dr. Shaun", qualification: "Surgeon", rating: 5, description: "And excellence partiality estimating terminated day everything.", image: "/images/shaun.png" },
];

let comments = [
    { id: 1, title: "My best pick so far", description: "Warrant present garrets limited cordial in inquiry to. Supported me sweetness behaviour shameless excellent so arranging.", rating: 5, commenterName: "Paul" },
    { id: 2, title: "Never this amazed", description: "Warrant present garrets limited cordial in inquiry to. Supported me sweetness behaviour shameless excellent so arranging.", rating: 5, commenterName: "Julian Vidal" },
    { id: 3, title: "Thank you!", description: "Warrant present garrets limited cordial in inquiry to. Supported me sweetness behaviour shameless excellent so arranging.", rating: 5, commenterName: "Fabian Vidal" }
];

let stats = [
    { label: "Stat 1", value: "25,356", description: "Patients Served" },
    { label: "Stat 2", value: "6,050", description: "Consultations this week" },
    { label: "Stat 3", value: "21", description: "Locations" },
    { label: "Stat 4", value: "95%", description: "Success Rate" }
];

let steps = [
    { number: "01", title: "Create Account", description: "Latter person am secure of estate ger" },
    { number: "02", title: "Search Doctor", description: "Latter person am secure of estate ger" },
    { number: "03", title: "Schedule Appo", description: "Latter person am secure of estate ger" },
    { number: "04", title: "Start Consultati", description: "Latter person am secure of estate ger" }
];

let currentEditingDoctor = null;
let currentEditingComment = null;

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    setupImageUploads();
    renderDoctorsTable();
    renderCommentsTable();
    showSection('hero');
});

// Navigation functionality
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            showSection(section);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function showSection(sectionName) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionName + '-section');
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// Image upload functionality
function setupImageUploads() {
    const heroImageUpload = document.getElementById('hero-image-upload');
    const aboutImageUpload = document.getElementById('about-image-upload');
    const doctorImageUpload = document.getElementById('doctor-image-upload');
    
    heroImageUpload.addEventListener('change', function(e) {
        handleImageUpload(e, 'hero-image-preview');
    });
    
    aboutImageUpload.addEventListener('change', function(e) {
        handleImageUpload(e, 'about-image-preview');
    });
    
    if (doctorImageUpload) {
        doctorImageUpload.addEventListener('change', function(e) {
            handleImageUpload(e, 'doctor-image-preview');
        });
    }
}

function handleImageUpload(event, previewId) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById(previewId);
            if (preview) {
                preview.src = e.target.result;
            }
        };
        reader.readAsDataURL(file);
    }
}

// Hero section functions
function updateHero() {
    const description = document.getElementById('hero-description').value;
    alert('Hero section updated successfully!');
    console.log('Hero updated:', { description });
}

// About section functions
function updateAbout() {
    const description = document.getElementById('about-description').value;
    alert('About Us section updated successfully!');
    console.log('About Us updated:', { description });
}

// Stats section functions
function updateStat(index) {
    const valueInput = document.querySelector(`[data-stat="${index}"][data-field="value"]`);
    const descInput = document.querySelector(`[data-stat="${index}"][data-field="description"]`);
    
    if (valueInput && descInput) {
        stats[index].value = valueInput.value;
        stats[index].description = descInput.value;
        alert(`Stat ${index + 1} updated successfully!`);
        console.log('Stat updated:', stats[index]);
    }
}

// Steps section functions
function updateStep(index) {
    const titleInput = document.querySelector(`[data-step="${index}"][data-field="title"]`);
    const descInput = document.querySelector(`[data-step="${index}"][data-field="description"]`);
    
    if (titleInput && descInput) {
        steps[index].title = titleInput.value;
        steps[index].description = descInput.value;
        alert(`Step ${index + 1} updated successfully!`);
        console.log('Step updated:', steps[index]);
    }
}

// Star rating display
function createStarRating(rating) {
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        starsHtml += `<span class="star ${i <= rating ? '' : 'empty'}">★</span>`;
    }
    return `<div class="star-rating">${starsHtml}</div>`;
}

// Doctors table functions
function renderDoctorsTable() {
    const tbody = document.getElementById('doctors-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    doctors.forEach(doctor => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${doctor.id}</td>
            <td>
               <img src="${doctor.image}" alt="${doctor.name}" class="doctor-image" width="80" height="80">
            </td>
            <td><strong>${doctor.name}</strong></td>
            <td>${doctor.qualification}</td>
            <td>${createStarRating(doctor.rating)}</td>
            <td><span class="text-truncate">${doctor.description}</span></td>
            <td>
                <div class="table-actions">
                    <button class="btn btn-primary btn-sm" onclick="editDoctor(${doctor.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteDoctor(${doctor.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    updateDoctorsPagination();
}

function openAddDoctorModal() {
    currentEditingDoctor = null;
    document.getElementById('doctor-modal-title').textContent = 'Add New Doctor';
    document.getElementById('doctor-name').value = '';
    document.getElementById('doctor-qualification').value = '';
    document.getElementById('doctor-rating').value = '5';
    document.getElementById('doctor-description').value = '';
    document.getElementById('doctor-submit-btn').textContent = 'Update';
    showModal('doctor-modal');
}

function editDoctor(id) {
    const doctor = doctors.find(d => d.id === id);
    if (!doctor) return;
    
    currentEditingDoctor = doctor;
    document.getElementById('doctor-modal-title').textContent = `Edit ${doctor.name}`;
    document.getElementById('doctor-name').value = doctor.name;
    document.getElementById('doctor-qualification').value = doctor.qualification;
    document.getElementById('doctor-rating').value = doctor.rating;
    document.getElementById('doctor-description').value = doctor.description;
    document.getElementById('doctor-submit-btn').textContent = 'Update';
    showModal('doctor-modal');
}

function deleteDoctor(id) {
    if (confirm('Are you sure you want to delete this doctor?')) {
        doctors = doctors.filter(d => d.id !== id);
        renderDoctorsTable();
        alert('Doctor deleted successfully!');
    }
}

function submitDoctor() {
    const name = document.getElementById('doctor-name').value;
    const qualification = document.getElementById('doctor-qualification').value;
    const rating = parseInt(document.getElementById('doctor-rating').value);
    const description = document.getElementById('doctor-description').value;
    
    if (!name || !qualification || !description) {
        alert('Please fill in all required fields');
        return;
    }
    
    if (currentEditingDoctor) {
        // Edit existing doctor
        currentEditingDoctor.name = name;
        currentEditingDoctor.qualification = qualification;
        currentEditingDoctor.rating = rating;
        currentEditingDoctor.description = description;
        alert('Doctor updated successfully!');
    } else {
        // Add new doctor
        const newId = Math.max(0, ...doctors.map(d => d.id)) + 1;
        const newDoctor = {
            id: newId,
            name,
            qualification,
            rating,
            description,
            image: '/placeholder.svg'
        };
        doctors.push(newDoctor);
        alert('Doctor added successfully!');
    }
    
    renderDoctorsTable();
    closeDoctorModal();
}

function closeDoctorModal() {
    hideModal('doctor-modal');
    currentEditingDoctor = null;
}

function updateDoctorsPagination() {
    const info = document.getElementById('doctors-pagination-info');
    if (info) {
        info.textContent = `Showing 1 to ${doctors.length} of ${doctors.length} entries`;
    }
}

// Comments table functions
function renderCommentsTable() {
    const tbody = document.getElementById('comments-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    comments.forEach(comment => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${comment.id}</td>
            <td><strong>${comment.title}</strong></td>
            <td><span class="text-truncate">${comment.description}</span></td>
            <td>${createStarRating(comment.rating)}</td>
            <td>${comment.commenterName}</td>
            <td>
                <div class="table-actions">
                    <button class="btn btn-primary btn-sm" onclick="editComment(${comment.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteComment(${comment.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    updateCommentsPagination();
}

function openAddCommentModal() {
    currentEditingComment = null;
    document.getElementById('comment-modal-title').textContent = 'Add New Comment';
    document.getElementById('comment-name').value = '';
    document.getElementById('comment-title').value = '';
    document.getElementById('comment-description').value = '';
    document.getElementById('comment-rating').value = '5';
    document.getElementById('comment-submit-btn').textContent = 'Update Comment';
    showModal('comment-modal');
}

function editComment(id) {
    const comment = comments.find(c => c.id === id);
    if (!comment) return;
    
    currentEditingComment = comment;
    document.getElementById('comment-modal-title').textContent = `Edit Comment of ${comment.commenterName}`;
    document.getElementById('comment-name').value = comment.commenterName;
    document.getElementById('comment-title').value = comment.title;
    document.getElementById('comment-description').value = comment.description;
    document.getElementById('comment-rating').value = comment.rating;
    document.getElementById('comment-submit-btn').textContent = 'Update Comment';
    showModal('comment-modal');
}

function deleteComment(id) {
    if (confirm('Are you sure you want to delete this comment?')) {
        comments = comments.filter(c => c.id !== id);
        renderCommentsTable();
        alert('Comment deleted successfully!');
    }
}

function submitComment() {
    const name = document.getElementById('comment-name').value;
    const title = document.getElementById('comment-title').value;
    const description = document.getElementById('comment-description').value;
    const rating = parseInt(document.getElementById('comment-rating').value);
    
    if (!name || !title || !description) {
        alert('Please fill in all required fields');
        return;
    }
    
    if (currentEditingComment) {
        // Edit existing comment
        currentEditingComment.commenterName = name;
        currentEditingComment.title = title;
        currentEditingComment.description = description;
        currentEditingComment.rating = rating;
        alert('Comment updated successfully!');
    } else {
        // Add new comment
        const newId = Math.max(0, ...comments.map(c => c.id)) + 1;
        const newComment = {
            id: newId,
            title,
            description,
            rating,
            commenterName: name
        };
        comments.push(newComment);
        alert('Comment added successfully!');
    }
    
    renderCommentsTable();
    closeCommentModal();
}

function closeCommentModal() {
    hideModal('comment-modal');
    currentEditingComment = null;
}

function updateCommentsPagination() {
    const info = document.getElementById('comments-pagination-info');
    if (info) {
        info.textContent = `Showing 1 to ${comments.length} of ${comments.length} entries`;
    }
}

// Modal utility functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        hideModal(e.target.id);
    }
});

// Search functionality
document.getElementById('doctors-search')?.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredDoctors = doctors.filter(doctor => 
        doctor.name.toLowerCase().includes(searchTerm) ||
        doctor.qualification.toLowerCase().includes(searchTerm) ||
        doctor.description.toLowerCase().includes(searchTerm)
    );
    renderFilteredDoctorsTable(filteredDoctors);
});

document.getElementById('comments-search')?.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredComments = comments.filter(comment => 
        comment.title.toLowerCase().includes(searchTerm) ||
        comment.description.toLowerCase().includes(searchTerm) ||
        comment.commenterName.toLowerCase().includes(searchTerm)
    );
    renderFilteredCommentsTable(filteredComments);
});

function renderFilteredDoctorsTable(filteredDoctors) {
    const tbody = document.getElementById('doctors-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    filteredDoctors.forEach(doctor => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${doctor.id}</td>
            <td>
              <img class="doctor-image" src="${doctor.image}" alt="${doctor.name}">
            </td>
            <td><strong>${doctor.name}</strong></td>
            <td>${doctor.qualification}</td>
            <td>${createStarRating(doctor.rating)}</td>
            <td><span class="text-truncate">${doctor.description}</span></td>
            <td>
                <div class="table-actions">
                    <button class="btn btn-primary btn-sm" onclick="editDoctor(${doctor.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteDoctor(${doctor.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function renderFilteredCommentsTable(filteredComments) {
    const tbody = document.getElementById('comments-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    filteredComments.forEach(comment => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${comment.id}</td>
            <td><strong>${comment.title}</strong></td>
            <td><span class="text-truncate">${comment.description}</span></td>
            <td>${createStarRating(comment.rating)}</td>
            <td>${comment.commenterName}</td>
            <td>
                <div class="table-actions">
                    <button class="btn btn-primary btn-sm" onclick="editComment(${comment.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteComment(${comment.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Close modals with Escape key
    if (e.key === 'Escape') {
        const activeModal = document.querySelector('.modal.active');
        if (activeModal) {
            hideModal(activeModal.id);
        }
    }
});

// Initialize tooltips and other interactive elements
function initializeInteractiveElements() {
    // Add hover effects to buttons and links
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-1px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Call initialization functions
document.addEventListener('DOMContentLoaded', function() {
    initializeInteractiveElements();
});

// Export functions for global access (if needed)
window.showSection = showSection;
window.updateHero = updateHero;
window.updateAbout = updateAbout;
window.updateStat = updateStat;
window.updateStep = updateStep;
window.openAddDoctorModal = openAddDoctorModal;
window.editDoctor = editDoctor;
window.deleteDoctor = deleteDoctor;
window.submitDoctor = submitDoctor;
window.closeDoctorModal = closeDoctorModal;
window.openAddCommentModal = openAddCommentModal;
window.editComment = editComment;
window.deleteComment = deleteComment;
window.submitComment = submitComment;
window.closeCommentModal = closeCommentModal;