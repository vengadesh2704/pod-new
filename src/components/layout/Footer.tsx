import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#0a0908] py-12 px-6 text-center text-white/40 text-sm">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-wrap justify-center gap-6 font-medium">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
          <Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
          <Link to="/contact-us" className="hover:text-white transition-colors">Contact Us</Link>
          <Link to="/about-us" className="hover:text-white transition-colors">About Us</Link>
        </div>

        <div className="space-y-4 max-w-2xl mx-auto opacity-70">
          <p className="text-[#c8973a]/80 font-semibold uppercase tracking-widest text-[10px]">Earnings Disclaimer</p>
          <p className="leading-relaxed text-xs">
            Results may vary. This is not a get-rich-quick scheme. Success in Print on Demand requires hard work, dedication, and following a proven system. 
            Any income or earnings statements shown are estimates of what we think is possible, not guarantees. 
            Individual results will vary based on effort, experience, and market conditions.
          </p>
        </div>

        <div className="pt-8 border-t border-white/5 space-y-2">
          <p>© 2025 The Print on Demand Hub · <a href="https://www.theprintondemandhub.com" className="hover:text-white transition-colors">theprintondemandhub.com</a></p>
          <p className="text-[10px]">This site is not a part of the Facebook website or Facebook Inc. Additionally, This site is NOT endorsed by Facebook in any way. FACEBOOK is a trademark of FACEBOOK, Inc.</p>
        </div>
      </div>
    </footer>
  );
}
