import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
const Contact = () => {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = e => {
    e.preventDefault();
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };
  const contactInfo = [{
    icon: Mail,
    title: 'Email',
    content: 'rajkumar.cs.2025@bhu.ac.in',
    link: 'mailto:rajkumar.cs.2025@bhu.ac.in'
  }, {
    icon: Phone,
    title: 'Phone',
    content: '(+91) 8207644020',
    link: 'tel:+918207644020'
  }, {
    icon: MapPin,
    title: 'Location',
    content: 'Ariaon, Buxar, Bihar, 802119'
  }];
  return <>
      <Helmet>
        <title>Contact Me</title>
        <meta name="description" content="Get in touch with Me." />
      </Helmet>

      <div className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-light tracking-tight text-gray-900 mb-6">Get in touch</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Have questions about me? I'd love to hear from you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => <motion.a key={info.title} href={info.link} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} className="flex flex-col items-center p-8 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-900 text-white mb-4">
                  <info.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {info.title}
                </h3>
                <p className="text-gray-600 text-center">{info.content}</p>
              </motion.a>)}
          </div>

          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} className="col-span-2 lg:col-span-2">
            <img className="w-[200px]  object-cover rounded-2xl" alt="A patterned armchair in a well-lit room" src="https://res.cloudinary.com/drpeeigze/image/upload/v1777705567/1679551700463_jdvbbx.jpg" />
            <br /><br />
            <img className="w-full  object-cover rounded-2xl" alt="A patterned armchair in a well-lit room" src="https://horizons-cdn.hostinger.com/26676123-64da-4908-97dd-37f60454791e/img-20250720-wa0001-gBChe.jpg " />
          </motion.div>
          {/* https://res.cloudinary.com/drpeeigze/image/upload/v1777705567/1679551700463_jdvbbx.jpg */}
          {/* https://horizons-cdn.hostinger.com/26676123-64da-4908-97dd-37f60454791e/img-20250720-wa0001-gBChe.jpg */}
        </div>
      </div>
    </>;
};
export default Contact;