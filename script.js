// Data for products
const clasicas = [
    { name: "La Chorrillana de Siempre", prices: [{ people: 2, price: "12.000" }, { people: 4, price: "17.000" }, { people: 6, price: "24.000" }] },
    { name: "La Pichanguita", prices: [{ people: 2, price: "12.000" }, { people: 4, price: "17.000" }, { people: 6, price: "24.000" }] },
    { name: "Un Pollito a la Crema", prices: [{ people: 2, price: "12.000" }, { people: 4, price: "17.000" }, { people: 6, price: "24.000" }] },
    { name: "Un Pincho Especial", prices: [{ people: 2, price: "12.000" }, { people: 4, price: "17.000" }, { people: 6, price: "24.000" }] }
];

const especiales = [
    { name: "La Chorri con Crema", prices: [{ people: 2, price: "14.000" }, { people: 4, price: "20.000" }, { people: 6, price: "30.000" }] },
    { name: "Un Pollito con Huevito", prices: [{ people: 2, price: "14.000" }, { people: 4, price: "20.000" }, { people: 6, price: "30.000" }] }
];

const extras = [
    { name: "Vacuno extra", price: "2.500" },
    { name: "Pollo extra", price: "2.000" },
    { name: "Cerdo extra", price: "2.000" },
    { name: "Longaniza extra", price: "1.500" },
    { name: "Salchichas vienesas", price: "1.000" },
    { name: "Champiñones", price: "1.500" },
    { name: "Cebolla caramelizada", price: "1.200" },
    { name: "Maíz", price: "1.000" },
    { name: "Tomate", price: "1.000" },
    { name: "Pepinillos", price: "1.000" },
    { name: "Aceitunas", price: "1.000" },
    { name: "Huevo frito o cocido", price: "1.000" },
    { name: "Crema de leche extra", price: "1.000" }
];

// Helper function to create a product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    const productName = document.createElement('h3');
    productName.textContent = product.name;

    const pricesHTML = product.prices.map(p => {
        return `<p class="prices">${p.people} personas: $${p.price}</p>`;
    }).join("");

    const btn = document.createElement('button');
    btn.textContent = 'Pedir por WhatsApp';
    btn.onclick = () => {
        const message = `Hola, quiero pedir: ${product.name} (Porción para ${product.prices[0].people} personas, precio: $${product.prices[0].price})`;
        const phoneNumber = '+56948164985';
        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
    };

    card.innerHTML = `${productName.outerHTML}${pricesHTML}`;
    card.appendChild(btn);

    return card;
}

// Helper function to create an extra item list element
function createExtraListItem(extra) {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${extra.name}</strong> <span class="extra-price">$${extra.price}</span>`;
    return li;
}

// Function to render all products and extras
function renderMenu() {
    const clasicasContainer = document.getElementById('clasicas');
    const especialesContainer = document.getElementById('especiales');
    const extrasContainer = document.getElementById('extras');

    clasicas.forEach(product => {
        clasicasContainer.appendChild(createProductCard(product));
    });

    especiales.forEach(product => {
        especialesContainer.appendChild(createProductCard(product));
    });

    extras.forEach(extra => {
        extrasContainer.appendChild(createExtraListItem(extra));
    });
}

// Event listener for the scroll-to-top button
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Initial call to render the menu when the page loads
document.addEventListener('DOMContentLoaded', renderMenu);
/* script fin script */