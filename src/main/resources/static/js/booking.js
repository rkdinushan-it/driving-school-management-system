/**
 * DriveXpert Academy - Vehicle Fleet Management System
 * Layout: Fixed Footer with Price
 */

 <!-- Vechicle Details -->
let vehicles = [
    {
        id: 'VEH-001',
        make: 'Van',
        model: 'Manual Training',
        plate: 'WP CAS-1234',
        type: 'Manual',
        status: 'Available',
        price: '11,500',
        img: 'images/van.jpg'
    },
    {
        id: 'VEH-002',
        make: 'Car',
        model: 'Auto Training',
        plate: 'WP CBT-5678',
        type: 'Auto',
        status: 'Available',
        price: '12,500',
        img: 'images/wagon r.jpg'
    },
    {
        id: 'VEH-003',
        make: 'Motorcycle',
        model: 'Standard',
        plate: 'BCZ-9900',
        type: 'Bike',
        status: 'Available',
        price: '5,500',
        img: 'images/images (3).jpg'
    },
    {
        id: 'VEH-004',
        make: 'Three Wheel',
        model: 'Manual',
        plate: 'BCZ-9901',
        type: 'Three-Wheel',
        status: 'Available',
        price: '8,000',
        img: 'images/images (4).jpg'
    },
    {
        id: 'VEH-005',
        make: 'Bus',
        model: 'Heavy Vehicle Training',
        plate: 'NC-8855',
        type: 'Heavy',
        status: 'Available',
        price: '25,000',
        img: 'images/102f107be369e8c46cb450be5f76fa88.jpg'
    },
    {
        id: 'VEH-006',
        make: 'Van, Bicycle, Three Wheel',
        model: 'Light Vehicle Training',
        plate: 'NC-8855',
        type: 'Light Vehicle',
        status: 'Available',
        price: '34,000',
        img: 'images/light vehicle.jpg'
    }
];

document.addEventListener("DOMContentLoaded", () => {
    renderVehicleGrid();
    updateStats();
});


function renderVehicleGrid() {
    const grid = document.getElementById('vehicleGrid');
    if (!grid) return;

    grid.innerHTML = vehicles.map(v => `
        <div class="vehicle-card" style="background: #1a1f2e; border-radius: 20px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; min-height: 520px; box-shadow: 0 10px 30px rgba(0,0,0,0.4); transition: transform 0.3s ease;">

            <!-- vehicle picture -->
            <div style="width: 100%; height: 200px; overflow: hidden;">
                <img src="${v.img}" alt="${v.model}" style="width: 100%; height: 100%; object-fit: cover;"
                     onerror="this.src='https://via.placeholder.com/400x200?text=No+Image+Found'">
            </div>

            <!-- Middle detail section -->
            <div style="padding: 20px; flex-grow: 1; display: flex; flex-direction: column;">
                <h3 style="margin: 0; font-size: 1.4rem; color: #ffffff; font-family: 'Syne', sans-serif;">${v.make}</h3>
                <p style="color: #4285f4; font-weight: bold; margin: 5px 0 15px 0; font-size: 0.95rem;">${v.model}</p>

                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 12px; margin-bottom: auto;">
                    <p style="color: #94a3b8; font-size: 0.85rem; margin: 0; display: flex; align-items: center; gap: 8px;">
                        <span>📟</span> Plate: <b style="color: #ffffff;">${v.plate}</b>
                    </p>
                    <p style="color: #94a3b8; font-size: 0.85rem; margin: 8px 0 0 0; display: flex; align-items: center; gap: 8px;">
                        <span>⚙️</span> Type: ${v.type}
                    </p>
                </div>

                <div style="margin-top: 15px;">
                    <span class="status-tag" style="display: inline-block; padding: 5px 15px; border-radius: 50px; font-size: 0.75rem; font-weight: bold; background: rgba(34,197,94,0.1); color: #22c55e; border: 1px solid rgba(34,197,94,0.2);">
                        ${v.status.toUpperCase()}
                    </span>
                </div>
            </div>

            <!-- price Footer  -->
            <div style="background: #131722; padding: 18px 20px; border-top: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; flex-direction: column;">
                    <span style="color: #94a3b8; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px;">Course Fee</span>
                    <span style="color: #ffffff; font-size: 1.3rem; font-weight: 800; font-family: 'Syne', sans-serif;">Rs. ${v.price}</span>
                </div>
                <div style="background: rgba(66, 133, 244, 0.1); padding: 8px; border-radius: 10px;">
                    <span style="font-size: 1.2rem;">📝</span>
                </div>
            </div>
        </div>
    `).join('');
}


function updateStats() {
    const totalEl = document.getElementById('totalEl');
    const availEl = document.getElementById('availEl');

    if (totalEl) totalEl.textContent = vehicles.length;
    if (availEl) {
        availEl.textContent = vehicles.filter(v => v.status === 'Available').length;
    }
}
