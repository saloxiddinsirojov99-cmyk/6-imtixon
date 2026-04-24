function Blog() {
  const posts = [
    { title: "How one Webflow user grew his single person consultancy from $0-100K in 14 months", date: "27 Jan 2021", image: "/images/Blog Page/photo-of-people-using-laptops-3182833.png" },
    { title: "How one Webflow user grew his single person consultancy from $0-100K in 14 months", date: "27 Jan 2021", image: "/images/Blog Page/side-view-photo-of-smiling-woman-in-a-black-and-white-striped-top-sitting-on-a-bed-while-using-a-laptop-3765035.png" },
    { title: "How one Webflow user grew his single person consultancy from $0-100K in 14 months", date: "27 Jan 2021", image: "/images/Blog Page/top-view-photo-of-person-holding-earphones-3183198.png" },
    { title: "How one Webflow user grew his single person consultancy from $0-100K in 14 months", date: "27 Jan 2021", image: "/images/Blog Page/top-view-photo-of-people-having-a-meeting-3182822.png" },
    { title: "How one Webflow user grew his single person consultancy from $0-100K in 14 months", date: "27 Jan 2021", image: "/images/Blog Page/man-wearing-red-crew-neck-shirt-1125028.png" },
    { title: "How one Webflow user grew his single person consultancy from $0-100K in 14 months", date: "27 Jan 2021", image: "/images/Blog Page/group-of-person-sitting-indoors-3184306.png" },
  ];

  return (
    <div className="flex flex-col">
      <section className="py-20">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 max-w-4xl mx-auto leading-tight">
            A UX Case Study on Creating a Studious Environment for Students
          </h1>
          <p className="mb-10 text-gray-600 font-medium">
            Andrew Jonson Posted on 27th January 2021
          </p>
          <div className="mb-12">
            <img 
              src="/images/Blog Page/people-working-in-front-of-computer-3182763.png" 
              alt="Featured" 
              className="w-full h-[500px] object-cover rounded-xl"
            />
          </div>
          <p className="text-gray-600 mb-6 leading-relaxed max-w-3xl mx-auto">
            Apparently we had reached a great height in the atmosphere, for the sky was a dead black, and the stars had ceased to twinkle. By the same illusion which lifts the horizon of the sea to the level of the spectator on a hillside.
          </p>
          <Link to="#" className="text-blue font-bold hover:underline">Read more</Link>
        </div>
      </section>

      {/* Recent Posts / Our Blog */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Blog</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {posts.map((post, index) => (
              <div key={index}>
                <div className="mb-6 aspect-video">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-gray-500 text-sm mb-3 font-medium">{post.date}</p>
                <h3 className="text-2xl font-bold mb-4 h-16 line-clamp-2">{post.title}</h3>
                <p className="text-gray-600 mb-6 line-clamp-2 leading-relaxed">
                  Metus faucibus turpis eu gravida mi. Pellentesque interdum neque eget vulputate elementum.
                </p>
                <div className="font-bold text-black flex items-center gap-2">
                  Read More <span>&rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}



export default Blog