import { useState } from 'react';
import { motion } from 'framer-motion';
import { Scissors, Trees, Sparkles, Instagram, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5DC]">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-[#8DAA91]" />
              <span className="text-2xl font-bold text-[#2C3E50]">Şanslı Patiler</span>
            </div>

            <div className="hidden md:flex gap-8">
              <button onClick={() => scrollToSection('services')} className="text-[#2C3E50] hover:text-[#8DAA91] transition-colors font-medium">Hizmetler</button>
              <button onClick={() => scrollToSection('garden')} className="text-[#2C3E50] hover:text-[#8DAA91] transition-colors font-medium">Bahçe</button>
              <button onClick={() => scrollToSection('gallery')} className="text-[#2C3E50] hover:text-[#8DAA91] transition-colors font-medium">Galeri</button>
              <button onClick={() => scrollToSection('contact')} className="text-[#2C3E50] hover:text-[#8DAA91] transition-colors font-medium">İletişim</button>
            </div>

            <button
              className="md:hidden text-[#2C3E50]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('services')} className="block w-full text-left text-[#2C3E50] hover:text-[#8DAA91] transition-colors font-medium py-2">Hizmetler</button>
              <button onClick={() => scrollToSection('garden')} className="block w-full text-left text-[#2C3E50] hover:text-[#8DAA91] transition-colors font-medium py-2">Bahçe</button>
              <button onClick={() => scrollToSection('gallery')} className="block w-full text-left text-[#2C3E50] hover:text-[#8DAA91] transition-colors font-medium py-2">Galeri</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-[#2C3E50] hover:text-[#8DAA91] transition-colors font-medium py-2">İletişim</button>
            </div>
          </div>
        )}
      </nav>

      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1920&q=80"
            alt="Happy dog in garden"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Dostunuz İçin Şık Bir Dokunuş, Doğal Bir Mola.
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Profesyonel kuaför hizmetleri ve geniş bahçemizle patili dostlarınıza VIP konforu sunuyoruz.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('services')}
              className="bg-[#8DAA91] hover:bg-[#7A9A81] text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Keşfet
            </button>
            <a
              href="https://wa.me/905551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-50 text-[#8DAA91] px-8 py-4 rounded-2xl font-semibold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              İletişime Geç
            </a>
          </div>
        </motion.div>
      </section>

      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">Hizmetlerimiz</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dostlarınız için özenle hazırlanmış premium hizmetler
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#F5F5DC] rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group"
            >
              <div className="bg-[#8DAA91] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Scissors className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Pet Kuaför</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Profesyonel tıraş, bakım, banyo ve tırnak kesimi hizmetleri. Her ırka özel bakım teknikleri.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8DAA91] rounded-full"></span>
                  Irka özel tıraş ve şekillendirme
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8DAA91] rounded-full"></span>
                  Aromaterapi banyo
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8DAA91] rounded-full"></span>
                  Tırnak ve kulak bakımı
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#F5F5DC] rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group"
            >
              <div className="bg-[#8DAA91] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Trees className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Pet Garden</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Doğayla iç içe, geniş ve güvenli bahçemizde sosyalleşme ve oyun alanı.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8DAA91] rounded-full"></span>
                  Güvenli ve yeşil alan
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8DAA91] rounded-full"></span>
                  Sosyalleşme imkanı
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8DAA91] rounded-full"></span>
                  Doğal ortam
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-[#F5F5DC] rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group"
            >
              <div className="bg-[#8DAA91] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Spa & Terapi</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Rahatlatıcı masaj ve aromaterapi ile dostlarınız için huzurlu bir deneyim.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8DAA91] rounded-full"></span>
                  Aromaterapi seansları
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8DAA91] rounded-full"></span>
                  Rahatlatıcı masaj
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8DAA91] rounded-full"></span>
                  Stres azaltıcı terapi
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="garden" className="py-20 px-4 bg-[#F5F5DC]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-6">Doğal Bahçemiz</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Şehrin gürültüsünden uzak, yeşilliklerle çevrili geniş bahçemiz, patili dostlarınızın kuaför öncesi ve sonrası rahatlamaları için özel olarak tasarlandı.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Güvenli çitlerle çevrili alanımızda, dostlarınız özgürce koşabilir, diğer hayvanlarla sosyalleşebilir ve doğanın tadını çıkarabilir.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="bg-[#8DAA91] p-2 rounded-lg mt-1">
                    <Trees className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2C3E50] mb-1">Geniş ve Güvenli Alan</h4>
                    <p className="text-gray-600">Çitlerle çevrili, kontrollü ve güvenli oyun alanı</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#8DAA91] p-2 rounded-lg mt-1">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2C3E50] mb-1">Doğal Ortam</h4>
                    <p className="text-gray-600">Yeşillikler içinde, temiz hava ve doğal zemin</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&q=80"
                alt="Garden view"
                className="rounded-2xl shadow-lg h-64 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80"
                alt="Happy dog playing"
                className="rounded-2xl shadow-lg h-64 object-cover mt-8"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section id="gallery" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">Galeri</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Mutlu anlardan kareler
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400&q=80',
              'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80',
              'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80',
              'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80',
              'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&q=80',
              'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&q=80',
              'https://images.unsplash.com/photo-1534351450181-ea9f78427fe8?w=400&q=80',
              'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&q=80',
            ].map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-64 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#2C3E50] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-[#8DAA91]" />
              <span className="text-2xl font-bold">Şanslı Patiler</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Patili dostlarınız için şehrin en şık ve doğal kuaför & bahçe hizmeti.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">İletişim</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#8DAA91] mt-1 flex-shrink-0" />
                <p className="text-gray-300">Zekeriyaköy, İstanbul</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#8DAA91] mt-1 flex-shrink-0" />
                <p className="text-gray-300">+90 555 123 4567</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#8DAA91] mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>Pazartesi - Cumartesi: 09:00 - 19:00</p>
                  <p>Pazar: 10:00 - 17:00</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Sosyal Medya</h3>
            <div className="flex gap-4">
              <a href="#" className="bg-[#8DAA91] p-3 rounded-full hover:bg-[#7A9A81] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-[#8DAA91] p-3 rounded-full hover:bg-[#7A9A81] transition-colors">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>&copy; 2024 Şanslı Patiler Pet Kuaför & Garden. Tüm hakları saklıdır.</p>
        </div>
      </footer>

      <a
        href="https://wa.me/905551234567"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20BD5A] transition-all z-50 animate-pulse hover:animate-none hover:scale-110"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}

export default App;
