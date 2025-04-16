import React, { useState } from "react";
import { MessageCircle, Mail, Phone, Linkedin, Instagram, Youtube, Send } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../components/ui/form";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";


const formSchema=z.object({
  name:z.string().min(1,"Name is Required"),
  email:z.string().email("please enter a valid email"),
  message:z.string().min(10,"Message must be atleast 10 characters long"),
  subject:z.string().min(1,"Subject is required")
 
})


  const ContactUs = ({darkMode ,toggleDarkMode})=>{
    const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        name: "",
        email: "",
        subject: "",
        message: ""
      }
    })


  const handleSubmit = (values:z.infer<typeof formSchema>)=>{
    console.log(values);
  }

  return (
    <div className={`${darkMode && "dark" }`}>
    <div className="bg-white dark:bg-neutral-900 pb-8 pt-20 h-screen">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="relative mb-6 w-full h-[100px] sm:h-[150px] flex items-center justify-center overflow-hidden">

  <div className="relative z-10 text-center px-4">
    <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-4 font-serif">Contact Us</h1>
    <p className="text-gray-600 dark:text-gray-200 max-w-xl mx-auto">
      We'd love to hear from you. Fill out the form below or reach out through any of our channels.
    </p>
  </div>
</div>
        
        {/* Contact Container */}
        <div className="flex flex-col lg:flex-row gap-10 shadow-lg rounded-2xl overflow-hidden">
          {/* Contact Info Panel */}
          <div className="lg:w-2/5 bg-black dark:border dark:border-orange-300/50 rounded-2xl text-white p-8 lg:p-12">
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
          <div className="lg:w-3/5 bg-white dark:bg-neutral-800 dark:border dark:border-orange-300/50 rounded-2xl  p-8 lg:p-12">
           <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">  
               <FormField
                 control={Form.control}
                 name="name"
                 render={({field})=>(
                  <FormItem>
                    <FormLabel  className="text-gray-700 dark:text-white">Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Your Full Name"
                        className="bg-transparent dark:text-gray-300 border-gray-300 dark:border-gray-600 focus-visible:ring-orange-500"
                       {...field}
                     />
                    </FormControl>
                    <FormMessage/>
                  </FormItem>
                 )}
               />
               <FormField
                  control={form.control}
                  name="email"
                  render={({field})=>(
                    <FormItem>
                      <FormLabel className="text-gray-700 dark:text-white">Email</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your@email.com"
                          className="bg-transparent dark:text-gray-300 border-gray-300 dark:border-gray-600 focus-visible:ring-orange-500"
                          {...field} 
                        />
                      </FormControl>
                    </FormItem>
                  )}
               />
                </div>
               <FormField
                 control={form.control}
                 name="Subject"
                 render={({field})=>(
                  <FormItem>
                    <FormLabel className="text-gray-700 dark:text-white">Subject</FormLabel>
                     <FormControl>
                      <Input
                         placeholder="Subject"
                         className="bg-transparent dark:text-gray-300 border-gray-300 dark:border-gray-600 focus-visible:ring-orange-500"
                         {...field} 
                      />
                     </FormControl>
                  </FormItem>
                 )}
               />
               <FormField
                 control={form.control}
                 name="message"
                 render={({field})=>(
                  <FormItem>
                    <FormLabel className="text-gray-700 dark:text-white">Message</FormLabel>
                    <FormControl>
                      <Textarea 
                         placeholder="Tell us more about your inquiry..." 
                         className="bg-transparent dark:text-gray-300 border-gray-300 dark:border-gray-600 focus-visible:ring-orange-500 min-h-[150px]"
                         {...field} 
                      />
                    </FormControl>
                  </FormItem>
                 )}
               />
                <Button 
                   type="submit" 
                  className="w-full p-6 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg focus:ring-4 focus:ring-orange-200"
                  > Send Message
                  <Send className="ml-2 h-4 w-4" />
                </Button>
            </form>

           </Form>

          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default ContactUs;