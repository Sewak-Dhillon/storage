import React from 'react';
import {toast} from 'react-toastify'
function Contact() {

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    // formData.append("access_key", "21087493-52c3-4b0d-a111-190fb792f4e7");

    try {
      const response = await fetch("https://formspree.io/f/xvgoapvj", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });


      if (response.ok) {
        toast.success("Response submitted")
        event.target.reset();
      } else {
        console.error("Error", response);
      }
    } catch (error) {
      console.error("Network Error:", error);
    }
  };

  return (
    <div className="flex items-center drop-shadow-xl">
      <div className="max-w-xl w-full mx-auto p-6 bg-white rounded-lg ">
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">Contact Us</h1>
        <form onSubmit={onSubmit} className="space-y-6">
        
          <div>
            <label className="inline-block mb-1 pl-1" htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-200 duration-200 border border-gray-200 w-full"
              placeholder="Your Email"
              required
            />
          </div>

          <div>
            <label className="inline-block mb-1 pl-1" htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-200 duration-200 border border-gray-200 w-full"
              placeholder="Your Subject"
              required
            />
          </div>

          <div>
            <label className="inline-block mb-1 pl-1" htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-200 duration-200 border border-gray-200 w-full"
              placeholder="Your Message"
              rows="5"
              required
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="hover:bg-indigo-600 w-full bg-indigo-500 py-3 rounded-lg text-md font-semibold text-white cursor-pointer"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;