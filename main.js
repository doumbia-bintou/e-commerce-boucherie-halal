// Configuration
const WHATSAPP_NUMBER = "33612345678"; // À remplacer par le vrai numéro WhatsApp
const SPICES = [
    "Cumin", "Curry", "Curcuma", "Gingembre", "Poivre",
    "Thym", "Aneth", "Romarin", "Herbes de Provence"
];

// Données des produits
const PRODUCTS = {
    "Viandes principales": [
        { name: "Poulet", hasCuts: true },
        { name: "Pintade", hasCuts: false },
        { name: "Dinde", hasCuts: true },
        { name: "Canard", hasCuts: false },
        { name: "Mouton", hasCuts: false },
        { name: "Agneau", hasCuts: false },
        { name: "Veau", hasCuts: false },
        { name: "Lapin", hasCuts: false }
    ],
    "Produits spécifiques": [
        { name: "Gésier", hasCuts: false },
        { name: "Tripes", hasCuts: false },
        { name: "Viande hachée", hasCuts: false },
        { name: "Saucisson de poulet", hasCuts: false }
    ]
};

const CUTS = ["Escalopes", "Cuisses", "Ailes"];

// Images des produits (URLs en ligne - images spécifiques à chaque viande)
// Images réelles de viandes depuis Unsplash, Pexels et Pixabay
const PRODUCT_IMAGES = {
    "Poulet": "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop&q=80",
    "Pintade": "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop&q=80",
    "Dinde": "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop&q=80",
    "Canard": "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop&q=80",
    "Mouton": "https://images.pexels.com/photos/361184/asparagus-steak-veal-chop-veal-361184.jpeg?w=400&h=300&fit=crop&auto=compress",
    "Agneau": "https://images.pexels.com/photos/361184/asparagus-steak-veal-chop-veal-361184.jpeg?w=400&h=300&fit=crop&auto=compress",
    "Veau": "https://images.pexels.com/photos/361184/asparagus-steak-veal-chop-veal-361184.jpeg?w=400&h=300&fit=crop&auto=compress",
    "Lapin": "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop&q=80",
    "Gésier": "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop&q=80",
    "Tripes": "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop&q=80",
    "Viande hachée": "https://images.pexels.com/photos/361184/asparagus-steak-veal-chop-veal-361184.jpeg?w=400&h=300&fit=crop&auto=compress",
    "Saucisson de poulet": "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop&q=80"
};

// Prix par kg en FCFA (Franc CFA - Côte d'Ivoire)
const PRODUCT_PRICES = {
    "Poulet": 2500,
    "Pintade": 3500,
    "Dinde": 3000,
    "Canard": 3500,
    "Mouton": 5000,
    "Agneau": 6000,
    "Veau": 5500,
    "Lapin": 3500,
    "Gésier": 2000,
    "Tripes": 2000,
    "Viande hachée": 3500,
    "Saucisson de poulet": 3000
};

// Panier
let cart = [];

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    updateCartDisplay();
});

// Rendu du catalogue
function renderCatalog() {
    const catalogEl = document.getElementById('catalog');
    catalogEl.innerHTML = '';

    Object.entries(PRODUCTS).forEach(([category, products]) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'product-category';
        
        const categoryTitle = document.createElement('h2');
        categoryTitle.className = 'category-title';
        categoryTitle.textContent = category;
        categoryDiv.appendChild(categoryTitle);

        products.forEach(product => {
            const productDiv = createProductElement(product);
            categoryDiv.appendChild(productDiv);
        });

        catalogEl.appendChild(categoryDiv);
    });
}

// Création d'un élément produit
function createProductElement(product) {
    const div = document.createElement('div');
    div.className = 'product-item';
    div.dataset.productName = product.name;

    // Image du produit
    const imageEl = document.createElement('img');
    imageEl.className = 'product-image';
    imageEl.src = PRODUCT_IMAGES[product.name] || "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop";
    imageEl.alt = product.name;
    imageEl.loading = "lazy";
    div.appendChild(imageEl);

    // Nom du produit
    const nameEl = document.createElement('div');
    nameEl.className = 'product-name';
    nameEl.textContent = product.name;
    div.appendChild(nameEl);

    // Prix du produit
    const priceEl = document.createElement('div');
    priceEl.className = 'product-price';
    const price = PRODUCT_PRICES[product.name] || 0;
    priceEl.textContent = `${price.toLocaleString('fr-FR')} FCFA/kg`;
    div.appendChild(priceEl);

    // Variantes (découpes et marinade)
    if (product.hasCuts) {
        const variantsDiv = document.createElement('div');
        variantsDiv.className = 'product-variants';

        // Sélection de la découpe
        const cutGroup = createVariantGroup('Découpe', CUTS, 'cut');
        variantsDiv.appendChild(cutGroup);

        // Sélection mariné/non mariné
        const marinadeGroup = createVariantGroup('Préparation', ['Non mariné', 'Mariné'], 'marinade');
        variantsDiv.appendChild(marinadeGroup);

        // Sélection des épices (masquée par défaut)
        const spiceGroup = createSpiceSelection();
        variantsDiv.appendChild(spiceGroup);

        div.appendChild(variantsDiv);
    }

    // Contrôle de quantité
    const qtyControl = createQuantityControl();
    div.appendChild(qtyControl);

    // Bouton ajouter au panier
    const addBtn = document.createElement('button');
    addBtn.className = 'add-to-cart-btn';
    addBtn.textContent = 'Ajouter au panier';
    addBtn.addEventListener('click', () => addToCart(product, div));
    div.appendChild(addBtn);

    return div;
}

