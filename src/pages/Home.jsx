import { Link } from 'react-router-dom'

const PersonIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 16C20.4183 16 24 12.4183 24 8C24 3.58172 20.4183 0 16 0C11.5817 0 8 3.58172 8 8C8 12.4183 11.5817 16 16 16Z" fill="currentColor"/>
    <path d="M32 28.5714C32 24.381 24.8889 21 16 21C7.11111 21 0 24.381 0 28.5714V32H32V28.5714Z" fill="currentColor"/>
  </svg>
)

const LoopIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 2C8.268 2 2 8.268 2 16C2 23.732 8.268 30 16 30C23.732 30 30 23.732 30 16H26C26 21.523 21.523 26 16 26C10.477 26 6 21.523 6 16C6 10.477 10.477 6 16 6V11L24 6L16 1V6" fill="currentColor"/>
  </svg>
)

const RulerIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M28.707 2.293a1 1 0 00-1.414 0l-3 3-1.414-1.414L3 23.757V29h5.243l19.878-19.878-1.414-1.415 3-3a1 1 0 000-1.414zM7.414 27H5v-2.414l11.586-11.586 2.414 2.414L7.414 27z" fill="currentColor"/>
  </svg>
)

const HeadsetIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 2C8.268 2 2 8.268 2 16V26C2 28.209 3.791 30 6 30H10V16H6V16C6 10.477 10.477 6 16 6C21.523 6 26 10.477 26 16V16H22V30H26C28.209 30 30 28.209 30 26V16C30 8.268 23.732 2 16 2Z" fill="currentColor"/>
  </svg>
)

const StopwatchIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 4C9.373 4 4 9.373 4 16C4 22.627 9.373 28 16 28C22.627 28 28 22.627 28 16C28 9.373 22.627 4 16 4ZM17 17H11V15H15V8H17V17Z" fill="currentColor"/>
    <path d="M18 1V3H14V1H18Z" fill="currentColor"/>
  </svg>
)

const ClipboardIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 2H18.82C18.41 0.84 17.31 0 16 0C14.69 0 13.59 0.84 13.18 2H10C8.9 2 8 2.9 8 4V28C8 29.1 8.9 30 10 30H22C23.1 30 24 29.1 24 28V4C24 2.9 23.1 2 22 2ZM16 2C16.55 2 17 2.45 17 3C17 3.55 16.55 4 16 4C15.45 4 15 3.55 15 3C15 2.45 15.45 2 16 2ZM20 22H12V20H20V22ZM20 18H12V16H20V18ZM20 14H12V12H20V14Z" fill="currentColor"/>
  </svg>
)

function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-black text-white py-12 md:py-20">
        <div className="container flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Building stellar websites for early stage startups</h1>
            <p className="mb-10 text-gray-300 max-w-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex gap-6 items-center">
              <Link to="/work" className="px-10 py-4 bg-yellow text-black font-bold rounded-full">View our work</Link>
              <Link to="/pricing" className="text-white font-bold hover:text-yellow">
                View Pricing &rarr;
              </Link>
            </div>
          </div>
          <div className="flex-1">
            <img src="/images/Home page/Illustration.png" alt="Hero Illustration" className="w-full" />
          </div>
        </div>
      </section>


      {/* View Our Projects Section */}
      <section className="py-20">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl md:text-4xl font-bold max-w-md">View our projects</h2>
            <Link to="/work" className="text-black font-bold hover:text-blue">
              View More &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8">
            <div className="relative rounded-xl overflow-hidden bg-black text-white p-10 flex flex-col justify-end min-h-[400px]">
              <img src="/images/Home page/Rectangle 1313.png" alt="Workhub" className="absolute inset-0 w-full h-full object-cover opacity-50" />
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Workhub office Webflow Webflow Design</h3>
                <p className="mb-6 text-gray-300 max-w-sm">Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam</p>
                <Link to="/work" className="text-yellow font-bold hover:underline">View project &rarr;</Link>
              </div>
            </div>
            
            <div className="flex flex-col gap-8">
              <div className="relative rounded-xl overflow-hidden bg-black text-white p-8 flex flex-col justify-end h-[280px]">
                <img src="/images/Home page/Card.png" alt="Unisaas" className="absolute inset-0 w-full h-full object-cover opacity-50" />
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-2">Unisaas Website Design</h3>
                  <Link to="/work" className="text-yellow font-bold hover:underline">View portfolio &rarr;</Link>
                </div>
              </div>
              <div className="relative rounded-xl overflow-hidden bg-black text-white p-8 flex flex-col justify-end h-[280px]">
                <img src="/images/Home page/Card (1).png" alt="Church" className="absolute inset-0 w-full h-full object-cover opacity-50" />
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-2">Church Website Design</h3>
                  <Link to="/work" className="text-yellow font-bold hover:underline">View project &rarr;</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 md:py-20 bg-grey">
        <div className="container">
          <p className="text-center text-blue font-bold uppercase mb-2">Features</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 max-w-xl mx-auto">
            Design that solves problems, one product at a time
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Uses Client First', desc: 'Euismod faucibus turpis eu gravida mi. Pellentesque interdum neque.' },
              { title: 'Two Free Revision Round', desc: 'Euismod faucibus turpis eu gravida mi. Pellentesque interdum neque.' },
              { img: '/images/Home page/Icon.png', title: 'Template Customization', desc: 'Euismod faucibus turpis eu gravida mi. Pellentesque interdum neque.' },
              { img: '/images/Home page/Icon (1).png', title: '24/7 Support', desc: 'Euismod faucibus turpis eu gravida mi. Pellentesque interdum neque.' },
              { img: '/images/Home page/Icon (2).png', title: 'Quick Delivery', desc: 'Euismod faucibus turpis eu gravida mi. Pellentesque interdum neque.' },
              { title: 'Hands-on approach', desc: 'Euismod faucibus turpis eu gravida mi. Pellentesque interdum neque.' },
            ].map((feature, index) => (
              <div key={index} className="bg-white p-6 md:p-12 rounded-xl">
                {feature.img && (
                  <div className="mb-6">
                    <img src={feature.img} alt={feature.title} className="w-10 h-10 object-contain" />
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What our clients say about us</h2>
            <p className="text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl md:text-3xl font-bold mb-10 leading-relaxed">
              "The best agency we’ve worked with so far. They understand our product and are able to add new features with a great focus."
            </h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img src="/images/Home page/download.png" alt="Jenny Wilson" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold">Jenny Wilson</p>
                  <p className="text-sm text-gray-500">Vice President</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-grey transition-colors">
                  &larr;
                </button>
                <button className="w-12 h-12 rounded-full bg-blue text-white flex items-center justify-center hover:bg-opacity-90 transition-colors">
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}




export default Home

