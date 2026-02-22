import React from 'react';
import { motion } from 'framer-motion';
import { storeData } from '../data/storeData';
import { FaShoppingCart, FaInfoCircle } from 'react-icons/fa';

const Store = () => {
    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-100">Dev Store</h1>
                    <p className="text-slate-400 mt-2">Premium gear for developers.</p>
                </div>
                <div className="flex items-center gap-2 text-yellow-500 bg-yellow-500/10 px-4 py-2 rounded-full text-sm border border-yellow-500/20">
                    <FaInfoCircle />
                    <span>Store integration is currently in demo mode.</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {storeData.map((product) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="group bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all hover:-translate-y-1"
                    >
                        <div className="h-48 overflow-hidden relative">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
                        </div>

                        <div className="p-6">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-bold text-slate-100 line-clamp-1">{product.name}</h3>
                                <span className="text-cyan-400 font-bold">${product.price}</span>
                            </div>
                            <p className="text-slate-400 text-sm mb-6 line-clamp-2 h-10">
                                {product.description}
                            </p>

                            <button
                                className="w-full py-2 bg-slate-700 hover:bg-cyan-600 text-white rounded-lg transition-colors flex items-center justify-center gap-2 group-hover:bg-cyan-500"
                                onClick={() => alert(`Added ${product.name} to cart (Demo)`)}
                            >
                                <FaShoppingCart />
                                Add to Cart
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Store;
