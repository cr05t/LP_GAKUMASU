import { Sparkles, Star } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-gradient-to-br from-pink-50 via-pink-100 to-purple-50 dark:bg-gradient-to-br dark:from-pink-950 dark:via-purple-950 dark:to-pink-900 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-gradient-to-r from-pink-50/95 via-purple-50/95 to-pink-100/95 dark:bg-gradient-to-r dark:from-pink-950/95 dark:via-purple-950/95 dark:to-pink-900/95 backdrop-blur-sm transition-all duration-300 border-b border-pink-300 dark:border-pink-700 shadow-md shadow-pink-100 dark:shadow-pink-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-pink-400 animate-pulse" />
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500" style={{ fontFamily: "'Zen Old Mincho', serif" }}>学園</span>
                <span className="text-xs tracking-widest text-pink-500 dark:text-pink-400">THE IDOLM@STER</span>
              </div>
              <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
              <div className="h-8 w-px bg-pink-300 dark:bg-pink-600 mx-2"></div>
              <span className="text-sm font-bold text-pink-600 dark:text-pink-300 hidden sm:block">公式サイト</span>
            </div>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="group flex items-center gap-2 px-4 py-2 rounded-full hover:bg-pink-200 dark:hover:bg-pink-800 transition-colors"
            >
              <span className="text-sm font-bold tracking-widest text-pink-500 dark:text-pink-400 group-hover:text-pink-600 dark:group-hover:text-pink-300 transition-colors">MENU</span>
              <div className="w-8 h-8 flex flex-col justify-center items-end gap-1.5">
                <span className="w-6 h-0.5 bg-pink-500 dark:bg-pink-400 group-hover:bg-pink-600 dark:group-hover:bg-pink-300 transition-colors"></span>
                <span className="w-4 h-0.5 bg-pink-500 dark:bg-pink-400 group-hover:bg-pink-600 dark:group-hover:bg-pink-300 transition-colors"></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center md:justify-end bg-black/50 backdrop-blur-sm pt-20 px-4 md:pr-4" onClick={() => setIsMenuOpen(false)}>
          <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 dark:from-pink-950 dark:via-purple-950 dark:to-pink-900 rounded-3xl shadow-2xl w-full max-w-md md:max-w-md p-6 md:p-8 relative mt-4" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-pink-200 dark:bg-pink-800 hover:bg-pink-300 dark:hover:bg-pink-700 transition-colors"
            >
              <span className="material-icons text-pink-600 dark:text-pink-300">close</span>
            </button>

            {/* Menu Title */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 dark:from-pink-300 dark:via-purple-300 dark:to-pink-400 flex items-center justify-center gap-2" style={{ fontFamily: "'Zen Old Mincho', serif" }}>
                <Sparkles className="w-8 h-8 text-pink-400 animate-pulse" />
                MENU
                <Star className="w-8 h-8 text-purple-400 animate-pulse" />
              </h2>
            </div>

            {/* Menu Items */}
            <div className="space-y-4">
              {/* 最新情報 */}
              <a href="#news" className="block bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 group" onClick={() => setIsMenuOpen(false)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center">
                      <span className="material-icons text-white">newspaper</span>
                    </div>
                    <span className="text-xl font-bold text-gray-800 dark:text-gray-100 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">最新情報</span>
                  </div>
                  <span className="material-icons text-pink-400 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </div>
              </a>

              {/* IDOL */}
              <a href="#idol" className="block bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 group" onClick={() => setIsMenuOpen(false)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="material-icons text-white">stars</span>
                    </div>
                    <span className="text-xl font-bold text-gray-800 dark:text-gray-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">IDOL</span>
                  </div>
                  <span className="material-icons text-purple-400 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </div>
              </a>

              {/* OFFICIAL SOCIAL */}
              <a href="#social" className="block bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 group" onClick={() => setIsMenuOpen(false)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-full flex items-center justify-center">
                      <span className="material-icons text-white">share</span>
                    </div>
                    <span className="text-xl font-bold text-gray-800 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">OFFICIAL SOCIAL</span>
                  </div>
                  <span className="material-icons text-indigo-400 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </div>
              </a>

              {/* ゲーム情報 */}
              <a href="#game-info" className="block bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 group" onClick={() => setIsMenuOpen(false)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                      <span className="material-icons text-white">videogame_asset</span>
                    </div>
                    <span className="text-xl font-bold text-gray-800 dark:text-gray-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">ゲーム情報</span>
                  </div>
                  <span className="material-icons text-orange-400 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="relative pt-20 overflow-hidden min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pink-50 via-purple-50 to-white dark:from-pink-950 dark:via-purple-950 dark:to-[#0F172A]">
        {/* Floating Sparkles */}
        <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden">
          <Sparkles className="absolute top-20 left-4 sm:left-10 w-6 sm:w-8 h-6 sm:h-8 text-pink-300 animate-pulse" style={{ animationDelay: '0s' }} />
          <Star className="absolute top-40 right-10 sm:right-20 w-5 sm:w-6 h-5 sm:h-6 text-purple-300 animate-pulse" style={{ animationDelay: '0.5s' }} />
          <Sparkles className="absolute top-60 left-1/4 w-5 sm:w-6 h-5 sm:h-6 text-pink-400 animate-pulse" style={{ animationDelay: '1s' }} />
          <Star className="absolute bottom-40 right-1/3 w-6 sm:w-8 h-6 sm:h-8 text-purple-400 animate-pulse" style={{ animationDelay: '1.5s' }} />
          <Sparkles className="absolute top-1/3 right-4 sm:right-10 w-6 sm:w-7 h-6 sm:h-7 text-pink-300 animate-pulse" style={{ animationDelay: '2s' }} />
          <Star className="absolute bottom-60 left-1/3 w-4 sm:w-5 h-4 sm:h-5 text-purple-300 animate-pulse" style={{ animationDelay: '0.3s' }} />
        </div>
        
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full overflow-hidden">
            <iframe
              className="absolute top-1/2 left-1/2 w-[300%] h-[300%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              src="https://www.youtube.com/embed/Mb4ToEslrhI?autoplay=1&mute=1&loop=1&playlist=Mb4ToEslrhI&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1"
              title="Background Video"
              allow="autoplay; encrypted-media"
              style={{ opacity: 0.6 }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-pink-50/30 via-purple-500/50 to-white dark:via-purple-950/50 dark:to-[#0F172A]"></div>
          </div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-10">
          <div className="relative inline-block mb-8">
            <h1 className="brush-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 dark:from-pink-300 dark:via-purple-300 dark:to-pink-400 relative z-10 leading-tight drop-shadow-lg">
              君と<br/>出会い、<br/>夢に翔ける
            </h1>
            <div className="absolute -top-4 sm:-top-8 -right-4 sm:-right-8 w-24 sm:w-32 h-24 sm:h-32 bg-pink-400/30 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 sm:-bottom-8 -left-4 sm:-left-8 w-28 sm:w-36 h-28 sm:h-36 bg-purple-400/30 rounded-full blur-2xl"></div>
            <Sparkles className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 w-8 sm:w-10 h-8 sm:h-10 text-pink-400 animate-pulse" />
            <Star className="absolute -bottom-2 sm:-bottom-4 -left-2 sm:-left-4 w-6 sm:w-8 h-6 sm:h-8 text-purple-400 animate-pulse" />
          </div>
          
          <div className="relative w-full max-w-[180px] sm:max-w-[240px] mx-auto mb-12 transform hover:scale-105 transition-transform duration-700">
            <img 
              alt="Main Heroine Character" 
              className="w-full h-auto rounded-lg shadow-xl rotate-1 hover:rotate-0 transition-all duration-500 ring-1 ring-pink-200 dark:ring-pink-700" 
              src="https://gakuen.idolmaster-official.jp/assets/img/webclip.png"
            />
            {/* Sparkles around image */}
            <Sparkles className="absolute -top-1 -right-1 w-4 sm:w-5 h-4 sm:h-5 text-yellow-400 animate-pulse" />
            <Star className="absolute top-4 sm:top-6 -left-1 w-3 sm:w-4 h-3 sm:h-4 text-pink-400 animate-pulse" />
            <Sparkles className="absolute -bottom-1 -right-1 w-3 sm:w-4 h-3 sm:h-4 text-purple-400 animate-pulse" />
          </div>
        </div>
        
        <div className="relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-6 mt-8 sm:mt-16 mb-12 sm:mb-16">
          <a className="block transform hover:-translate-y-1 transition-transform" href="#">
            <div className="bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500 rounded-xl p-1 shadow-lg shadow-pink-300 dark:shadow-pink-900/50 flex items-center overflow-hidden relative">
              <div className="absolute left-0 top-0 h-full w-24 bg-purple-300 opacity-30 transform -skew-x-12"></div>
              <div className="flex-1 flex justify-center items-center py-3 sm:py-4 px-4 sm:px-6 md:px-12 gap-2">
                <Sparkles className="w-5 sm:w-6 h-5 sm:h-6 text-white animate-pulse" />
                <span className="text-white font-black text-base sm:text-lg md:text-xl lg:text-2xl italic tracking-wider drop-shadow-md whitespace-nowrap">プロデュースを始める</span>
                <span className="material-icons text-white ml-1 sm:ml-2 text-xl sm:text-2xl">open_in_new</span>
              </div>
            </div>
          </a>
        </div>
      </header>

      {/* News Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 dark:bg-gradient-to-br dark:from-pink-950 dark:via-purple-950 dark:to-pink-900 relative overflow-hidden" id="news">
        <div className="absolute top-0 right-0 text-[10rem] font-black text-pink-200 dark:text-pink-800 opacity-30 select-none pointer-events-none -translate-y-1/2 translate-x-1/4">NEWS</div>
        {/* Sparkles decoration */}
        <Sparkles className="absolute top-10 left-10 w-12 h-12 text-pink-300 animate-pulse" />
        <Star className="absolute bottom-20 right-20 w-10 h-10 text-purple-300 animate-pulse" />
        
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 dark:from-pink-300 dark:to-purple-300" style={{ fontFamily: "'Zen Old Mincho', serif" }}>最新情報</h2>
              <Sparkles className="w-8 h-8 text-pink-400 animate-pulse" />
            </div>
            <a className="text-pink-600 dark:text-pink-400 font-bold hover:underline flex items-center gap-1" href="#">
              VIEW ALL <span className="material-icons text-sm">arrow_forward</span>
            </a>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group cursor-pointer">
              <div className="relative h-48 overflow-hidden">
                <img 
                  alt="News thumbnail" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src="https://img.youtube.com/vi/0Goji89GFX0/maxresdefault.jpg"
                />
                <div className="absolute top-4 left-4 bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">EVENT</div>
              </div>
              <div className="p-6">
                <div className="text-[#FF9100] font-bold text-sm mb-2">2025.12.26</div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 line-clamp-2 group-hover:text-[#FF9100] transition-colors">
                  【学マス】CM「引き放題って…好き？ ことね＆星南編」【アイドルマスター】
                </h3>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group cursor-pointer">
              <div className="relative h-48 overflow-hidden">
                <img 
                  alt="News thumbnail" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src="https://gakuen.idolmaster-official.jp/assets/img/common/logo_color_w.png"
                />
                <div className="absolute top-4 left-4 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">UPDATE</div>
              </div>
              <div className="p-6">
                <div className="text-[#FF9100] font-bold text-sm mb-2">2025.12.26</div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 line-clamp-2 group-hover:text-[#FF9100] transition-colors">
                  年末年始の特別ログインボーナスについて
                </h3>
              </div>
            </div>
          </div>
          
          <div className="mt-12">
            <a className="block bg-gradient-to-r from-yellow-500 to-orange-600 rounded-lg p-4 text-center text-white font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5" href="#">
              DMM GAMES版「学アイドルマスター」公式サイト
              <span className="material-icons align-middle ml-2 text-sm">open_in_new</span>
            </a>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-24 bg-white dark:bg-[#0F172A] relative overflow-hidden" id="idol">
        <div className="absolute left-8 top-20 vertical-text text-6xl text-gray-100 dark:text-gray-800 pointer-events-none select-none hidden md:block" style={{ fontFamily: "'Zen Old Mincho', serif" }}>
          プロデューサー科
        </div>
        
        <div className="max-w-7xl mx-auto px-4">
          {/* First Content Block */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-32">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-[#FF9100] rounded-tl-3xl"></div>
              <div className="rounded-2xl shadow-2xl w-full aspect-video overflow-hidden">
                <img 
                  alt="School Scenery" 
                  className="w-full h-full object-cover" 
                  src="https://gakuen.idolmaster-official.jp/assets/img/top/intro/pic_1_pc.png"
                  style={{ transform: 'scale(2) translateY(-9.375%)', transformOrigin: 'top left' }}
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-[#FF9100] rounded-br-3xl"></div>
            </div>
            
            <div className="w-full md:w-1/2 md:pl-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6" style={{ fontFamily: "'Zen Old Mincho', serif" }}>
                わしは十王邦夫。<br/>
                この初星学園の学園長じゃ。
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                アイドルを育るための学び舎がある。<br/>
                君に、プロデューサー科の生徒として、アイドル科の生徒をプロデュースしてもらう。
              </p>
              <a className="inline-block border-2 border-[#FF9100] text-[#FF9100] hover:bg-[#FF9100] hover:text-white px-10 py-3 rounded-full font-bold transition-all duration-300 tracking-widest" href="#">
                MORE
              </a>
            </div>
          </div>
          
          {/* Idol Characters Section - 3 Column Layout */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <div className="inline-block px-4 py-1 bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900 dark:to-purple-900 rounded-full text-xs font-bold text-pink-600 dark:text-pink-300 mb-4 tracking-widest">IDOL DEPT.</div>
              <Sparkles className="inline-block w-8 h-8 text-pink-400 animate-pulse ml-2" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* 花海 咲季 */}
              <div className="group">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-tr from-pink-200 to-purple-100 dark:from-pink-800 dark:to-purple-700 rounded-2xl transform group-hover:scale-105 transition-transform duration-500 blur-xl opacity-50"></div>
                  <img 
                    alt="花海 咲季" 
                    className="relative z-10 w-full h-80 object-cover rounded-2xl shadow-lg" 
                    src="https://gakuen.idolmaster-official.jp/assets/img/idol/saki/default_pc.png"
                    style={{ objectPosition: '2% center' }}
                  />
                  <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-pink-300 animate-pulse" />
                  <Star className="absolute -bottom-2 -left-2 w-6 h-6 text-pink-400 animate-pulse" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-3" style={{ fontFamily: "'Zen Old Mincho', serif" }}>
                    花海 咲季
                  </h3>
                  <p className="text-base font-bold text-pink-600 dark:text-pink-400 mb-4">
                    「わたしは勝負が好き！<br/>
                    勝つのが好き<br/>
                    負けるのがだ～いッキラい！！」
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    入学試験首席の新入生。勝ち気で負けず嫌いな元アスリート。幼少時から物覚えが良く、なにをやらせても上手にこなす神童だった。妹の花海佑芽とは大の仲良しで、様々なスポーツで競い合ってきたライバル同士でもある。佑芽の才能を誰よりも高く評価し、恐れている。
                  </p>
                  <a className="inline-block border-2 border-pink-400 text-pink-600 dark:text-pink-400 hover:bg-pink-400 hover:text-white px-8 py-2 rounded-full font-bold transition-all duration-300 text-sm" href="#">
                    MORE
                  </a>
                </div>
              </div>

              {/* 月村 手毬 */}
              <div className="group">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-200 to-indigo-100 dark:from-purple-800 dark:to-indigo-700 rounded-2xl transform group-hover:scale-105 transition-transform duration-500 blur-xl opacity-50"></div>
                  <img 
                    alt="月村 手毬" 
                    className="relative z-10 w-full h-80 object-cover rounded-2xl shadow-lg" 
                    src="https://gakuen.idolmaster-official.jp/assets/img/idol/temari/default_pc.png"
                    style={{ objectPosition: '2% center' }}
                  />
                  <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-purple-400 animate-pulse" />
                  <Star className="absolute -bottom-2 -left-2 w-6 h-6 text-indigo-400 animate-pulse" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-3" style={{ fontFamily: "'Zen Old Mincho', serif" }}>
                    月村 手毬
                  </h3>
                  <p className="text-base font-bold text-purple-600 dark:text-purple-400 mb-4">
                    「夢？いいえ、必ず達成する目標です。」<br/><br/><br/>
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    中等部ナンバーワンアイドルと呼ばれていた元エリートクールでストイックな皮肉屋と思いきや、甘えん坊で怠け者なトラブルメーカーでもある。二面性のある少女。嫌いな自分と決別し、自分自身を好でいるために、トップアイドルを目指している。
                  </p>
                  <a className="inline-block border-2 border-purple-400 text-purple-600 dark:text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-2 rounded-full font-bold transition-all duration-300 text-sm" href="#">
                    MORE
                  </a>
                </div>
              </div>

              {/* 藤田 ことね */}
              <div className="group">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-tr from-orange-200 to-yellow-100 dark:from-orange-800 dark:to-yellow-700 rounded-2xl transform group-hover:scale-105 transition-transform duration-500 blur-xl opacity-50"></div>
                  <img 
                    alt="藤田 ことね" 
                    className="relative z-10 w-full h-80 object-cover rounded-2xl shadow-lg" 
                    src="https://gakuen.idolmaster-official.jp/assets/img/idol/kotone/default_pc.png"
                    style={{ objectPosition: '2% center' }}
                  />
                  <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-orange-400 animate-pulse" />
                  <Star className="absolute -bottom-2 -left-2 w-6 h-6 text-yellow-400 animate-pulse" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-3" style={{ fontFamily: "'Zen Old Mincho', serif" }}>
                    藤田 ことね
                  </h3>
                  <p className="text-base font-bold text-orange-600 dark:text-orange-400 mb-4">
                    「褒められるのが好き！<br/>
                    褒めてくれる人が好きっ！<br/>
                    ファンのみんなが、だぁ～い好きっ♪」
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    「お金を稼げるアイドル」を夢見る、がめつい女の子。人生一発逆転の手段としてアイドルを目指している。成績が悪く自己評価が低いが、可愛い顔には自信アリ。なぜか過大評価してくる生徒会長・星南のことがちっぴり苦手。<br/><br/>
                  </p>
                  <a className="inline-block border-2 border-orange-400 text-orange-600 dark:text-orange-400 hover:bg-orange-400 hover:text-white px-8 py-2 rounded-full font-bold transition-all duration-300 text-sm" href="#">
                    MORE
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Section */}
      <section className="py-20 bg-white dark:bg-[#0F172A] text-center" id="social">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl text-gray-500 dark:text-gray-400 mb-12 tracking-widest" style={{ fontFamily: "'Zen Old Mincho', serif" }}>OFFICIAL SOCIAL</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* X (Twitter) */}
            <a className="flex flex-col items-center gap-4 px-6 py-8 bg-gradient-to-br from-gray-800 to-black hover:from-gray-700 hover:to-gray-900 text-white rounded-xl font-bold transition-all shadow-lg transform hover:-translate-y-1" href="#">
              <div className="text-5xl">𝕏</div>
              <span className="text-base leading-relaxed">公式X<br/>（旧：Twitter）<br/>アカウント</span>
            </a>

            {/* Discord */}
            <a className="flex flex-col items-center gap-4 px-6 py-8 bg-gradient-to-br from-[#5865F2] to-[#4752C4] hover:from-[#4752C4] hover:to-[#3C45A5] text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 dark:shadow-none transform hover:-translate-y-1" href="#">
              <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              <span className="text-base leading-relaxed">公式Discord<br/>アカウント</span>
            </a>

            {/* YouTube */}
            <a className="flex flex-col items-center gap-4 px-6 py-8 bg-gradient-to-br from-[#FF0000] to-[#CC0000] hover:from-[#CC0000] hover:to-[#990000] text-white rounded-xl font-bold transition-all shadow-lg shadow-red-200 dark:shadow-none transform hover:-translate-y-1" href="#">
              <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span className="text-base leading-relaxed">公式Youtube<br/>チャンネル</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F3F4F6] dark:bg-[#1E293B] border-t border-gray-200 dark:border-gray-800 pt-20 pb-10" id="game-info">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex justify-center mb-12">
            <div className="text-center">
              <img 
                src="https://gakuen.idolmaster-official.jp/assets/img/common/logo_color_w.png" 
                alt="学園アイドルマスター" 
                className="h-32 w-auto mx-auto"
              />
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm mb-12">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 text-sm">
              <div className="flex flex-col border-b border-gray-100 dark:border-gray-700 pb-2">
                <dt className="text-gray-500 dark:text-gray-400 font-bold mb-1">タイトル</dt>
                <dd className="text-gray-800 dark:text-gray-200 font-medium">学園アイドルマスター</dd>
              </div>
              <div className="flex flex-col border-b border-gray-100 dark:border-gray-700 pb-2">
                <dt className="text-gray-500 dark:text-gray-400 font-bold mb-1">ジャンル</dt>
                <dd className="text-gray-800 dark:text-gray-200 font-medium">歌とダンスが上手くなるアイドル育成シミュレーション</dd>
              </div>
              <div className="flex flex-col border-b border-gray-100 dark:border-gray-700 pb-2">
                <dt className="text-gray-500 dark:text-gray-400 font-bold mb-1">価格</dt>
                <dd className="text-gray-800 dark:text-gray-200 font-medium">基本無料 ※一部有料アイテムがございます。</dd>
              </div>
              <div className="flex flex-col border-b border-gray-100 dark:border-gray-700 pb-2">
                <dt className="text-gray-500 dark:text-gray-400 font-bold mb-1">配信プラットフォーム</dt>
                <dd className="text-gray-800 dark:text-gray-200 font-medium">App Store, Google Play, DMM GAMES</dd>
              </div>
              <div className="flex flex-col md:col-span-2 border-b border-gray-100 dark:border-gray-700 pb-2">
                <dt className="text-gray-500 dark:text-gray-400 font-bold mb-1">配信日</dt>
                <dd className="text-gray-800 dark:text-gray-200 font-medium">2024年5月16日</dd>
              </div>
            </dl>
          </div>
          
          <div className="text-xs text-gray-500 dark:text-gray-400 space-y-2 mb-8 text-center leading-relaxed">
            <p>※Google Play は Google LLC の商標です</p>
            <p>※AppleとAppleのロゴ、App Storeは、米国およびその他の国で登録されたApple Inc.の商標です。</p>
            <p>※画像や動画は開発中のものです。</p>
          </div>
          
          <div className="border-t border-gray-200 dark:border-gray-700 pt-8 flex flex-col items-center">
            <div className="flex flex-wrap justify-center gap-6 mb-6 text-xs text-gray-500 font-bold">
              <a className="hover:text-[#FF9100]" href="#">バンダイナムコエンターテインメント公式サイト</a>
              <a className="hover:text-[#FF9100]" href="#">プライバシーポリシー</a>
              <a className="hover:text-[#FF9100]" href="#">クッキーポリシー</a>
              <a className="hover:text-[#FF9100]" href="#">ゲーム実況ポリシー</a>
            </div>
            <div className="bg-orange-500 text-white font-bold text-xs px-2 py-1 transform -skew-x-12 mb-4">
              BANDAI NAMCO
            </div>
            <p className="text-xs text-gray-400 text-center">
              THE IDOLM@STER™&amp; ©Bandai Namco Entertainment Inc.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}