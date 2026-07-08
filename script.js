/* ============================================
   INNOVATECH - Catálogo de Eletrônicos
   Arquivo: script.js
   Descrição: Lógica do catálogo, produtos, filtros e interações
   ============================================ */

// === NÚMERO DO WHATSAPP (CONFIGURAÇÃO GLOBAL) ===
// Número exato fornecido: 5511939018023
const WHATSAPP_NUMERO = '5511939018023';

// === ARRAY DE PRODUTOS ===
// Cada produto contém: id, nome, preço, categoria, destaque, selo, imagem, cores (opcional) e especificações
const products = [
    {
        id: 1,
        nome: 'Smartwatch N10 Ultra 2',
        preco: 80.00,
        categoria: 'smartwatches',
        destaque: true,
        selo: null, // Sem selo
        imagem: 'https://i.ibb.co/hFmnQtTK/Smartwatch.webp',
        especificacoes: [
            'Tela AMOLED 1.85"',
            '4 pulseiras inclusas',
            'ChatGPT integrado',
            'IP68 à prova d\'água',
            'Compatível iOS/Android',
            'Bateria longa duração'
        ]
    },
    {
        id: 2,
        nome: 'AirPods',
        preco: 80.00,
        categoria: 'audio',
        destaque: true,
        selo: 'Apple', // Selo Apple
        imagem: 'https://i.ibb.co/q3BB5nCY/Air-pods-3.webp',
        especificacoes: [
            'Som alta definição',
            'Bluetooth 5.0',
            'Design ergonômico',
            'Compatível todos dispositivos',
            'Estojo carregamento incluso'
        ]
    },
    {
        id: 3,
        nome: 'AirPods Max',
        preco: 90.00,
        categoria: 'audio',
        destaque: true,
        selo: 'Apple', // Selo Apple
        imagem: 'https://i.ibb.co/JWyZwY0H/Whats-App-Image-2026-07-08-at-14-55-42.jpg',
        // Galeria de cores (4 cores disponíveis)
        cores: [
            { nome: 'Preto', imagem: 'https://i.ibb.co/JWyZwY0H/Whats-App-Image-2026-07-08-at-14-55-42.jpg' },
            { nome: 'Prata', imagem: 'https://i.ibb.co/fV1JcNNK/Whats-App-Image-2026-07-08-at-14-54-30.jpg' },
            { nome: 'Azul', imagem: 'https://i.ibb.co/Wp3CVXNL/Whats-App-Image-2026-07-08-at-14-52-08.jpg' },
            { nome: 'Verde', imagem: 'https://i.ibb.co/DHwkfDZ8/Whats-App-Image-2026-07-08-at-14-58-47.jpg' }
        ],
        especificacoes: [
            'Áudio espacial com rastreamento dinâmico',
            'Cancelamento ativo de ruído',
            'Modo Transparência',
            'Bluetooth 5.0',
            'Estojo inteligente incluso',
            'Bateria de longa duração'
        ]
    },
    {
        id: 4,
        nome: 'Carregador por Indução',
        preco: 79.00,
        categoria: 'carregadores',
        destaque: true,
        selo: 'Apple/MagSafe', // Selo Apple/MagSafe
        imagem: 'https://i.ibb.co/mrShkYSD/Carregador-de-indu-o.webp',
        especificacoes: [
            'Carregamento sem fio 15W',
            'Design minimalista',
            'Compatível iPhone/Android',
            'Led indicador',
            'Construção alumínio e vidro'
        ]
    },
    {
        id: 5,
        nome: 'Carregador USB-C',
        preco: 90.00, // Preço atualizado para R$ 90,00
        categoria: 'carregadores',
        destaque: true,
        selo: 'Apple', // Selo Apple
        imagem: 'https://i.ibb.co/7drVtJqR/Whats-App-Image-2026-07-08-at-14-58-47.jpg', // ✅ FOTO CORRETA DO CARREGADOR USB-C
        especificacoes: [
            'Carregamento rápido 20W',
            'Proteção sobrecarga',
            'Cabo USB-C Lightning 1,2m',
            'Compatível iPhone 12/13/14/15',
            'Certificado segurança'
        ]
    },
    {
        id: 6,
        nome: 'Powerbank PUNENG 10000mAh',
        preco: 59.00,
        categoria: 'powerbanks',
        destaque: false, // Não destaque
        selo: null, // Sem selo
        imagem: 'https://i.ibb.co/WpFBTz9p/Powerbank.webp',
        especificacoes: [
            '10mm espessura',
            'Cabe na carteira',
            'Carregamento 2.1A',
            'Led indicador',
            'Design ultrafino'
        ]
    },
    {
        id: 7,
        nome: 'Carregador Xiaomi',
        preco: 65.00,
        categoria: 'carregadores',
        destaque: false, // Não aparece nos destaques
        selo: 'Xiaomi', // Selo Xiaomi
        imagem: 'https://i.ibb.co/hJMj9HrM/Whats-App-Image-2026-07-08-at-15-04-25.jpg',
        especificacoes: [
            'Carregador rápido',
            'Compatível com diversos dispositivos',
            'Tecnologia de segurança avançada'
        ]
    }
];

