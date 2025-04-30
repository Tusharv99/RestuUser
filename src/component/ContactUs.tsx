import { MessageCircle, Mail, Phone, Linkedin, Instagram, Youtube, Send } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../components/ui/form";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";

const formSchema = z.object({
  name: z.string().min(1, "Name is Required"),
  email: z.string().email("please enter a valid email"),
  message: z.string().min(10, "Message must be atleast 10 characters long"),
  subject: z.string().min(1, "Subject is required")
});


interface ContactProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const ContactUs:React.FC<ContactProps> = ({ darkMode }) => {

  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: ""
    }
  });

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
  };

  return (
    <div className={`${darkMode && "dark"}`}>
      <div className="bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] pb-6 xs:pb-8 sm:pb-10 pt-20 xs:pt-20 sm:pt-24 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-10">
          {/* Header */}
          <div className="relative mb-4 xs:mb-5 sm:mb-6 w-full  flex items-center justify-center overflow-hidden">
            <div className="relative z-10 text-center px-2 xs:px-4">
              <h1 className="text-stroke text-4xl xs:text-5xl sm:text-6xl font-bold font-serif text-[var(--text-light)] dark:text-[var(--text-dark)]">
                Contact Us
              </h1>
              <div className="w-50 h-1 bg-orange-400 mx-auto my-4"></div>

              <p className="text-[var(--text-secondary)] dark:text-[var(--darkgray-2)] max-w-md xs:max-w-lg sm:max-w-xl mx-auto text-xs sm:text-sm xs:text-base mt-2 xs:mt-3">
                We'd love to hear from you. Fill out the form below or reach out through any of our channels.
              </p>
            </div>
          </div>
          
          {/* Contact Container */}
          <div className="flex flex-col lg:flex-row gap-6 xs:gap-8 sm:gap-10 shadow-lg rounded-xl xs:rounded-2xl overflow-hidden">
            {/* Contact Info Panel */}
            <div className="lg:w-2/5 bg-black dark:border dark:border-orange-300/50 rounded-xl xs:rounded-2xl text-white p-6 xs:p-7 sm:p-8 md:p-10 lg:p-12">
              <div className="h-full flex flex-col">
                <h3 className="text-xl xs:text-2xl font-semibold mb-6 xs:mb-8">Let's talk</h3>
                
                <div className="space-y-4 xs:space-y-5 sm:space-y-6 mb-8 xs:mb-10 sm:mb-12">
                  <div className="flex items-start gap-3 xs:gap-4">
                    <div className="bg-orange-500/20 p-2 xs:p-3 rounded-lg">
                      <Mail className="h-4 xs:h-5 w-4 xs:w-5 text-[var(--accent-color)]" />
                    </div>
                    <div>
                      <p className="text-xs xs:text-sm text-gray-400">Email</p>
                      <p className="font-medium text-white text-sm xs:text-base">support@example.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 xs:gap-4">
                    <div className="bg-orange-500/20 p-2 xs:p-3 rounded-lg">
                      <Phone className="h-4 xs:h-5 w-4 xs:w-5 text-[var(--accent-color)]" />
                    </div>
                    <div>
                      <p className="text-xs xs:text-sm text-gray-400">Phone</p>
                      <p className="font-medium text-white text-sm xs:text-base">+91 9876543210</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 xs:gap-4">
                    <div className="bg-orange-500/20 p-2 xs:p-3 rounded-lg">
                      <MessageCircle className="h-4 xs:h-5 w-4 xs:w-5 text-[var(--accent-color)]" />
                    </div>
                    <div>
                      <p className="text-xs xs:text-sm text-gray-400">Support</p>
                      <p className="font-medium text-white text-sm xs:text-base">24/7 Customer Service</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-auto">
                  <p className="text-xs xs:text-sm text-gray-400 mb-3 xs:mb-4">Connect with us</p>
                  <div className="flex gap-3 xs:gap-4">
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" 
                      className="bg-gray-800 hover:bg-gray-700 p-2 xs:p-3 rounded-full transition-all">
                      <Linkedin className="h-4 xs:h-5 w-4 xs:w-5" />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" 
                      className="bg-gray-800 hover:bg-gray-700 p-2 xs:p-3 rounded-full transition-all">
                      <Instagram className="h-4 xs:h-5 w-4 xs:w-5" />
                    </a>
                    <a href="https://youtube.com" target="_blank" rel="noreferrer" 
                      className="bg-gray-800 hover:bg-gray-700 p-2 xs:p-3 rounded-full transition-all">
                      <Youtube className="h-4 xs:h-5 w-4 xs:w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="lg:w-3/5 bg-[var(--bg-light)] dark:bg-neutral-800 dark:border dark:border-orange-300/50 rounded-xl xs:rounded-2xl p-6 xs:p-7 sm:p-8 md:p-10 lg:p-12">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 xs:space-y-5 sm:space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xs:gap-5 sm:gap-6">  
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm xs:text-base text-[var(--label)] dark:text-[var(--text-dark)]">
                            Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your Full Name"
                              className="bg-transparent text-sm xs:text-base text-[var(--darkgray)] border-gray-300 dark:border-gray-600 focus-visible:ring-orange-500 h-10 xs:h-12"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm xs:text-base text-[var(--label)] dark:text-[var(--text-dark)]">
                            Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your@email.com"
                              className="bg-transparent text-sm xs:text-base text-[var(--darkgray)] border-gray-300 dark:border-gray-600 focus-visible:ring-orange-500 h-10 xs:h-12"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm xs:text-base text-[var(--label)] dark:text-[var(--text-dark)]">
                          Subject
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Subject"
                            className="bg-transparent text-sm xs:text-base text-[var(--darkgray)] border-gray-300 dark:border-gray-600 focus-visible:ring-orange-500 h-10 xs:h-12"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm xs:text-base text-[var(--label)] dark:text-[var(--text-dark)]">
                          Message
                        </FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us more about your inquiry..." 
                            className="bg-transparent text-sm xs:text-base text-[var(--darkgray)] border-gray-300 dark:border-gray-600 focus-visible:ring-orange-500 min-h-[120px] xs:min-h-[150px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full p-4 xs:p-5 sm:p-6 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg focus:ring-4 focus:ring-orange-200 text-sm xs:text-base"
                  >
                    Send Message
                    <Send className="ml-2 h-3 xs:h-4 w-3 xs:w-4" />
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