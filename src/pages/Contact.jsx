function Contact() {
  return (
    <div className="py-20">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-gray-600 mb-12 max-w-xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          
          <div className="bg-grey p-10 md:p-16 rounded-3xl text-left border border-gray-100">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="font-bold text-black">Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your name" 
                  className="w-full p-4 border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-blue" 
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-bold text-black">Email</label>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full p-4 border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-blue" 
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-bold text-black">Subject</label>
                <input 
                  type="text" 
                  placeholder="Provide context" 
                  className="w-full p-4 border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-blue" 
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-bold text-black">Subject</label>
                <input 
                  type="text" 
                  placeholder="Select Subject" 
                  className="w-full p-4 border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-blue" 
                />
              </div>
              <div className="md:col-span-2 flex flex-col gap-2">
                <label className="font-bold text-black">Message</label>
                <textarea 
                  placeholder="Write your question here" 
                  rows="5" 
                  className="w-full p-4 border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-blue resize-none" 
                ></textarea>
              </div>
              <div className="md:col-span-2">
                <button className="px-12 py-4 bg-[#282938] text-white font-bold rounded-full hover:bg-opacity-90">Send Messege</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}



export default Contact