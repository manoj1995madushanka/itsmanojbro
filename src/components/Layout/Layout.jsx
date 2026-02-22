import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen bg-slate-900 text-slate-100 font-sans">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-8 mt-16">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