// Création d'un groupe de variantes
function createVariantGroup(label, options, type) {
    const group = document.createElement('div');
    group.className = 'variant-group';
    group.dataset.type = type;

    const labelEl = document.createElement('span');
    labelEl.className = 'variant-label';
    labelEl.textContent = label + ' :';
    group.appendChild(labelEl);

    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'variant-options';

    options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'variant-btn';
        btn.textContent = option;
        btn.dataset.value = option;
        if (index === 0) {
            btn.classList.add('selected');
        }
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            // Désélectionner les autres
            optionsDiv.querySelectorAll('.variant-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            
            // Si "Non mariné" est sélectionné, masquer les épices
            if (type === 'marinade' && option === 'Non mariné') {
                const productItem = btn.closest('.product-item');
                const spiceSelection = productItem.querySelector('.spice-selection');
                if (spiceSelection) {
                    spiceSelection.classList.add('hidden');
                    // Réinitialiser les épices sélectionnées
                    spiceSelection.querySelectorAll('.spice-checkbox').forEach(cb => cb.checked = false);
                }
            } else if (type === 'marinade' && option === 'Mariné') {
                const productItem = btn.closest('.product-item');
                const spiceSelection = productItem.querySelector('.spice-selection');
                if (spiceSelection) {
                    spiceSelection.classList.remove('hidden');
                }
            }
        });
        optionsDiv.appendChild(btn);
    });

    group.appendChild(optionsDiv);
    return group;
}

// Création de la sélection d'épices
function createSpiceSelection() {
    const div = document.createElement('div');
    div.className = 'spice-selection hidden';

    const label = document.createElement('span');
    label.className = 'spice-label';
    label.textContent = 'Épices (plusieurs choix possibles) :';
    div.appendChild(label);

    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'spice-options';

    SPICES.forEach(spice => {
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'spice-checkbox';
        checkbox.id = `spice-${spice}`;
        checkbox.value = spice;

        const tag = document.createElement('label');
        tag.className = 'spice-tag';
        tag.htmlFor = `spice-${spice}`;
        tag.textContent = spice;

        optionsDiv.appendChild(checkbox);
        optionsDiv.appendChild(tag);
    });

    div.appendChild(optionsDiv);
    return div;
}

// Création du contrôle de quantité
function createQuantityControl() {
    const div = document.createElement('div');
    div.className = 'quantity-control';

    const label = document.createElement('span');
    label.className = 'quantity-label';
    label.textContent = 'Quantité (kg) :';
    div.appendChild(label);

    const buttonsDiv = document.createElement('div');
    buttonsDiv.className = 'quantity-buttons';

    const minusBtn = document.createElement('button');
    minusBtn.className = 'qty-btn';
    minusBtn.textContent = '−';
    minusBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const valueEl = e.target.closest('.quantity-control').querySelector('.qty-value');
        let value = parseFloat(valueEl.textContent) || 0.5;
        if (value > 0.5) {
            value -= 0.5;
            valueEl.textContent = value.toFixed(1);
        }
    });
    buttonsDiv.appendChild(minusBtn);

    const valueEl = document.createElement('span');
    valueEl.className = 'qty-value';
    valueEl.textContent = '0.5';
    buttonsDiv.appendChild(valueEl);

    const plusBtn = document.createElement('button');
    plusBtn.className = 'qty-btn';
    plusBtn.textContent = '+';
    plusBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const valueEl = e.target.closest('.quantity-control').querySelector('.qty-value');
        let value = parseFloat(valueEl.textContent) || 0.5;
        value += 0.5;
        valueEl.textContent = value.toFixed(1);
    });
    buttonsDiv.appendChild(plusBtn);

    div.appendChild(buttonsDiv);
    return div;
}

