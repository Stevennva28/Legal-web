import Link from 'next/link';
import { Facebook, Linkedin, Twitter, Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SITE_NAME, SITE_DESCRIPTION, CATEGORIES } from '@/lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Về chúng tôi',
      links: [
        { href: '/about', label: 'Giới thiệu' },
        { href: '/contact', label: 'Liên hệ' },
        { href: '/privacy', label: 'Chính sách bảo mật' },
      ],
    },
    {
      title: 'Danh mục',
      links: CATEGORIES.map((cat) => ({
        href: `/blog/category/${cat.value}`,
        label: cat.label,
      })),
    },
    {
      title: 'Tài nguyên',
      links: [
        { href: '/blog', label: 'Tất cả bài viết' },
        { href: '/archive', label: 'Kho lưu trữ' },
        { href: '/rss.xml', label: 'RSS Feed' },
      ],
    },
  ];

  return (
    <footer className="bg-charcoal-900 text-white mt-20">
      <Container>
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-teal-900 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">L</span>
                </div>
                <span className="text-xl font-bold">{SITE_NAME}</span>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">{SITE_DESCRIPTION}</p>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-charcoal-700 hover:bg-teal-900 rounded-lg flex items-center justify-center transition"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-charcoal-700 hover:bg-teal-900 rounded-lg flex items-center justify-center transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-charcoal-700 hover:bg-teal-900 rounded-lg flex items-center justify-center transition"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@legalhub.vn"
                className="w-10 h-10 bg-charcoal-700 hover:bg-teal-900 rounded-lg flex items-center justify-center transition"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-teal-900 transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="py-6 border-t border-charcoal-700 text-center text-gray-400 text-sm">
          <p>© {currentYear} {SITE_NAME}. Tất cả quyền được bảo lưu.</p>
        </div>
      </Container>
    </footer>
  );
}
