import React from 'react';
export default function Footer(){
  return (
    <footer className="bg-white dark:bg-gray-800 border-t">
      <div className="container py-6 text-center text-sm text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} AI Career Guidance • Built with React & Tailwind
      </div>
    </footer>
  );
}
