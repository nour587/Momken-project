import React, { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Menubar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);
  const toggleMobileDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const mobileTextColor = isScrolled ? 'text-[#FDBE33]' : 'text-white';
  const mobileIconColor = isScrolled ? '#FDBE33' : 'white';

  return (
    <nav
      dir="rtl"
      className={`dark:bg-gray-900 border-b border-white/30 z-50 fixed top-0 left-0 right-0 w-full transition-all duration-500 ease-out ${
        isScrolled
          ? 'bg-white border-none translate-y-0 scale-x-100 '
          : 'bg-transparent translate-y-4 scale-y-95'
      }`}
      style={{
        transform: isScrolled
          ? 'translatey(0)' 
          : 'translatey(20px)', 
      }}
    >
      <div
        className={`flex items-center  px-6 py-4 transition-all duration-500 ${
          isScrolled ? 'mt-0 py-3' : 'mt-4 py-4'
        }`}
      >
        <div className='flex justify-between'>
          <img src="/Momken.png" alt="Momken" className="w-24 transition-all duration-500" />

        <button
          className={`md:hidden z-50 transition-colors duration-300  ${
            isScrolled ? 'text-[#FDBE33]' : 'text-white'
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        </div>

        <ul
          className={`hidden md:flex gap-8 ms-10 text-lg font-medium transition-all duration-500 ${
            isScrolled ? 'opacity-100' : 'opacity-100'
          }`}
        >
          <li>
            <Link
              to="/"
              className={`text-[16px] font-medium transition-colors duration-300 ${
                isScrolled ? 'hover:text-[#777777]' : 'text-[#FDBE33]'
              }`}
            >
              الصفحة الرئيسية
            </Link>
          </li>

          <li
            className="relative"
            onMouseEnter={() => setOpenDropdown('about')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              className={`flex items-center gap-1 text-[16px] font-medium transition-colors duration-300 ${
                isScrolled ? 'text-[#777777] hover:text-[#FDBE33]' : 'text-white hover:text-[#FDBE33]'
              }`}
            >
              عن المؤسسة
              <ChevronDown className="w-4 h-4" />
            </button>
            {openDropdown === 'about' && (
              <div className="absolute top-full right-0 mb-2 bg-white shadow-lg rounded-lg py-2 text-[16px] font-medium min-w-[200px] z-50">
                <Link to="/about" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#FDBE33] transition">
                  عن المؤسسة
                </Link>
                <Link to="/partnerships" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#FDBE33] transition">
                  المشاركات
                </Link>
                <Link to="/board" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#FDBE33] transition">
                  مجلس الأمناء
                </Link>
                <Link to="/library" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#FDBE33] transition">
                  المكتبة
                </Link>
              </div>
            )}
          </li>

          <li>
            <Link
              to="/news"
              className={`text-[16px] font-medium transition-colors duration-300 ${
                isScrolled ? 'text-[#777777] hover:text-[#FDBE33]' : 'text-white hover:text-[#FDBE33]'
              }`}
            >
              الأخبار
            </Link>
          </li>

          <li
            className="relative"
            onMouseEnter={() => setOpenDropdown('partners')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              className={`flex items-center gap-1 text-[16px] font-medium transition-colors duration-300 ${
                isScrolled ? 'text-[#777777] hover:text-[#FDBE33]' : 'text-white hover:text-[#FDBE33]'
              }`}
            >
              الجمعيات الشريكة
              <ChevronDown className="w-4 h-4" />
            </button>
            {openDropdown === 'partners' && (
              <div className="absolute top-full right-0 mb-2 bg-white shadow-lg rounded-lg py-2 text-[16px] font-medium min-w-[200px] z-50">
                <Link to="/partners" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#FDBE33] transition">
                  الجمعيات الشريكة
                </Link>
                <Link to="/protocols" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#FDBE33] transition">
                  البروتوكولات
                </Link>
              </div>
            )}
          </li>

          <li
            className="relative"
            onMouseEnter={() => setOpenDropdown('activities')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              className={`flex items-center gap-1 text-[16px] font-medium transition-colors duration-300 ${
                isScrolled ? 'text-[#777777] hover:text-[#FDBE33]' : 'text-white hover:text-[#FDBE33]'
              }`}
            >
              الأنشطة والفعاليات
              <ChevronDown className="w-4 h-4" />
            </button>
            {openDropdown === 'activities' && (
              <div className="absolute top-full right-0 mb-2 bg-white shadow-lg rounded-lg py-2 text-[16px] font-medium min-w-[200px] z-50">
                <Link to="/activities" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#FDBE33] transition">
                  الأنشطة والفعاليات
                </Link>
                <Link to="/achievements" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#FDBE33] transition">
                  الإنجازات
                </Link>
              </div>
            )}
          </li>

          <li
            className="relative"
            onMouseEnter={() => setOpenDropdown('donations')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              className={`flex items-center gap-1 text-[16px] font-medium transition-colors duration-300 ${
                isScrolled ? 'text-[#777777] hover:text-[#FDBE33]' : 'text-white hover:text-[#FDBE33]'
              }`}
            >
              قنوات التبرع
              <ChevronDown className="w-4 h-4" />
            </button>
            {openDropdown === 'donations' && (
              <div className="absolute top-full right-0 mb-2 bg-white shadow-lg rounded-lg py-2 text-[16px] font-medium min-w-[200px] z-50">
                <Link to="/donations" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#FDBE33] transition">
                  قنوات التبرع
                </Link>
                <Link to="/volunteer" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#FDBE33] transition">
                  التطوع
                </Link>
              </div>
            )}
          </li>

          <li>
            <Link
              to="/contact"
              className={`text-[16px] font-medium transition-colors duration-300 ${
                isScrolled ? 'text-[#777777] hover:text-[#FDBE33]' : 'text-white hover:text-[#FDBE33]'
              }`}
            >
              تواصل معنا
            </Link>
          </li>
        </ul>
      </div>

      
             {mobileMenuOpen && (
        <div className="md:hidden bg-[rgb(32,33,43)] text-white shadow-lg">
          <ul className="px-6 py-4 flex flex-col gap-4">
            <li>
              <Link
                to="/"
                className={`block text-[16px] font-medium ${mobileTextColor} hover:text-[#FDBE33]`}
                onClick={closeMobileMenu}
              >
                الصفحة الرئيسية
              </Link>
            </li>

            <li>
              <button
                className={`flex justify-between items-center w-full text-right text-[16px] font-medium py-1 ${mobileTextColor} hover:text-[#FDBE33]`}
                onClick={() => toggleMobileDropdown('about')}
              >
                عن المؤسسة
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${openDropdown === 'about' ? 'rotate-180' : ''}`}
                  style={{ color: mobileIconColor }}
                />
              </button>
              {openDropdown === 'about' && (
                <ul className="mt-2 space-y-2 pr-4">
                  <li>
                    <Link
                      to="/about"
                      className={`block text-gray-300 hover:text-[#FDBE33] ${mobileTextColor}`}
                      onClick={closeMobileMenu}
                    >
                      عن المؤسسة
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/partnerships"
                      className={`block text-gray-300 hover:text-[#FDBE33] ${mobileTextColor}`}
                      onClick={closeMobileMenu}
                    >
                      المشاركات
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/board"
                      className={`block text-gray-300 hover:text-[#FDBE33] ${mobileTextColor}`}
                      onClick={closeMobileMenu}
                    >
                      مجلس الأمناء
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/library"
                      className={`block text-gray-300 hover:text-[#FDBE33] ${mobileTextColor}`}
                      onClick={closeMobileMenu}
                    >
                      المكتبة
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <Link
                to="/news"
                className={`block text-[16px] font-medium ${mobileTextColor} hover:text-[#FDBE33]`}
                onClick={closeMobileMenu}
              >
                الأخبار
              </Link>
            </li>

            <li>
              <button
                className={`flex justify-between items-center w-full text-right text-[16px] font-medium py-1 ${mobileTextColor} hover:text-[#FDBE33]`}
                onClick={() => toggleMobileDropdown('partners')}
              >
                الجمعيات الشريكة
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${openDropdown === 'partners' ? 'rotate-180' : ''}`}
                  style={{ color: mobileIconColor }}
                />
              </button>
              {openDropdown === 'partners' && (
                <ul className="mt-2 space-y-2 pr-4">
                  <li>
                    <Link
                      to="/partners"
                      className={`block text-gray-300 hover:text-[#FDBE33] ${mobileTextColor}`}
                      onClick={closeMobileMenu}
                    >
                      الجمعيات الشريكة
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/protocols"
                      className={`block text-gray-300 hover:text-[#FDBE33] ${mobileTextColor}`}
                      onClick={closeMobileMenu}
                    >
                      البروتوكولات
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <button
                className={`flex justify-between items-center w-full text-right text-[16px] font-medium py-1 ${mobileTextColor} hover:text-[#FDBE33]`}
                onClick={() => toggleMobileDropdown('activities')}
              >
                الأنشطة والفعاليات
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${openDropdown === 'activities' ? 'rotate-180' : ''}`}
                  style={{ color: mobileIconColor }}
                />
              </button>
              {openDropdown === 'activities' && (
                <ul className="mt-2 space-y-2 pr-4">
                  <li>
                    <Link
                      to="/activities"
                      className={`block text-gray-300 hover:text-[#FDBE33] ${mobileTextColor}`}
                      onClick={closeMobileMenu}
                    >
                      الأنشطة والفعاليات
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/achievements"
                      className={`block text-gray-300 hover:text-[#FDBE33] ${mobileTextColor}`}
                      onClick={closeMobileMenu}
                    >
                      الإنجازات
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            {/* قنوات التبرع - موبايل */}
            <li>
              <button
                className={`flex justify-between items-center w-full text-right text-[16px] font-medium py-1 ${mobileTextColor} hover:text-[#FDBE33]`}
                onClick={() => toggleMobileDropdown('donations')}
              >
                قنوات التبرع
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${openDropdown === 'donations' ? 'rotate-180' : ''}`}
                  style={{ color: mobileIconColor }}
                />
              </button>
              {openDropdown === 'donations' && (
                <ul className="mt-2 space-y-2 pr-4">
                  <li>
                    <Link
                      to="/donations"
                      className={`block text-gray-300 hover:text-[#FDBE33] ${mobileTextColor}`}
                      onClick={closeMobileMenu}
                    >
                      قنوات التبرع
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/volunteer"
                      className={`block text-gray-300 hover:text-[#FDBE33] ${mobileTextColor}`}
                      onClick={closeMobileMenu}
                    >
                      التطوع
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <Link
                to="/contact"
                className={`block text-[16px] font-medium ${mobileTextColor} hover:text-[#FDBE33]`}
                onClick={closeMobileMenu}
              >
                تواصل معنا
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}



