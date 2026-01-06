// 1. DATABASE: Store your properties here
console.log("Salia Homes Script Connected!");
const listings = {
    airbnbs: [
        { id: 1, title: "Coastal Getaway", location: "Diani Beach", price: "8,500", img: "kili 4.avif" },
        { id: 2, title: "Modern City Apartment", location: "Nairobi", price: "6,000", img: "kili 2.avif" },
        { id: 3, title: "Mountain Retreat", location: "Nanyuki", price: "7,200", img: "nan.avif" }
    ],
    sales: [
        { id: 4, title: "3 Bedroom Family Home", location: "Kiambu", price: "15M", img: "kil 7.jpg" },
        { id: 5, title: "Prime Residential Plot", location: "Machakos", price: "3.5M", img: "kili .jpeg" },
        { id: 6, title: "Luxury Villa", location: "Coast", price: "38M", img: "kil 9.jpg" }
    ]
};

// 2. RENDER ENGINE: Function to display cards
function displayProperties() {
    const airbnbContainer = document.getElementById('airbnb-grid');
    const salesContainer = document.getElementById('sales-grid');

    // Generate Airbnb Cards
    airbnbContainer.innerHTML = listings.airbnbs.map(item => `
        <div class="card">
            <img src="${item.img}" alt="${item.title}" loading="lazy">
            <div class="card-body">
                <h4>${item.title}</h4>
                <p><i class="fas fa-location-dot"></i> ${item.location}</p>
                <span>KES ${item.price} / night</span>
                <a href="https://wa.me/254717758661?text=I want to book ${item.title}" class="btn primary">Book Now</a>
            </div>
        </div>
    `).join('');

    // Generate Sales Cards
    salesContainer.innerHTML = listings.sales.map(item => `
        <div class="card">
            <img src="${item.img}" alt="${item.title}" loading="lazy">
            <div class="card-body">
                <h4>${item.title}</h4>
                <p><i class="fas fa-location-dot"></i> ${item.location}</p>
                <span>KES ${item.price}</span>
                <a href="https://wa.me/254717758661?text=Inquiry for ${item.title}" class="btn secondary">Inquire Now</a>
            </div>
        </div>
    `).join('');
}

// 3. INTERACTIVITY: Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Run display function when page loads
window.onload = displayProperties;