import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-800 flex justify-center h-[200px] border-t border-slate-200 px-4 py-4 text-sm text-slate-500 text-center items-center">
      © {new Date().getFullYear()} Ainrion. All rights reserved.
    </footer>
  );
}

export default Footer;