// Ajout au panier
function addToCart(product, productElement) {
    const productName = product.name;
    let cut = null;
    let marinade = null;
    let spices = [];

    // Récupérer les sélections
    if (product.hasCuts) {
        const cutBtn = productElement.querySelector('.variant-group[data-type="cut"] .variant-btn.selected');
        if (cutBtn) cut = cutBtn.dataset.value;

        const marinadeBtn = productElement.querySelector('.variant-group[data-type="marinade"] .variant-btn.selected');
        if (marinadeBtn) marinade = marinadeBtn.dataset.value;

        if (marinade === 'Mariné') {
            const spiceCheckboxes = productElement.querySelectorAll('.spice-checkbox:checked');
            spices = Array.from(spiceCheckboxes).map(cb => cb.value);
        }
    }

    const qtyValue = productElement.querySelector('.qty-value');
    const quantity = parseFloat(qtyValue.textContent) || 0.5;
    const price = PRODUCT_PRICES[productName] || 0;
    const totalPrice = (quantity * price).toFixed(0);

    // Créer l'item du panier
    const cartItem = {
        id: Date.now() + Math.random(),
        name: productName,
        cut: cut,
        marinade: marinade,
        spices: spices,
        quantity: quantity,
        pricePerKg: price,
        totalPrice: parseFloat(totalPrice)
    };

    cart.push(cartItem);
    updateCartDisplay();
    
    // Feedback visuel
    const addBtn = productElement.querySelector('.add-to-cart-btn');
    const originalText = addBtn.textContent;
    addBtn.textContent = '✓ Ajouté !';
    addBtn.style.background = 'var(--success-color)';
    setTimeout(() => {
        addBtn.textContent = originalText;
        addBtn.style.background = '';
    }, 1500);
}

// Mise à jour de l'affichage du panier
function updateCartDisplay() {
    const cartContent = document.getElementById('cartContent');
    const cartCount = document.getElementById('cartCount');
    const whatsappBtn = document.getElementById('whatsappBtn');

    const totalKg = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalKg > 0 ? `${totalKg.toFixed(1)} kg` : '0';

    if (cart.length === 0) {
        cartContent.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
        whatsappBtn.disabled = true;
    } else {
        cartContent.innerHTML = '';
        cart.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.dataset.itemId = item.id;

            const infoDiv = document.createElement('div');
            infoDiv.className = 'cart-item-info';

            const nameEl = document.createElement('div');
            nameEl.className = 'cart-item-name';
            nameEl.textContent = item.name;
            infoDiv.appendChild(nameEl);

            const detailsEl = document.createElement('div');
            detailsEl.className = 'cart-item-details';
            let details = [];
            if (item.cut) details.push(`Découpe: ${item.cut}`);
            if (item.marinade) {
                details.push(`Préparation: ${item.marinade}`);
                if (item.marinade === 'Mariné' && item.spices.length > 0) {
                    details.push(`Épices: ${item.spices.join(', ')}`);
                }
            }
            detailsEl.textContent = details.join(' • ') || 'Produit standard';
            infoDiv.appendChild(detailsEl);

            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'cart-item-actions';

            const qtyEl = document.createElement('div');
            qtyEl.className = 'cart-item-qty';
            qtyEl.textContent = `${item.quantity} kg`;
            actionsDiv.appendChild(qtyEl);

            const priceEl = document.createElement('div');
            priceEl.className = 'cart-item-price';
            priceEl.textContent = `${item.totalPrice.toLocaleString('fr-FR')} FCFA`;
            actionsDiv.appendChild(priceEl);

            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove-item-btn';
            removeBtn.textContent = 'Supprimer';
            removeBtn.addEventListener('click', () => removeFromCart(item.id));
            actionsDiv.appendChild(removeBtn);

            itemDiv.appendChild(infoDiv);
            itemDiv.appendChild(actionsDiv);
            cartContent.appendChild(itemDiv);
        });

        // Afficher le total
        const totalDiv = document.createElement('div');
        totalDiv.className = 'cart-total';
        const totalAmount = cart.reduce((sum, item) => sum + item.totalPrice, 0);
        totalDiv.innerHTML = `<strong>Total: ${totalAmount.toLocaleString('fr-FR')} FCFA</strong>`;
        cartContent.appendChild(totalDiv);

        whatsappBtn.disabled = false;
    }
}

// Suppression du panier
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
}

// Génération du message WhatsApp
function generateWhatsAppMessage() {
    let message = "Bonjour, je souhaite passer une commande :\n\n";
    
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name}`;
        if (item.cut) {
            message += ` - ${item.cut}`;
        }
        if (item.marinade) {
            message += ` (${item.marinade}`;
            if (item.marinade === 'Mariné' && item.spices.length > 0) {
                message += ` : ${item.spices.join(', ')})`;
            } else {
                message += ')';
            }
        }
        message += ` - Quantité: ${item.quantity} kg - Prix: ${item.totalPrice.toLocaleString('fr-FR')} FCFA\n`;
    });
    
    const totalAmount = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    message += `\nTotal: ${totalAmount.toLocaleString('fr-FR')} FCFA`;

    message += "\nMerci !";
    return encodeURIComponent(message);
}

// Gestion du bouton WhatsApp
document.getElementById('whatsappBtn').addEventListener('click', () => {
    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');
});

