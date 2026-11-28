/**
 * DriveXpert Academy - Instructor Management System
 */

let instructors = [
    {
        id: 'INS-001',
        name: 'Mr. Sunil Perera',
        role: 'Heavy Vehicles Instructor',
        category: 'Practical',
        expert: 'Heavy Vehicles',
        language: 'Sinhala, English',
        experience: '15 Years',
        status: 'Active',
        img: 'images/driving-school-instructor-portrait-handsome-african-giving-thumb-up-44334318.webp'
    },
    {
        id: 'INS-002',
        name: 'Mrs. Deepani Silva',
        role: 'Female Auto Instructor',
        category: ' Practical',
        expert: 'Cars & Light Vehicles',
        language: 'Sinhala',
        experience: '08 Years',
        status: 'Active',
        img: 'images/images (2).jpg'
    },
    {
        id: 'INS-003',
        name: 'Mr. Rohan Gunawardena',
        role: 'Motorbike Specialist',
        category: 'Practical',
        expert: 'Standard Bikes',
        language: 'Sinhala, Tamil',
        experience: '10 Years',
        status: 'Active',
        img: 'images/men 1.jpg'
    },
    {
        id: 'INS-004',
        name: 'Mr. Kasun Jayawardena',
        role: 'Light Vehicle Instructor',
        category: 'Practical',
        expert: 'Three-Wheel Specialist',
        language: 'Sinhala',
        experience: '05 Years',
        status: 'Active',
        img: 'images/images.jpg'
    },
    {
        id: 'INS-005',
        name: 'Mr. Amal De Silva',
        role: 'Light Vehicle Instructor',
        category: 'Practical',
        expert: 'Van Specialist',
        language: 'Sinhala',
        experience: '08 Years',
        status: 'Active',
        img: 'images/download.jpg'
    },
    {
        id: 'INS-006',
        name: 'Mr. Dinesh Kumara',
        role: 'Light Vehicle Theory Instructor',
        category: 'Theory ',
        expert: 'Light Vehicle Theory',
        language: 'Sinhala, English',
        experience: '12 Years',
        status: 'Active',
        img: 'images/has.jpg'
    },
    {
        id: 'INS-007',
        name: 'Mrs. Nimal Perera',
        role: 'Heavy Vehicles Theory Instructor',
        category: 'Theory',
        expert: 'Heavy Vehicles Theory',
        language: 'Sinhala, English',
        experience: '08 Years',
        status: 'Active',
        img: 'images/mpv.jpg'
    }
];

document.addEventListener("DOMContentLoaded", () => {
    renderInstructorGrid();
    updateStats();
});

function updateStats() {
    // Html id connect
    const totalCountEl = document.getElementById('totalCount');
    const activeCountEl = document.getElementById('activeCount');

    if(totalCountEl) totalCountEl.textContent = instructors.length;
    if(activeCountEl) activeCountEl.textContent = instructors.filter(i => i.status === 'Active').length;
}

function renderInstructorGrid() {
    const grid = document.getElementById('instructorGrid');
    if (!grid) return;

    grid.innerHTML = instructors.map(ins => `
        <div class="instructor-card" style="background: #1a1f2e; border-radius: 20px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; min-height: 540px; box-shadow: 0 10px 30px rgba(0,0,0,0.4);">
            <!-- Image Section -->
            <div style="width: 100%; height: 250px; overflow: hidden;">
                <img src="${ins.img}" alt="${ins.name}" style="width: 100%; height: 100%; object-fit: cover;"
                     onerror="this.src='https://via.placeholder.com/400x300?text=Instructor+Photo'">
            </div>

            <!-- Info Section -->
            <div style="padding: 25px; flex-grow: 1; display: flex; flex-direction: column;">
                <h3 style="margin: 0; font-size: 1.4rem; color: #ffffff; font-family: 'Syne', sans-serif;">${ins.name}</h3>
                <p style="color: #4285f4; font-weight: bold; margin: 5px 0 15px 0; font-size: 0.9rem; text-transform: uppercase;">${ins.role}</p>

                <div style="background: rgba(0,0,0,0.3); padding: 15px; border-radius: 12px; margin-bottom: auto;">
                    <p style="color: #94a3b8; font-size: 0.85rem; margin: 0; display: flex; align-items: center; gap: 8px;">
                        <span>📚</span> Category: <b style="color: #ffffff;">${ins.category}</b>
                    </p>
                    <p style="color: #94a3b8; font-size: 0.85rem; margin: 10px 0 0 0; display: flex; align-items: center; gap: 8px;">
                        <span>🎓</span> Expert: <b style="color: #ffffff;">${ins.expert}</b>
                    </p>
                    <p style="color: #94a3b8; font-size: 0.85rem; margin: 10px 0 0 0; display: flex; align-items: center; gap: 8px;">
                        <span>🗣️</span> Languages: ${ins.language}
                    </p>
                </div>
            </div>

            <!-- Footer Section -->
            <div style="background: #131722; padding: 20px; border-top: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; flex-direction: column;">
                    <span style="color: #94a3b8; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px;">Experience</span>
                    <span style="color: #ffffff; font-size: 1.3rem; font-weight: 800; font-family: 'Syne', sans-serif;">${ins.experience}</span>
                </div>

                <!-- Status Tag Style (From image_76dfd4.png) -->
                <div style="background: rgba(34, 197, 94, 0.1); color: #22c55e; padding: 8px 16px; border-radius: 50px; font-size: 0.8rem; font-weight: 800; border: 1px solid rgba(34, 197, 94, 0.2); text-transform: uppercase; letter-spacing: 1px;">
                    ${ins.status}
                </div>
            </div>
        </div>
    `).join('');
}