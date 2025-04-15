import React, { useState } from "react";
import { MessageCircle, Mail, Phone, Linkedin, Instagram, Youtube, Send } from "lucide-react";

const ContactUs = ({ darkMode, toggleDarkMode }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);
  };

  return (
    <div className={`${darkMode && "dark" }`}>
    <div className="bg-white dark:bg-slate-900 pb-8 pt-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="relative mb-6 w-full h-[100px] sm:h-[150px] flex items-center justify-center overflow-hidden">

  <div className="relative z-10 text-center px-4">
    <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-4">Contact Us</h1>
    <p className="text-gray-600 dark:text-gray-200 max-w-xl mx-auto">
      We'd love to hear from you. Fill out the form below or reach out through any of our channels.
    </p>
  </div>
</div>
        
        {/* Contact Container */}
        <div className="flex flex-col lg:flex-row gap-10 shadow-lg rounded-2xl overflow-hidden">
          {/* Contact Info Panel */}
          <div className="lg:w-2/5 bg-black text-white p-8 lg:p-12">
            <div className="h-full flex flex-col">
              <h3 className="text-2xl font-semibold mb-8">Let's talk</h3>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-start">
                  <div className="bg-orange-500/20 p-3 rounded-lg mr-4">
                    <Mail className="h-5 w-5 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="font-medium text-white">support@example.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-orange-500/20 p-3 rounded-lg mr-4">
                    <Phone className="h-5 w-5 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="font-medium text-white">+91 9876543210</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-orange-500/20 p-3 rounded-lg mr-4">
                    <MessageCircle className="h-5 w-5 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Support</p>
                    <p className="font-medium text-white">24/7 Customer Service</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-auto">
                <p className="text-sm text-gray-400 mb-4">Connect with us</p>
                <div className="flex gap-4">
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" 
                    className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-all">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" 
                    className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-all">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" 
                    className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-all">
                    <Youtube className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:w-3/5 bg-white dark:bg-slate-900 p-8 lg:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-white mb-1" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-3 text-gray-900 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-white" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 text-gray-900 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-white" htmlFor="subject">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-3 text-gray-900 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  placeholder="How can we help you?"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-white" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full p-3 text-gray-900 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  placeholder="Tell us more about your inquiry..."
                  required
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="flex items-center justify-center w-full p-4 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors focus:ring-4 focus:ring-orange-200"
              >
                Send Message
                <Send className="ml-2 h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default ContactUs;