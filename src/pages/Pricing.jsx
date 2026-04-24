function Pricing() {
  const plans = [
    { 
      name: "Landing Page", 
      price: "299", 
      priceText: "Per Design",
      tagline: "When you’re ready to go beyond prototyping in Figma,",
      features: [
        { text: "All limited links", active: true },
        { text: "Own analytics platform", active: true },
        { text: "Chat support", active: true },
        { text: "Optimize hashtags", active: false },
        { text: "Unlimited users", active: false },
      ],
      highlight: false,
      buttonText: "Get started"
    },
    { 
      name: "Website Page", 
      price: "399", 
      priceText: "Multi Design",
      tagline: "When you’re ready to go beyond prototyping in Figma, Webflow's ready to help.",
      features: [
        { text: "All limited links", active: true },
        { text: "Own analytics platform", active: true },
        { text: "Chat support", active: true },
        { text: "Optimize hashtags", active: true },
        { text: "Unlimited users", active: true },
      ],
      highlight: true,
      buttonText: "Get started"
    },
    { 
      name: "Complex Project", 
      price: "499 +", 
      priceText: "Per Design",
      tagline: "When you’re ready to go beyond prototyping in Figma,",
      features: [
        { text: "All limited links", active: true },
        { text: "Own analytics platform", active: true },
        { text: "Chat support", active: true },
        { text: "Optimize hashtags", active: true },
        { text: "Unlimited users", active: true },
        { text: "Assist and Help", active: true },
      ],
      highlight: false,
      buttonText: "Get started"
    },
  ];

  return (
    <div className="py-20">
      <div className="container">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Our Pricing Plans</h1>
        <p className="text-center max-w-xl mx-auto mb-16 text-gray-600">
          When you’re ready to go beyond prototyping in Figma, Webflow is ready to help you bring your designs to life — without writing any code.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className={`p-10 rounded-3xl border border-gray-100 transition-shadow hover:shadow-xl ${plan.highlight ? 'bg-black text-white' : 'bg-grey text-black'}`}>
              <div className="flex items-center gap-4 mb-6">
                <h3 className="text-4xl font-bold text-black group-hover:text-white">${plan.price}</h3>
                <span className={`font-bold ${plan.highlight ? 'text-yellow' : 'text-blue'}`}>{plan.priceText}</span>
              </div>
              <h4 className={`text-2xl font-bold mb-4 ${plan.highlight ? 'text-white' : 'text-black'}`}>{plan.name}</h4>
              <p className={`mb-8 ${plan.highlight ? 'text-gray-300' : 'text-gray-600'}`}>
                {plan.tagline}
              </p>

              <ul className="mb-10 flex flex-col gap-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex gap-4 items-center">
                    <span className={`text-xl ${feature.active ? 'text-[#4BD0A0]' : 'text-gray-400 opacity-50'}`}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12L10 17L19 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span> 
                    <span className={`${feature.active ? (plan.highlight ? 'text-gray-300' : 'text-black') : 'text-gray-400 opacity-50'}`}>{feature.text}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-full font-bold transition-colors ${plan.highlight ? 'bg-yellow text-black hover:bg-opacity-90' : 'bg-[#282938] text-white hover:bg-opacity-90'}`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <section id="faq" className="py-20">
        <div className="container flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently asked questions</h2>
            <a href="/contact-us" className="text-blue font-bold hover:underline">
              Contact us For More Info
            </a>
          </div>
          <div className="flex-1 flex flex-col gap-6">
            {[
              { q: 'How much time does it take ?', a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', isOpen: true },
              { q: 'What is your class naming convention ?', a: '', isOpen: false },
              { q: 'How do we communicate ?', a: '', isOpen: false },
              { q: 'I have a bigger project. Can you handle it ?', a: '', isOpen: false },
              { q: 'What is your class naming convention ?', a: '', isOpen: false },
            ].map((item, index) => (
              <div key={index} className="pb-6 border-b border-gray-100">
                <div className="flex gap-6 items-start justify-between cursor-pointer">
                  <div className="flex gap-6">
                    <span className="text-blue font-bold text-xl">{index + 1 < 10 ? `0${index + 1}` : index + 1}</span>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.q}</h4>
                      {item.isOpen && item.a && (
                        <p className="text-gray-600">
                          {item.a}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="text-gray-400 text-2xl font-bold">
                    {item.isOpen ? '×' : '+'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}




export default Pricing



