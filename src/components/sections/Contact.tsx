'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    country: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will get back to you soon.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section-padding bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[#2DD4BF] font-semibold text-sm tracking-wider uppercase">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#0A1628] mt-4 mb-6">
            Ready to
            <br />
            <span className="gradient-text">Partner With Us?</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Contact us for inquiries, quotes, or to discuss your seafood requirements. 
            We are here to help!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#0A1628] mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#2DD4BF]/20 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0A1628] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#2DD4BF]/20 outline-none transition-all"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#0A1628] mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#2DD4BF]/20 outline-none transition-all"
                    placeholder="ABC Foods Ltd"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0A1628] mb-2">
                    Country
                  </label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#2DD4BF]/20 outline-none transition-all bg-white"
                  >
                    <option value="">Select Country</option>
                    <option value="china">China</option>
                    <option value="thailand">Thailand</option>
                    <option value="malaysia">Malaysia</option>
                    <option value="indonesia">Indonesia</option>
                    <option value="uae">UAE</option>
                    <option value="srilanka">Sri Lanka</option>
                    <option value="bangladesh">Bangladesh</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0A1628] mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#2DD4BF]/20 outline-none transition-all resize-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary py-4 text-lg"
              >
                Send Inquiry
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Info Cards */}
            <div className="space-y-4">
              {[
                {
                  icon: '📍',
                  title: 'Our Location',
                  text: '604, 6th Floor, Hassan Chamber',
                  subtext: 'Bohri Road Opp: Hassan Chamber, Karachi Pakistan',
                },
                {
                  icon: '📧',
                  title: 'Email Us',
                  text: 'ajwafoods@yahoo.com',
                  subtext: 'We reply within 24 hours',
                },
                {
                  icon: '📞',
                  title: 'Call Us',
                  text: '+92-21-32312238',
                  subtext: '+92-21-32311465',
                },
                {
                  icon: '💬',
                  title: 'WhatsApp / WeChat',
                  text: '+92 334 3736676',
                  subtext: 'Quick response guaranteed',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#E0F2FE] flex items-center justify-center text-2xl shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{item.title}</p>
                    <p className="font-bold text-[#0A1628]">{item.text}</p>
                    <p className="text-xs text-[#2DD4BF]">{item.subtext}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Scan to Connect - QR Codes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-white shadow-lg"
            >
              <h4 className="font-bold text-[#0A1628] mb-4 flex items-center gap-2">
                <span className="text-xl">📱</span> Scan to Connect
              </h4>
              <div className="grid grid-cols-3 gap-4">
                {/* WhatsApp */}
                <a 
                  href="https://wa.me/923343736676"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center group"
                >
                  <div className="w-full aspect-square rounded-xl bg-[#25D366]/10 flex items-center justify-center mb-2 group-hover:bg-[#25D366]/20 transition-colors">
                    <span className="text-4xl">💬</span>
                  </div>
                  <p className="text-xs text-gray-600 group-hover:text-[#25D366] transition-colors font-medium">WhatsApp</p>
                </a>
                
                {/* WeChat - A.Samad */}
                <div className="text-center">
                  <div className="w-full aspect-square rounded-xl bg-white border-2 border-[#07C160]/20 overflow-hidden relative mb-2">
                    <Image
                      src="https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/abdulsamadwechat-150x150.png"
                      alt="A.Samad WeChat QR Code"
                      fill
                      className="object-contain p-1"
                      sizes="100px"
                    />
                  </div>
                  <p className="text-xs text-gray-600 font-medium">A.Samad</p>
                  <p className="text-[10px] text-[#07C160]">WeChat</p>
                </div>
                
                {/* WeChat - M.Iqbal */}
                <div className="text-center">
                  <div className="w-full aspect-square rounded-xl bg-white border-2 border-[#07C160]/20 overflow-hidden relative mb-2">
                    <Image
                      src="https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/muhammadiqbalwechat-150x150.png"
                      alt="Muhammad Iqbal WeChat QR Code"
                      fill
                      className="object-contain p-1"
                      sizes="100px"
                    />
                  </div>
                  <p className="text-xs text-gray-600 font-medium">M. Iqbal</p>
                  <p className="text-[10px] text-[#07C160]">WeChat</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

