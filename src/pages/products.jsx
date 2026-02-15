import React, { useState } from 'react';
import { Heart, ShoppingCart, Search, Filter, Grid, List, ChevronLeft, ChevronRight } from 'lucide-react';

// Honolulu Blue color palette
const colors = {
  honolulu_blue: {
    "50": "#d0ebf7",
    "100": "#a1d7ee",
    "200": "#72c2e5",
    "300": "#43addb",
    "400": "#1c9cd3",
    "500": "#0b76ad",
    "600": "#095e89",
    "700": "#074665",
    "800": "#052f41",
    "900": "#02181e",
    "main": "#0B76AD",
    "transparent": "rgb(11 118 173 / 15%)"
  }
};

const ProductPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [favorites, setFavorites] = useState([2]);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  const categories = [
    { name: 'Medicamentos Prescrição', count: 124 },
    { name: 'Medicamentos Sem Prescrição', count: 89 },
    { name: 'Vitaminas & Suplementos', count: 156 },
    { name: 'Equipamentos Médicos', count: 43 },
    { name: 'Cuidados Pessoais', count: 78 }
  ];

  const brands = [
    { name: 'Bayer' },
    { name: 'Johnson & Johnson' },
    { name: 'Pfizer' },
    { name: 'Novartis' }
  ];

  const products = [
    {
      id: 1,
      name: 'Paracetamol 500mg',
      description: 'Caixa com 20 comprimidos',
      category: 'Prescrição Obrigatória',
      price: 12.90,
      oldPrice: 15.20,
      stock: 'Em estoque',
      image: '💊'
    },
    {
      id: 2,
      name: 'Vitamina C 1000mg',
      description: 'Frasco com 60 cápsulas',
      category: 'Sem Prescrição',
      price: 29.90,
      stock: 'Em estoque',
      image: '🧡'
    },
    {
      id: 3,
      name: 'Termômetro Digital',
      description: 'Medição rápida e precisa',
      category: 'Equipamento Médico',
      price: 45.90,
      stock: 'Em estoque',
      image: '🌡️'
    },
    {
      id: 4,
      name: 'Ibuprofeno 600mg',
      description: 'Caixa com 10 comprimidos',
      category: 'Sem Prescrição',
      price: 18.50,
      stock: 'Últimas unidades',
      image: '💊'
    },
    {
      id: 5,
      name: 'Ômega 3 1000mg',
      description: 'Frasco com 120 cápsulas',
      category: 'Suplemento',
      price: 39.90,
      oldPrice: 49.90,
      stock: 'Em estoque',
      image: '🐟'
    },
    {
      id: 6,
      name: 'Monitor de Pressão',
      description: 'Digital automático de braço',
      category: 'Equipamento Médico',
      price: 129.90,
      stock: 'Em estoque',
      image: '🩺'
    }
  ];

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
            <header className="bg-white shadow-sm border-b border-slate-200/60">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                  <div className="flex items-center">
                     <img src="https://dronlinemz.com/assets/dark-logo-1-DaYbjg6D.png" width={"100px"}/>
                  </div>
                  
                  <nav className="hidden md:flex space-x-8">
                    <a href="/" className="text-gray-700 hover:text-[#0b76ad]">Início</a>
                    <a href="#" className="text-gray-700 hover:text-[#0b76ad]">Medicamentos</a>
                    <a href="#" className="text-gray-700 hover:text-[#0b76ad]">Vitaminas</a>
                    <a href="#" className="text-gray-700 hover:text-[#0b76ad]">Equipamentos</a>
                    <a href="#" className="text-gray-700 hover:text-[#0b76ad]">Cuidados Pessoais</a>
                  </nav>
      
              
                <div className="flex items-center gap-4">
                    <button className="text-slate-600 hover:text-rose-500 transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="text-slate-600 hover:text-[#0b76ad] transition-colors">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                    <button className="bg-gradient-to-r from-[#0b76ad] to-[#095e89] text-white px-6 py-2 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium text-sm">
                      Entrar
                    </button>
                  </div>
      
      
                </div>
              </div>
            </header>

      {/* Search Bar */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar medicamentos, vitaminas, equipamentos..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-slate-200/60 bg-white/80 backdrop-blur-sm focus:border-[#0b76ad] focus:outline-none focus:ring-4 focus:ring-[#0b76ad]/10 transition-all text-sm"
            />
          </div>
          <button className="px-6 py-3.5 bg-white/80 backdrop-blur-sm border-2 border-slate-200/60 rounded-xl hover:border-[#0b76ad] transition-all flex items-center gap-2 text-sm font-medium text-slate-700">
            <Filter className="w-4 h-4" />
            Filtros
          </button>
          <select className="px-6 py-3.5 bg-white/80 backdrop-blur-sm border-2 border-slate-200/60 rounded-xl hover:border-[#0b76ad] transition-all text-sm font-medium text-slate-700 focus:outline-none focus:ring-4 focus:ring-[#0b76ad]/10">
            <option>Ordenar por</option>
            <option>Menor preço</option>
            <option>Maior preço</option>
            <option>Mais vendidos</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-12 gap-8">
          {/* Sidebar Filters */}
          <aside className="col-span-12 lg:col-span-3">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-slate-200/60 p-6 sticky top-24 shadow-sm">
              <h3 className="font-bold text-lg mb-6 text-slate-800">Filtros</h3>
              
              {/* Categories */}
              <div className="mb-8">
                <h4 className="font-semibold text-sm mb-3 text-slate-700">Categorias</h4>
                <div className="space-y-2.5">
                  {categories.map((cat, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#0b76ad] focus:ring-[#0b76ad] cursor-pointer" />
                      <span className="text-sm text-slate-600 group-hover:text-[#0b76ad] transition-colors flex-1">
                        {cat.name}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">({cat.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h4 className="font-semibold text-sm mb-3 text-slate-700">Faixa de Preço</h4>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    placeholder="Mín"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#0b76ad] focus:outline-none focus:ring-2 focus:ring-[#0b76ad]/20"
                  />
                  <input
                    type="text"
                    placeholder="Máx"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#0b76ad] focus:outline-none focus:ring-2 focus:ring-[#0b76ad]/20"
                  />
                </div>
                <button className="w-full py-2.5 bg-gradient-to-r from-[#0b76ad] to-[#095e89] text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium">
                  Aplicar
                </button>
              </div>

              {/* Brands */}
              <div className="mb-8">
                <h4 className="font-semibold text-sm mb-3 text-slate-700">Marca</h4>
                <div className="space-y-2.5">
                  {brands.map((brand, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#0b76ad] focus:ring-[#0b76ad] cursor-pointer" />
                      <span className="text-sm text-slate-600 group-hover:text-[#0b76ad] transition-colors">
                        {brand.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div>
                <h4 className="font-semibold text-sm mb-3 text-slate-700">Disponibilidade</h4>
                <div className="space-y-2.5">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#0b76ad] focus:ring-[#0b76ad] cursor-pointer" />
                    <span className="text-sm text-slate-600 group-hover:text-[#0b76ad] transition-colors">Em estoque</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#0b76ad] focus:ring-[#0b76ad] cursor-pointer" />
                    <span className="text-sm text-slate-600 group-hover:text-[#0b76ad] transition-colors">Esgotado</span>
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="col-span-12 lg:col-span-9">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-1">Produtos</h2>
                <p className="text-sm text-slate-500">Mostrando 1-24 de 412 produtos</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 rounded-lg transition-all ${
                    viewMode === 'grid'
                      ? 'bg-gradient-to-r from-[#0b76ad] to-[#095e89] text-white shadow-md'
                      : 'bg-white/80 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2.5 rounded-lg transition-all ${
                    viewMode === 'list'
                      ? 'bg-gradient-to-r from-[#0b76ad] to-[#095e89] text-white shadow-md'
                      : 'bg-white/80 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'} gap-6`}>
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-slate-200/60 overflow-hidden hover:border-[#0b76ad]/50 hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center overflow-hidden">
                    <div className="text-8xl transform group-hover:scale-110 transition-transform duration-300">
                      {product.image}
                    </div>
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          favorites.includes(product.id)
                            ? 'fill-rose-500 text-rose-500'
                            : 'text-slate-400'
                        }`}
                      />
                    </button>
                    <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-slate-700 shadow-sm">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg text-slate-800 mb-1 group-hover:text-[#0b76ad] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-slate-500 mb-4">{product.description}</p>
                    <div className="flex items-end justify-between mb-4">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-slate-800">
                            R$ {product.price.toFixed(2).replace('.', ',')}
                          </span>
                          {product.oldPrice && (
                            <span className="text-sm text-slate-400 line-through">
                              R$ {product.oldPrice.toFixed(2).replace('.', ',')}
                            </span>
                          )}
                        </div>
                        <span className={`text-xs font-semibold inline-block mt-1 ${
                          product.stock === 'Em estoque' ? 'text-emerald-600' : 'text-amber-600'
                        }`}>
                          {product.stock}
                        </span>
                      </div>
                    </div>
                    <button className="w-full py-3 bg-gradient-to-r from-[#0b76ad] to-[#095e89] text-white rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-sm">
                      Adicionar ao Carrinho
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-10">
              <button className="w-10 h-10 rounded-lg bg-white/80 border-2 border-slate-200/60 flex items-center justify-center hover:border-[#0b76ad] transition-all text-slate-600">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#0b76ad] to-[#095e89] text-white font-semibold shadow-md">
                1
              </button>
              <button className="w-10 h-10 rounded-lg bg-white/80 border-2 border-slate-200/60 flex items-center justify-center hover:border-[#0b76ad] transition-all text-slate-600 font-semibold">
                2
              </button>
              <button className="w-10 h-10 rounded-lg bg-white/80 border-2 border-slate-200/60 flex items-center justify-center hover:border-[#0b76ad] transition-all text-slate-600 font-semibold">
                3
              </button>
              <span className="text-slate-400 px-2">...</span>
              <button className="w-10 h-10 rounded-lg bg-white/80 border-2 border-slate-200/60 flex items-center justify-center hover:border-[#0b76ad] transition-all text-slate-600 font-semibold">
                18
              </button>
              <button className="w-10 h-10 rounded-lg bg-white/80 border-2 border-slate-200/60 flex items-center justify-center hover:border-[#0b76ad] transition-all text-slate-600">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>


           



          </main>
        </div>
      </div>
         <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                      <h3 className="text-xl font-bold mb-4">
                        <img src="https://dronlinemz.com/assets/light-logo-2-tovXV6MZ.png" width={"100px"} />
                      </h3>
                      <p className="text-white text-sm mb-4">
                        Sua farmácia online de confiança. Entrega rápida e segura de medicamentos e produtos de saúde.
                      </p>
                      <div className="flex space-x-4">
                        <a href="#" className="!text-white hover:text-gray-300 opacity-70">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                          </svg>
                        </a>
                        <a href="#" className="!text-white hover:text-gray-300 opacity-70">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                          </svg>
                        </a>
                        <a href="#" className="!text-white hover:text-gray-300 opacity-70">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                          </svg>
                        </a>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold mb-4 text-white">Categorias</h4>
                      <ul className="space-y-2 text-sm text-white">
                        <li><a href="#" className="!text-white hover:text-gray-300 opacity-70">Medicamentos</a></li>
                        <li><a href="#" className="!text-white hover:text-gray-300 opacity-70">Vitaminas</a></li>
                        <li><a href="#" className="!text-white hover:text-gray-300 opacity-70">Equipamentos</a></li>
                        <li><a href="#" className="!text-white hover:text-gray-300 opacity-70">Cuidados Pessoais</a></li>
                        <li><a href="#" className="!text-white hover:text-gray-300 opacity-70">Suplementos</a></li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-bold mb-4 text-white">Ajuda</h4>
                      <ul className="space-y-2 text-sm text-white">
                        <li><a href="#" className="!text-white hover:text-gray-300 opacity-70">FAQ</a></li>
                        <li><a href="#" className="!text-white hover:text-gray-300 opacity-70">Enviar Receita</a></li>
                        <li><a href="#" className="!text-white hover:text-gray-300 opacity-70">Rastrear Pedido</a></li>
                        <li><a href="#" className="!text-white hover:text-gray-300 opacity-70">Perguntas Frequentes</a></li>
                        <li><a href="#" className="!text-white hover:text-gray-300 opacity-70">Contacte-nos</a></li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-bold mb-4 text-white">Contacto</h4>
                      <ul className="space-y-2 text-sm text-white">
                        <li>Tel: +258 84 123 4567</li>
                        <li>suport@dronlinecare.com</li>
                        <li>Av. Julius Nyerere, Maputo</li>
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white">
                      <p>© 2025 Dr Online. Todos os direitos reservados.</p>
                      <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="!text-white hover:text-gray-300 opacity-70">Termos de Uso</a>
                        <a href="#" className="!text-white hover:text-gray-300 opacity-70">Política de Privacidade</a>
                        <a href="#" className="!text-white hover:text-gray-300 opacity-70">Cookies</a>
                      </div>
                    </div>
                  </div>
                </div>
              </footer>
    </div>
  );
};

export default ProductPage;