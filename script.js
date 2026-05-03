/**
 * REIDOMARTELE_DATA - Configuração e Dados dos Produtos
 */

const WHATSAPP_NUMBER = "5521998106862";
const DISPLAY_PHONE = "(21) 99810-6862";

const products = [
    {
        id: 1,
        name: "Rompedor TE 3000-AVR",
        category: "Rompedores",
        image: "https://productdata.hilti.com/APQ_HC_f2000/L125747.jpg",
        price: "Sob Consulta",
        tag: "O Mais Potente",
        shortDesc: "O rompedor elétrico mais potente do mercado. Substitui compressores de ar com mobilidade total.",
        technicalData: {
            "Energia de impacto único": "68 Joules",
            "Frequência de impacto": "860 impactos/min",
            "Peso (EPTA)": "29.9 kg",
            "Vibração Triaxial": "7 m/s²",
            "Motor": "Brushless",
            "Tipo de Mandril": "HEX 28"
        },
        features: ["Desempenho de demolição comparável a rompedores pneumáticos", "Cabo de alimentação destacável", "Ideal para quebra de asfalto e concreto armado"]
    },
    {
        id: 2,
        name: "Rompedor TE 1000-AVR",
        category: "Rompedores",
        image: "https://productdata.hilti.com/APQ_HC_f2000/L115602.jpg",
        price: "Sob Consulta",
        tag: "Campeão de Vendas",
        shortDesc: "O equilíbrio perfeito entre potência e manuseio. Ideal para demolição de espessura média.",
        technicalData: {
            "Energia de impacto único": "26 Joules",
            "Frequência de impacto": "1950 impactos/min",
            "Peso (EPTA)": "12.5 kg",
            "Vibração Triaxial": "5 m/s²",
            "Motor": "SR (Relutância Comutada)",
            "Tipo de Mandril": "TE-S"
        },
        features: ["Energia de impacto constante", "Sistema de aspiração de pó opcional", "Baixa vibração", "Ideal para remoção de contrapiso"]
    },
    {
        id: 3,
        name: "Rompedor TE 800-AVR",
        category: "Rompedores",
        image: "https://productdata.hilti.com/APQ_HC_f2000/L073240.jpg",
        price: "Sob Consulta",
        tag: "Alta Performance",
        shortDesc: "Projetado especificamente para trabalhos em paredes com sistema Hi-Drive.",
        technicalData: {
            "Energia de impacto único": "21 Joules",
            "Frequência de impacto": "1890 impactos/min",
            "Peso (EPTA)": "10.6 kg",
            "Vibração Triaxial": "8 m/s²",
            "Motor": "Universal",
            "Tipo de Mandril": "TE-S"
        },
        features: ["Controle eletrônico de velocidade", "Formato D-Handle para parede", "Cinzelamento corretivo", "Leve para uso na altura do peito"]
    },
    {
        id: 4,
        name: "Rompedor TE 700-AVR",
        category: "Rompedores",
        image: "https://productdata.hilti.com/APQ_HC_f2000/48739.jpg",
        price: "Sob Consulta",
        tag: null,
        shortDesc: "Melhor relação peso/potência. Ideal para remoção de reboco e azulejos.",
        technicalData: {
            "Energia de impacto único": "11.5 Joules",
            "Frequência de impacto": "2760 impactos/min",
            "Peso (EPTA)": "7.9 kg",
            "Vibração Triaxial": "6.5 m/s²",
            "Motor": "Universal",
            "Tipo de Mandril": "SDS Max"
        },
        features: ["Mandril de troca rápida", "Botão de trava", "Otimizado para acabamento", "Sistema de vedação contra pó"]
    },
    {
        id: 5,
        name: "Martelete TE 500",
        category: "Rompedores",
        image: "https://productdata.hilti.com/APQ_HC_f2000/L125975.jpg",
        price: "Sob Consulta",
        tag: "Acabamento",
        shortDesc: "Compacto e eficiente. A escolha certa para pequenos reparos.",
        technicalData: {
            "Energia de impacto único": "8.5 Joules",
            "Frequência de impacto": "3510 impactos/min",
            "Peso (EPTA)": "6.3 kg",
            "Vibração Triaxial": "6.8 m/s²",
            "Motor": "Universal",
            "Tipo de Mandril": "SDS Max"
        },
        features: ["Design robusto e compacto", "Empunhadura lateral ajustável", "Perfeito para espaços confinados", "Manutenção simplificada"]
    },
    {
        id: 6,
        name: "Martelete Combinado TE 60-22",
        category: "Perfuradores",
        image: "https://productdata.hilti.com/APQ_HC_f2000/L127978.jpg",
        price: "Sob Consulta",
        tag: "Versatilidade",
        shortDesc: "Martelete combinado SDS-Max a bateria. O mais versátil da categoria Nuron.",
        technicalData: {
            "Energia de impacto único": "8.1 Joules",
            "Frequência de impacto": "3300 impactos/min",
            "Peso (EPTA)": "6.3 kg",
            "Rotação": "340 rpm",
            "Plataforma": "Nuron 22V",
            "Tipo de Mandril": "SDS Max",
            "Capacidade de Perfuração": "12mm - 40mm"
        },
        features: ["Sistema AVR de redução de vibração", "Controle de Torque Ativo (ATC)", "Troca rápida de mandril", "Ideal para passagens de tubulação e ancoragens"]
    }
];

