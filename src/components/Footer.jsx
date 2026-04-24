import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="container">
        <div className="flex flex-col lg:flex-row justify-between gap-16 mb-16">
          <div className="flex-1 max-w-md">
            <div className="text-3xl font-bold mb-6">{`{Finsweet`}</div>
            <p className="text-gray-400 mb-8">
              We are always open to discuss your project and improve your online presence.
            </p>
            
            <div className="bg-yellow text-black p-8 flex flex-col md:flex-row gap-8 rounded-2xl">
              <div>
                <p className="font-bold mb-1">Email me at</p>
                <p className="text-black">contact@website.com</p>
              </div>
              <div>
                <p className="font-bold mb-1">Call us</p>
                <p className="text-black">0927 6277 2852</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-bold mb-4">Lets Talk!</h2>
            <p className="text-gray-400 mb-6">
              We are always open to discuss your project, improve your online presence and help with your UX/UI design challenges.
            </p>
            <div className="flex gap-6">
              {[
                { name: 'facebook', icon: 'fab fa-facebook' },
                { name: 'twitter', icon: 'fab fa-twitter' },
                { name: 'instagram', icon: 'fab fa-instagram' },
                { name: 'linkedin', icon: 'fab fa-linkedin' },
              ].map((social) => (
                <a key={social.name} href="#" className="text-white hover:text-yellow transition-colors text-xl">
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">Copyright 2026, Finsweet.com</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link to="/" className="hover:text-white">Home</Link>
            <Link to="/about-us" className="hover:text-white">About us</Link>
            <Link to="/work" className="hover:text-white">Work</Link>
            <Link to="/pricing" className="hover:text-white">Pricing</Link>
            <Link to="/blog" className="hover:text-white">Blog</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer







