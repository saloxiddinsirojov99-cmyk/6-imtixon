import { useState } from 'react'
import { Link } from 'react-router-dom'

function Work() {
  const [filter, setFilter] = useState('All')
  
  const projects = [
    { 
      title: "Template 1", 
      image: "/images/Work/image1.png", 
      category: "UI",
      desc: "Apparently we had reached a great height in the atmosphere, for the sky was a dead black, and the stars had ceased to twinkle.",
      linkText: "View Portfolio"
    },
    { 
      title: "Template 2", 
      image: "/images/Work/image2.png", 
      category: "Webflow",
      desc: "Apparently we had reached a great height in the atmosphere, for the sky was a dead black, and the stars had ceased to twinkle.",
      linkText: "View Portfolio"
    },
    { 
      title: "Template 3", 
      image: "/images/Work/image3.png", 
      category: "Figma",
      desc: "Apparently we had reached a great height in the atmosphere, for the sky was a dead black, and the stars had ceased to twinkle.",
      linkText: "Read case study"
    },
    { 
      title: "Template 4", 
      image: "/images/Work/Image4.png", 
      category: "UI",
      desc: "Apparently we had reached a great height in the atmosphere, for the sky was a dead black, and the stars had ceased to twinkle.",
      linkText: "Read case study"
    },
    { 
      title: "Template 5", 
      image: "/images/Work/image5.png", 
      category: "Webflow",
      desc: "Apparently we had reached a great height in the atmosphere, for the sky was a dead black, and the stars had ceased to twinkle.",
      linkText: "Read case study"
    },
    { 
      title: "Template 6", 
      image: "/images/Work/image6.png", 
      category: "Figma",
      desc: "Apparently we had reached a great height in the atmosphere, for the sky was a dead black, and the stars had ceased to twinkle.",
      linkText: "Read case study"
    },
  ];


  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter)

  return (
    <div className="flex flex-col">
      <section className="py-20 bg-grey text-center">
        <div className="container">
          <p className="text-gray-600 mb-2 uppercase font-bold">What we created</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Work Portfolio</h1>
          <p className="max-w-xl mx-auto text-gray-600 mb-8">
            We help teams create great digital products by providing them with tools and technology to make the design-to-code process universally accessible.
          </p>
          <div className="flex justify-center gap-6 text-black mb-10">
            <a href="#" className="hover:text-blue"><i className="fab fa-facebook"></i></a>
            <a href="#" className="hover:text-blue"><i className="fab fa-twitter"></i></a>
            <a href="#" className="hover:text-blue"><i className="fab fa-instagram"></i></a>
            <a href="#" className="hover:text-blue"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            {[
              { id: 'All', label: 'All' },
              { id: 'UI', label: 'UI Design' },
              { id: 'Webflow', label: 'Webflow Design' },
              { id: 'Figma', label: 'Figma Design' }
            ].map(cat => (
              <button 
                key={cat.id} 
                onClick={() => setFilter(cat.id)}
                className={`text-lg font-bold transition-colors ${filter === cat.id ? 'text-blue' : 'text-gray-500 hover:text-black'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {filteredProjects.map((project, index) => (
              <div key={index}>
                <div className="mb-6 aspect-video">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{project.desc}</p>
                <Link to="#" className="font-bold text-black flex items-center gap-2 hover:text-blue transition-colors">
                  {project.linkText} <span>&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 text-center border-t border-gray-100">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 max-w-2xl mx-auto">Let's build something amazing together</h2>
          <p className="max-w-xl mx-auto mb-10 text-gray-600">
            Nullam vitae purus at tortor mattis faucibus. Suspendisse potenti. Ut ac tellus at elit dignissim.
          </p>
          <Link to="/contact-us" className="px-12 py-4 bg-yellow text-black font-bold rounded-full">Contact Us</Link>
        </div>
      </section>
    </div>
  )
}




export default Work