// === FUNÇÃO: GERAR LINK DO WHATSAPP ===
// Cria o link com mensagem personalizada para cada produto
// Formato: "Olá! Gostaria de comprar [NOME DO PRODUTO] - R$ [PREÇO]."
function gerarLinkWhatsApp(nome, preco) {
    // Formata o preço no formato brasileiro
    const precoFormatado = preco.toFixed(2).replace('.', ',');
    
    // Monta a mensagem automática
    const mensagem = `Olá! Gostaria de comprar ${nome} - R$ ${precoFormatado}.`;
    
    // Codifica a mensagem para URL
    const mensagemCodificada = encodeURIComponent(mensagem);
    
    // Retorna o link completo do WhatsApp
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${mensagemCodificada}`;
}

// === FUNÇÃO: FORMATAR PREÇO ===
// Converte número para formato monetário brasileiro
function formatarPreco(preco) {
    return `R$ ${preco.toFixed(2).replace('.', ',')}`;
}

// === FUNÇÃO: CRIAR CARD DE PRODUTO ===
// Gera o HTML completo de um card de produto
function criarCardProduto(produto) {
    // Monta a lista de especificações
    const specsHTML = produto.especificacoes.map(spec => 
        `<li><i class="fas fa-check"></i>${spec}</li>`
    ).join('');
    
    // Monta o selo (se existir)
    const seloHTML = produto.selo 
        ? `<span class="produto-card__selo">${produto.selo}</span>` 
        : '';
    
    // Gera o link do WhatsApp para este produto
    const linkWhatsApp = gerarLinkWhatsApp(produto.nome, produto.preco);
    
    // Monta a galeria de cores (se o produto tiver cores disponíveis)
    let coresHTML = '';
    if (produto.cores && produto.cores.length > 0) {
        const bolinhas = produto.cores.map((cor, index) => `
            <div class="cor-bolinha ${index === 0 ? 'ativa' : ''}" 
                 data-imagem="${cor.imagem}" 
                 title="${cor.nome}">
                <img src="${cor.imagem}" alt="${cor.nome}">
            </div>
        `).join('');
        coresHTML = `<div class="galeria-cores">${bolinhas}</div>`;
    }
    
    // Retorna o HTML completo do card
    return `
        <div class="produto-card fade-in" data-categoria="${produto.categoria}">
            ${seloHTML}
            <div class="produto-card__imagem">
                <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">
            </div>
            ${coresHTML}
            <h3 class="produto-card__nome">${produto.nome}</h3>
            <p class="produto-card__preco">${formatarPreco(produto.preco)}</p>
            <ul class="produto-card__specs">
                ${specsHTML}
            </ul>
            <a href="${linkWhatsApp}" target="_blank" rel="noopener noreferrer" class="produto-card__botao">
                <i class="fab fa-whatsapp"></i>
                Comprar
            </a>
        </div>
    `;
}

// === RENDERIZAR PRODUTOS EM DESTAQUE ===
// Filtra apenas os produtos marcados como destaque
function renderizarDestaques() {
    const container = document.getElementById('produtos-destaque');
    if (!container) return;
    
    // Filtra produtos em destaque
    const destaques = products.filter(p => p.destaque);
    
    // Gera o HTML de todos os cards de destaque
    container.innerHTML = destaques.map(criarCardProduto).join('');
}

// === RENDERIZAR CATÁLOGO COMPLETO ===
// Renderiza todos os produtos na seção de catálogo
function renderizarCatalogo(categoriaFiltro = 'todos') {
    const container = document.getElementById('catalogo-completo');
    if (!container) return;
    
    // Filtra por categoria (ou mostra todos)
    const produtosFiltrados = categoriaFiltro === 'todos'
        ? products
        : products.filter(p => p.categoria === categoriaFiltro);
    
    // Gera o HTML dos cards filtrados
    container.innerHTML = produtosFiltrados.map(criarCardProduto).join('');
    
    // Reaplica o Intersection Observer nos novos elementos
    aplicarAnimacoes();
    
    // Configura a galeria de cores nos cards que possuem essa funcionalidade
    configurarGaleriaCores();
}

// === FILTROS DE CATEGORIA ===
// Configura os botões de filtro do catálogo
function configurarFiltros() {
    const botoes = document.querySelectorAll('.filtro-botao');
    
    botoes.forEach(botao => {
        botao.addEventListener('click', function() {
            // Remove classe ativa de todos os botões
            botoes.forEach(b => b.classList.remove('ativo'));
            
            // Adiciona classe ativa no botão clicado
            this.classList.add('ativo');
            
            // Obtém a categoria do atributo data-filtro
            const categoria = this.getAttribute('data-filtro');
            
            // Renderiza o catálogo filtrado
            renderizarCatalogo(categoria);
        });
    });
}

// === CATEGORIAS CLICÁVEIS ===
// Ao clicar em uma categoria, ativa o filtro correspondente
function configurarCategoriasClicaveis() {
    const cards = document.querySelectorAll('.categoria-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            // Obtém a categoria do atributo data-categoria
            const categoria = this.getAttribute('data-categoria');
            
            // Rola suavemente até a seção do catálogo
            const secaoCatalogo = document.getElementById('catalogo');
            if (secaoCatalogo) {
                secaoCatalogo.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Ativa o botão de filtro correspondente
            const botaoFiltro = document.querySelector(`.filtro-botao[data-filtro="${categoria}"]`);
            if (botaoFiltro) {
                // Remove ativo de todos
                document.querySelectorAll('.filtro-botao').forEach(b => b.classList.remove('ativo'));
                // Ativa o botão correspondente
                botaoFiltro.classList.add('ativo');
            }
            
            // Renderiza o catálogo com o filtro
            renderizarCatalogo(categoria);
        });
    });
}

// === HEADER DINÂMICO AO SCROLL ===
// Adiciona classe "scrolled" ao header quando rola a página
function configurarHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    // Escuta o evento de scroll na janela
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            // Adiciona classe que escurece o header
            header.classList.add('scrolled');
        } else {
            // Remove a classe quando volta ao topo
            header.classList.remove('scrolled');
        }
    });
}

// === INTERSECTION OBSERVER - ANIMAÇÕES FADE-IN ===
// Observa elementos com classe "fade-in" e adiciona "visivel" quando entram na tela
function aplicarAnimacoes() {
    // Cria o observador de interseção
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Quando o elemento entra na viewport
            if (entry.isIntersecting) {
                entry.target.classList.add('visivel');
                // Para de observar após animar
                observer.unobserve(entry.target);
            }
        });
    }, {
        // Configuração: ativa quando 10% do elemento está visível
        threshold: 0.1
    });
    
    // Observa todos os elementos com classe "fade-in"
    document.querySelectorAll('.fade-in').forEach(elemento => {
        observer.observe(elemento);
    });
}

// === GALERIA DE CORES INTERATIVA ===
// Configura a troca de imagem ao clicar nas bolinhas de cor
function configurarGaleriaCores() {
    // Seleciona todas as galerias de cores nos cards
    document.querySelectorAll('.galeria-cores').forEach(galeria => {
        const bolinhas = galeria.querySelectorAll('.cor-bolinha');
        // Obtém a imagem principal do card (container pai)
        const card = galeria.closest('.produto-card');
        const imagemPrincipal = card.querySelector('.produto-card__imagem img');
        
        bolinhas.forEach(bolinha => {
            bolinha.addEventListener('click', function() {
                // Remove a classe ativa de todas as bolinhas desta galeria
                bolinhas.forEach(b => b.classList.remove('ativa'));
                // Adiciona classe ativa na bolinha clicada
                this.classList.add('ativa');
                // Troca a imagem principal do card para a cor selecionada
                imagemPrincipal.src = this.getAttribute('data-imagem');
            });
        });
    });
}

// === SCROLL SUAVE PARA LINKS INTERNOS ===
// Configura rolagem suave para todos os links com href iniciando em #
function configurarScrollSuave() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Obtém o elemento alvo
            const alvo = document.querySelector(this.getAttribute('href'));
            if (alvo) {
                // Rola suavemente até o elemento
                alvo.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// === INICIALIZAÇÃO ===
// Executa tudo quando o DOM está completamente carregado
document.addEventListener('DOMContentLoaded', function() {
    // Renderiza os produtos em destaque
    renderizarDestaques();
    
    // Renderiza o catálogo completo (todos os produtos)
    renderizarCatalogo('todos');
    
    // Configura os filtros de categoria
    configurarFiltros();
    
    // Configura as categorias clicáveis
    configurarCategoriasClicaveis();
    
    // Configura o header dinâmico ao scroll
    configurarHeaderScroll();
    
    // Aplica as animações fade-in com Intersection Observer
    aplicarAnimacoes();
    
    // Configura scroll suave para links internos
    configurarScrollSuave();
    
    // Configura a galeria de cores nos produtos que possuem
    configurarGaleriaCores();
});