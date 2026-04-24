import { Link } from 'react-router-dom'

function About() {
  const team = [
    { name: "John Smith", role: "CEO", image: "/images/About us/man-in-black-suit-holding-a-calling-card-3785104.png" },
    { name: "Simon Adams", role: "CTO", image: "/images/About us/serious-man-3760373.png" },
    { name: "Paul Jones", role: "Design Lead", image: "/images/About us/man-in-white-shirt-wearing-blue-bucket-hat-6626874.png" },
    { name: "Sara Hardin", role: "Project Manager", image: "/images/About us/transgender-model-touching-forehead-in-neon-light-7613875.png" },
  ];


  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-12 md:py-20 overflow-hidden">
        <div className="container flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <p className="font-bold mb-2 text-blue uppercase">About us</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our designs solve problems</h1>
            <p className="text-gray-600 max-w-xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div className="flex-1">
            <img src="/images/About us/group-of-people-sitting-indoors-3184360.png" alt="About Hero" className="w-full rounded-2xl" />
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-12 md:py-20 bg-grey">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Goal focussed</h2>
            <p className="text-gray-600 mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Continuous improvement</h2>
            <p className="text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>
        <div className="container mt-12">
           <img src="/images/About us/man-in-blue-jacket-looking-at-white-board-7413916.png" alt="Mission" className="w-full h-[400px] object-cover rounded-3xl" />
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 md:py-20 bg-grey">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Meet our team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-10 text-center rounded-2xl border border-gray-100">
                <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}


export default About