import { Link } from 'react-router-dom';

interface LegalProps {
  type: 'privacy' | 'terms' | 'disclaimer' | 'contact' | 'about';
}

const content = {
  privacy: {
    title: 'Privacy Policy',
    body: `We value your privacy. This policy explains how we collect, use, and protect your personal information when you use our website. We only collect information that is necessary for providing our services and improving your experience. We do not sell your personal data to third parties.`
  },
  terms: {
    title: 'Terms & Conditions',
    body: `By using this website, you agree to comply with and be bound by the following terms and conditions. These terms govern our relationship with you in relation to this website. If you disagree with any part of these terms, please do not use our website.`
  },
  disclaimer: {
    title: 'Earnings Disclaimer',
    body: `Results may vary and are not typical. Any income or earnings statements are estimates of what we think you could earn. There is no assurance you will do as well. If you rely upon our figures, you must accept the risk of not doing as well. Any and all claims or representations as to income earnings on this website are not to be considered as average earnings.`
  },
  contact: {
    title: 'Contact Us',
    body: `If you have any questions about this website or our training, please contact us at support@theprintondemandhub.com. We aim to respond to all inquiries within 24-48 hours.`
  },
  about: {
    title: 'About Us',
    body: `The Print on Demand Hub is dedicated to helping beginners build successful e-commerce businesses using Print on Demand. We provide proven roadmaps, community support, and advanced AI tools to accelerate your growth.`
  }
};

export default function Legal({ type }: LegalProps) {
  const { title, body } = content[type];

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#0f0e0d] font-sans">
      <header className="bg-[#0f0e0d] py-6 px-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <Link to="/" className="text-[#c8973a] font-bold text-xl tracking-tight">POD HUB</Link>
          <Link to="/" className="text-white hover:text-[#c8973a] transition-colors text-sm">Back to Home</Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto py-16 px-6">
        <h1 className="text-4xl font-bold font-serif mb-8">{title}</h1>
        <div className="prose prose-slate bg-white p-8 rounded-2xl border border-black/10 shadow-sm leading-relaxed">
          <p className="whitespace-pre-wrap">{body}</p>
        </div>
      </main>

      <footer className="bg-[#0a0908] py-12 px-6 text-center text-white/40 text-sm">
        <div className="max-w-4xl mx-auto">
          <p className="mb-4">© 2025 The Print on Demand Hub. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
            <Link to="/contact-us" className="hover:text-white transition-colors">Contact</Link>
            <Link to="/about-us" className="hover:text-white transition-colors">About Us</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
