export default function Footer() {
  return (
    <footer className="bg-white border-t-4 border-[#F5C518] py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-black text-xl text-[#0a0a0a] tracking-tight">Upskilled</div>
        <p className="text-gray-400 text-sm">&copy; 2025 Upskilled. All rights reserved.</p>
        <nav className="flex gap-6 text-sm text-gray-500">
          <a href="#" className="hover:text-[#0a0a0a] transition-colors">Product</a>
          <a href="#" className="hover:text-[#0a0a0a] transition-colors">Security</a>
          <a href="#" className="hover:text-[#0a0a0a] transition-colors">Careers</a>
          <a href="#" className="hover:text-[#0a0a0a] transition-colors">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
