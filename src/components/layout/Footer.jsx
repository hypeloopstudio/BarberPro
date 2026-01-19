export default function Footer() {
  return (
    <footer className="bg-[#0f0f0f] border-t border-[#222] mt-auto">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="size-8 rounded-full border border-primary/30 bg-surface flex items-center justify-center">
                <span className="font-serif text-primary font-bold text-sm">BP</span>
              </div>
              <span className="text-white font-bold text-lg">BarberPro</span>
            </div>
            <p className="text-[#666] text-sm">© 2024 BarberPro. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <a href="#" className="text-[#888] hover:text-primary transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-[#888] hover:text-primary transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-[#888] hover:text-primary transition-colors text-sm">Cookies</a>
          </div>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-text-muted hover:bg-primary hover:text-white transition-all duration-300">
              <span className="text-xs font-bold">IG</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-text-muted hover:bg-primary hover:text-white transition-all duration-300">
              <span className="text-xs font-bold">TK</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-text-muted hover:bg-primary hover:text-white transition-all duration-300">
              <span className="text-xs font-bold">FB</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
