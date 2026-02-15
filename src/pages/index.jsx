import React from 'react';
import { Search, Package, Leaf, Stethoscope, Lock, ShieldCheck, Award, Headphones, Apple, Play, Heart, ShoppingCart } from 'lucide-react';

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

export default function PharmacyHome() {
  const categories = [
    { name: 'Medicamentos', description: 'Com e sem receita', icon: Package, color: 'bg-blue-500' },
    { name: 'Vitaminas', description: 'Suplementos e nutrição', icon: Leaf, color: 'bg-green-500' },
    { name: 'Equipamentos', description: 'Dispositivos médicos', icon: Stethoscope, color: 'bg-blue-500' },
    { name: 'Cuidados Pessoais', description: 'Higiene e beleza', icon: Lock, color: 'bg-purple-500' }
  ];

  const products = [
    {
      category: 'Vitaminas',
      name: 'Vitamina C 1000mg',
      brand: 'VitaSaúde',
      price: '450 MT',
      image: '🔶'
    },
    {
      category: 'Equipamentos',
      name: 'Monitor de Pressão',
      brand: 'OmronMedical',
      price: '1,850 MT',
      image: '⚫'
    },
    {
      category: 'Medicamentos',
      name: 'Paracetamol 500mg',
      brand: '32 comprimidos',
      price: '85 MT',
      image: '🟧'
    },
    {
      category: 'Suplementos',
      name: 'Ômega 3 Premium',
      brand: '90 cápsulas',
      price: '550 MT',
      oldPrice: '650 MT',
      image: '💊'
    }
  ];

  const trustFeatures = [
    { icon: ShieldCheck, title: 'Farmácia Licenciada', description: 'Certificada pelo Ministério da Saúde' },
    { icon: Lock, title: 'Pagamento Seguro', description: 'Criptografia de ponta a ponta' },
    { icon: Award, title: 'Aprovado por Médicos', description: 'Produtos verificados e seguros' },
    { icon: Headphones, title: 'Suporte 24/7', description: 'Atendimento sempre disponível' }
  ];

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
              <a href="#" className="text-gray-700 hover:text-[#0b76ad]">Início</a>
              <a href="/products" className="text-gray-700 hover:text-[#0b76ad]">Medicamentos</a>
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

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-cyan-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-4">
            <span className="bg-blue-100 text-[#0b76ad] px-3 py-1 rounded-full text-sm font-medium flex items-center">
              <span className="mr-2">💊</span> Dr Online Medicamentos
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            Sua Farmácia,
          </h1>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0b76ad] mb-6">
            Entregue com Segurança
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl">
            Medicamentos com receita, produtos de venda livre e muito mais. Entrega rápida e segura na sua porta.
          </p>
          
          {/* Search Bar */}
          <div className="flex gap-3 max-w-2xl">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Procure medicamentos, vitaminas, suplementos..."
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0b76ad]"
              />
            </div>
            <button className="bg-[#0b76ad] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#095e89] transition">
              Buscar
            </button>
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-6 mt-8">
            <div className="flex items-center">
              <Package className="text-[#0b76ad] w-5 h-5 mr-2" />
              <span className="text-sm text-gray-700">Entrega Rápida</span>
            </div>
            <div className="flex items-center">
              <Lock className="text-[#0b76ad] w-5 h-5 mr-2" />
              <span className="text-sm text-gray-700">Pagamento Seguro</span>
            </div>
            <div className="flex items-center">
              <Award className="text-[#0b76ad] w-5 h-5 mr-2" />
              <span className="text-sm text-gray-700">Aprovado por Médicos</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Categorias de Produtos</h2>
            <p className="text-gray-600">Encontre tudo o que precisa para sua saúde e bem-estar</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer group"
                >
                  <div className={`${category.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                    <Icon className="text-white w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{category.name}</h3>
                  <p className="text-sm text-gray-600">{category.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Produtos em Destaque</h2>
              <p className="text-gray-600">Os mais vendidos e recomendados</p>
            </div>
            <a href="#" className="text-[#0b76ad] font-medium hover:text-[#095e89] flex items-center">
              Ver Todos
              <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition p-6 group">
                <div className="bg-gray-100 rounded-xl h-48 flex items-center justify-center mb-4 text-6xl">
                  {product.image}
                </div>
                <p className="text-xs text-gray-500 uppercase mb-1">{product.category}</p>
                <h3 className="font-bold text-gray-900 mb-1">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{product.brand}</p>
                <div className="flex items-center justify-between">
                  <div>
                    {product.oldPrice && (
                      <span className="text-xs text-gray-400 line-through mr-2">{product.oldPrice}</span>
                    )}
                    <span className="text-lg font-bold text-[#0b76ad]">{product.price}</span>
                  </div>
                  <button className="bg-[#0b76ad] text-white w-10 h-10 rounded-full hover:bg-[#095e89] transition flex items-center justify-center group-hover:scale-110">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-[#0b76ad]">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-3">
            Por Que Confiar na Dr Online?
          </h2>
          <p className="text-blue-100 text-center mb-12">Sua saúde é nossa prioridade</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-white w-8 h-8" />
                  </div>
                  <h3 className="text-white font-bold mb-2">{feature.title}</h3>
                  <p className="text-blue-100 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-12 flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Baixe o Aplicativo Dr Online
              </h2>
              <p className="text-gray-600 mb-6">
                Acesse sua farmácia favorita a qualquer hora, em qualquer lugar. Peça medicamentos com apenas alguns toques.
              </p>
              <div className="flex gap-4">
                <button className="bg-black text-white px-6 py-3 rounded-lg flex items-center hover:bg-gray-800 transition">
                  <Apple className="w-6 h-6 mr-2" />
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="text-sm font-semibold">App Store</div>
                  </div>
                </button>
                <button className="bg-black text-white px-6 py-3 rounded-lg flex items-center hover:bg-gray-800 transition">
                  <Play className="w-6 h-6 mr-2" />
                  <div className="text-left">
                    <div className="text-xs">GET IT ON</div>
                    <div className="text-sm font-semibold">Google Play</div>
                  </div>
                </button>
              </div>
            </div>
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                <div className="bg-white rounded-3xl shadow-2xl p-4 w-64">
                  <div className="bg-gray-900 rounded-2xl h-96 flex items-center justify-center text-white">
                    <div className="text-center">
                      <div className="text-sm font-semibold mb-8">Medicamentos</div>
                      <div className="space-y-4">
                        <div className="bg-blue-500 rounded-lg p-3 text-xs">Vitaminas</div>
                        <div className="bg-green-500 rounded-lg p-3 text-xs">Suplementos</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
   
   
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
}