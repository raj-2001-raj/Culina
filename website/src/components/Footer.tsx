import { Leaf, Mail, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-dark-950">
      <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-culina-500 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-dark-950" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                Culina
              </span>
            </a>
            <p className="text-sm text-dark-400 mb-6 leading-relaxed">
              The world&apos;s first autonomous Kitchen Intelligence Platform. 
              Stop managing your kitchen. Let it manage you.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Github, href: '#' },
                { icon: Mail, href: 'mailto:hello@culina.com' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-dark-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-3">
              {['Features', 'How It Works', 'Kitchen Setup', 'Pricing', 'Roadmap'].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/ /g, '-')}`}
                      className="text-sm text-dark-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'For Investors', 'Careers', 'Blog', 'Press'].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-dark-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Contact'].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-dark-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-500">
            © {new Date().getFullYear()} Culina. All rights reserved.
          </p>
          <p className="text-sm text-dark-600">
            Made with 💚 in Italy · Powered by AI
          </p>
        </div>
      </div>
    </footer>
  );
}