// Estado Global
let activeCategory = 'Todos';
let searchTerm = '';
let selectedProduct = null;

// Elementos do DOM
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const categoryButtons = document.querySelectorAll('.cat-btn');
const modal = document.getElementById('product-modal');
const modalContent = document.getElementById('modal-inner-content');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
});

function setupEventListeners() {
    // Busca
    searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        renderProducts();
    });

    // Categorias
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            activeCategory = btn.dataset.category;

            // UI Update
            categoryButtons.forEach(b => b.classList.remove('border-b-2', 'border-[#FFD700]', 'text-black'));
            categoryButtons.forEach(b => b.classList.add('text-gray-600'));
            btn.classList.add('border-b-2', 'border-[#FFD700]', 'text-black');
            btn.classList.remove('text-gray-600');

            renderProducts();
        });
    });

    // Fechar Modal
    window.onclick = (event) => {
        if (event.target == modal) {
            closeModal();
        }
    }
}

function renderProducts() {
    const filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    if (filtered.length === 0) {
        productGrid.innerHTML = `
            <div class="col-span-full text-center py-20 text-gray-400">
                <p class="text-xl font-bold">Nenhum produto encontrado.</p>
                <button onclick="clearFilters()" class="mt-4 text-[#FFD700] underline">Limpar busca</button>
            </div>
        `;
        return;
    }

    productGrid.innerHTML = filtered.map(product => `
        <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 group relative cursor-pointer" onclick="openModal(${product.id})">
            ${product.tag ? `<div class="absolute top-4 left-4 z-10 bg-black text-[#FFD700] text-[10px] font-bold uppercase px-3 py-1 rounded-full">${product.tag}</div>` : ''}
            <div class="h-64 bg-white relative overflow-hidden flex items-center justify-center p-8 border-b border-gray-50">
                <img src="${product.image}" alt="${product.name}" class="object-contain h-full transition-transform duration-500 group-hover:scale-110" />
                <div class="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span class="bg-white text-black px-6 py-2 rounded-full font-bold text-xs uppercase shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Ver Detalhes</span>
                </div>
            </div>
            <div class="p-6">
                <p class="text-xs text-gray-500 font-bold uppercase mb-1">${product.category}</p>
                <h3 class="text-xl font-black text-black uppercase leading-tight mb-4 group-hover:text-[#d4af37] transition-colors">${product.name}</h3>
                <div class="flex items-center justify-between border-t border-gray-100 pt-4">
                    <div class="flex flex-col">
                        <span class="text-[10px] uppercase text-gray-400 font-bold">Diária a partir de</span>
                        <span class="font-bold text-green-600 text-sm">${product.price}</span>
                    </div>
                    <button class="bg-[#FFD700] text-black w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function clearFilters() {
    searchTerm = '';
    activeCategory = 'Todos';
    searchInput.value = '';

    categoryButtons.forEach(b => b.classList.remove('border-b-2', 'border-[#FFD700]', 'text-black'));
    categoryButtons[0].classList.add('border-b-2', 'border-[#FFD700]', 'text-black');

    renderProducts();
}

function openModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const technicalRows = Object.entries(product.technicalData).map(([key, value], index) => `
        <tr class="${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}">
            <td class="py-4 px-6 font-medium text-gray-500 w-1/2 border-b border-gray-100">${key}</td>
            <td class="py-4 px-6 font-bold text-gray-900 border-b border-gray-100">${value}</td>
        </tr>
    `).join('');

    const featureItems = product.features.map(f => `
        <li class="flex items-start gap-3 text-sm text-gray-700">
            <svg class="text-red-600 shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            ${f}
        </li>
    `).join('');

    modalContent.innerHTML = `
        <div class="grid lg:grid-cols-3 gap-12 items-start">
            <div class="lg:col-span-2">
                <div class="bg-white border border-gray-200 rounded-lg p-8 relative mb-8 flex justify-center items-center h-[400px]">
                    ${product.tag ? `<div class="absolute top-4 left-4 bg-[#FFD700] text-black px-3 py-1 text-xs font-bold uppercase rounded-sm">${product.tag}</div>` : ''}
                    <img src="${product.image}" alt="${product.name}" class="object-contain max-h-full" />
                </div>
                <div class="mt-12">
                    <h2 class="text-xl font-bold uppercase text-black mb-6 border-b border-gray-200 pb-2">Dados Técnicos</h2>
                    <div class="overflow-hidden rounded-md border border-gray-200">
                        <table class="w-full text-sm text-left">
                            <tbody>${technicalRows}</tbody>
                        </table>
                    </div>
                </div>
                <div class="mt-12">
                    <h2 class="text-xl font-bold uppercase text-black mb-6 border-b border-gray-200 pb-2">Características</h2>
                    <ul class="grid md:grid-cols-2 gap-4">${featureItems}</ul>
                </div>
            </div>
            <div class="lg:col-span-1">
                <div class="bg-white border border-gray-200 p-6 rounded-lg shadow-lg sticky top-8">
                    <h1 class="text-2xl font-black uppercase text-black mb-2 leading-tight">${product.name}</h1>
                    <p class="text-sm text-gray-500 mb-6 font-medium">${product.shortDesc}</p>
                    <div class="bg-gray-50 p-4 rounded mb-6 border border-gray-100">
                        <span class="block text-xs font-bold text-gray-400 uppercase mb-1">Status</span>
                        <span class="flex items-center gap-2 text-green-600 font-bold text-sm">
                            <div class="w-2 h-2 rounded-full bg-green-600"></div> Disponível para Locação
                        </span>
                    </div>
                    <a href="https://wa.me/${WHATSAPP_NUMBER}?text=Olá, tenho interesse no aluguel do ${product.name}." target="_blank" class="w-full bg-[#FFD700] hover:bg-[#e6c200] text-black font-black uppercase py-4 rounded text-sm transition-colors flex items-center justify-center gap-2 mb-4 shadow-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> 
                        Solicitar Orçamento
                    </a>
                    <div class="mt-6 border-t border-gray-100 pt-6">
                        <div class="flex items-center gap-3 text-xs text-gray-500 mb-2">
                            <svg class="text-[#FFD700]" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            Garantia inclusa
                        </div>
                        <div class="flex items-center gap-3 text-xs text-gray-500">
                            <svg class="text-[#FFD700]" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                            Entrega rápida
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Lock scroll
}

function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto'; // Unlock scroll
}
