'use client';

import { useState, useEffect } from 'react';
import { products } from '@/lib/products';
import { ProductCard } from '@/components/product-card';
import { CartSidebar } from '@/components/cart-sidebar';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Search, X, Filter } from 'lucide-react';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'clothing' | 'electronics'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isFilterVisible, setIsFilterVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const clearSearch = () => setSearchQuery('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-slate-950/95 shadow-lg backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50'
          : 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm border-b border-slate-200/30 dark:border-slate-800/30'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl shadow-lg">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  StoreHub
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Premium Collection
                </p>
              </div>
            </div>
            
            {/* Mobile filter button */}
            <button
              onClick={() => setIsFilterVisible(!isFilterVisible)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filters</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Search Section */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200/60 dark:border-slate-800/60">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                  <Search className="w-5 h-5 text-indigo-500" />
                  Search
                </h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all pr-10"
                  />
                  {searchQuery && (
                    <button
                      onClick={clearSearch}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Categories Section */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200/60 dark:border-slate-800/60">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
                  Categories
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left px-4 py-2.5 rounded-xl transition-all duration-200 flex items-center justify-between group ${
                      selectedCategory === 'all'
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="font-medium">All Products</span>
                    <span className={`text-sm ${
                      selectedCategory === 'all' ? 'text-white/80' : 'text-slate-400'
                    }`}>
                      {products.length}
                    </span>
                  </button>
                  <button
                    onClick={() => setSelectedCategory('clothing')}
                    className={`w-full text-left px-4 py-2.5 rounded-xl transition-all duration-200 flex items-center justify-between group ${
                      selectedCategory === 'clothing'
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="font-medium">👕 Clothing</span>
                    <span className={`text-sm ${
                      selectedCategory === 'clothing' ? 'text-white/80' : 'text-slate-400'
                    }`}>
                      {products.filter(p => p.category === 'clothing').length}
                    </span>
                  </button>
                  <button
                    onClick={() => setSelectedCategory('electronics')}
                    className={`w-full text-left px-4 py-2.5 rounded-xl transition-all duration-200 flex items-center justify-between group ${
                      selectedCategory === 'electronics'
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="font-medium">⚡ Electronics</span>
                    <span className={`text-sm ${
                      selectedCategory === 'electronics' ? 'text-white/80' : 'text-slate-400'
                    }`}>
                      {products.filter(p => p.category === 'electronics').length}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Filters Modal */}
          {isFilterVisible && (
            <>
              <div 
                className="fixed inset-0 bg-black/50 z-50 lg:hidden"
                onClick={() => setIsFilterVisible(false)}
              />
              <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 rounded-t-3xl z-50 lg:hidden animate-slide-up">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold">Filters</h3>
                    <button
                      onClick={() => setIsFilterVisible(false)}
                      className="p-2 rounded-full bg-slate-100 dark:bg-slate-800"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Search</label>
                      <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Category</label>
                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          variant={selectedCategory === 'all' ? 'default' : 'outline'}
                          onClick={() => {
                            setSelectedCategory('all');
                            setIsFilterVisible(false);
                          }}
                          className="w-full"
                        >
                          All
                        </Button>
                        <Button
                          variant={selectedCategory === 'clothing' ? 'default' : 'outline'}
                          onClick={() => {
                            setSelectedCategory('clothing');
                            setIsFilterVisible(false);
                          }}
                          className="w-full"
                        >
                          👕
                        </Button>
                        <Button
                          variant={selectedCategory === 'electronics' ? 'default' : 'outline'}
                          onClick={() => {
                            setSelectedCategory('electronics');
                            setIsFilterVisible(false);
                          }}
                          className="w-full"
                        >
                          ⚡
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Products Section */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="mb-8 flex justify-between items-end flex-wrap gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {selectedCategory === 'all' ? 'All Products' : selectedCategory === 'clothing' ? 'Clothing Collection' : 'Electronics'}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Showing {filteredProducts.length} of {products.length} products
                </p>
              </div>
              
              {searchQuery && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    Searching for: <strong className="text-indigo-600 dark:text-indigo-400">"{searchQuery}"</strong>
                  </span>
                  <button
                    onClick={clearSearch}
                    className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                  <Search className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  No products found
                </h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-sm">
                  We couldn't find any products matching your search criteria. Try adjusting your filters or search term.
                </p>
                {(searchQuery || selectedCategory !== 'all') && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="mt-6"
                  >
                    Clear all filters
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Cart Sidebar */}
      <CartSidebar />

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}