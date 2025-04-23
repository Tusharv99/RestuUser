import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiCreditCard, FiSmartphone } from "react-icons/fi";
import { TbTruckDelivery } from "react-icons/tb";
import { MdOutlineSummarize } from "react-icons/md";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {Form,FormControl,FormField,FormItem,FormLabel,FormMessage,} from '../components/ui/form';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zipCode: z.string().min(1, 'ZIP Code is required'),
  phone: z.string().min(10, 'Phone number must be 10 digits'),
  email: z.string().email('Invalid email address'),
  paymentMethod: z.enum(['card', 'upi', 'cash']),
  cardNumber: z.string().optional(),
  expiryDate: z.string().optional(),
  cvv: z.string().optional(),
  upiId: z.string().optional(),
}).superRefine((data,ctx)=>{
  if(data.paymentMethod === "card"){
    if(!data.cardNumber || !data.cardNumber.length < 16){
      ctx.addIssue({
        code:z.ZodIssueCode.custom,
        message: 'Card number must be 16 digits',
        path:["cardNumber"]
      })
    }
    if(!data.expiryDate){
      ctx.addIssue({
        code:z.ZodIssueCode.custom,
        message: 'Expiry date is required',
        path:["expiryDate"]
      })
    }
    if(!data.cvv || data.cvv.length < 3){
      ctx.addIssue({
        code:z.ZodIssueCode.custom,
        message: 'CVV must be 3 digits',
        path:["cvv"]
      })
    }
  }
  if(data.paymentMethod === "upi" && !data.upiId){
    ctx.addIssue({
      code:z.ZodIssueCode.custom,
      message: 'UPI ID is required',
      path:["upiId"]
    })
  }
})

const CheckoutPage = ({ darkMode }: { 
  darkMode: boolean; 
})  => {
  const { cartItems, totalPrice } = useCart();
  const { totalItems, toggleCart } = useCart();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      phone: '',
      email: '',
      paymentMethod: 'card',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      upiId: ''
    }
  })

  const paymentMethod = form.watch("paymentMethod")

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log("Order submitted", values, cartItems)
  }

  return (
    <div className={`${darkMode && "dark"}`}>
      <div className="bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] min-h-screen py-4 xs:py-6 sm:py-8 pt-20 xs:pt-24 sm:pt-28">
        <div className="max-w-7xl mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-10">
          {/* Header */}
          <div className="flex flex-col xs:flex-row justify-between items-center xs:items-center mb-6 sm:mb-8 gap-4 xs:gap-0">
              <h1 className="text-stroke text-4xl xs:text-5xl sm:text-6xl font-bold font-serif text-[var(--text-light)] dark:text-[var(--text-dark)]">
                Checkout 
              </h1>
              <div className="w-50 h-1 bg-orange-400 mx-auto "></div>

            <Link  to="/menu" className="text-[var(--accent-color)] dark:text-orange-300 hover:text-orange-600 text-sm xs:text-base">
              Back to Menu
            </Link>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 xs:gap-5 sm:gap-6">
            {/* Shipping Information - Left Column */}
            <div className="lg:col-span-2 space-y-4 xs:space-y-5 sm:space-y-6">
              {/* Shipping Card */}
              <div className="bg-[var(--bg-light)] dark:bg-neutral-800 rounded-lg xs:rounded-xl p-4 xs:p-5 sm:p-6 shadow-sm border border-gray-100 dark:border-neutral-700">
                <h2 className="text-lg xs:text-xl font-semibold mb-3 xs:mb-4 dark:text-[var(--text-dark)] flex items-center gap-2">
                  <FiShoppingCart className="text-[var(--accent-color)]" />
                  Shipping Information
                </h2>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 xs:space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 xs:gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm xs:text-base text-[var(--darkgray)]">Full Name</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your full name" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-[var(--darkgray-2)] h-10 xs:h-12"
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
                            <FormLabel className="text-sm xs:text-base text-[var(--darkgray)]">Email</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your email" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-[var(--darkgray-2)] h-10 xs:h-12"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm xs:text-base text-[var(--darkgray)]">Address</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your address" 
                              {...field} 
                              className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-[var(--darkgray-2)] h-10 xs:h-12"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 xs:gap-4">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm xs:text-base text-[var(--darkgray)]">City</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your city" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-[var(--darkgray-2)] h-10 xs:h-12"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm xs:text-base text-[var(--darkgray)]">State</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your state" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-[var(--darkgray-2)] h-10 xs:h-12"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="zipCode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm xs:text-base text-[var(--darkgray)]">ZIP Code</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter ZIP code" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-[var(--darkgray-2)] h-10 xs:h-12"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm xs:text-base text-[var(--darkgray)]">Phone Number</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter phone number" 
                              {...field} 
                              className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-[var(--darkgray-2)] h-10 xs:h-12"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </form>
                </Form>
              </div>

              {/* Payment Card */}
              <div className="bg-[var(--bg-light)] dark:bg-neutral-800 rounded-lg xs:rounded-xl p-4 xs:p-5 sm:p-6 shadow-sm border border-gray-100 dark:border-neutral-700">
                <h2 className="text-lg xs:text-xl font-semibold mb-3 xs:mb-4 dark:text-[var(--text-dark)] flex items-center gap-2">
                  <FiCreditCard className="text-[var(--accent-color)]" />
                  Payment Method
                </h2>
                
                <Form {...form}>
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-3 sm:grid-cols-3 gap-2 xs:gap-4"
                          >
                            {/* Card Payment */}
                            <FormItem className="flex flex-col">
                              <FormControl>
                                <RadioGroupItem value="card" id="card" className="peer hidden" />
                              </FormControl>
                              <FormLabel 
                                htmlFor="card" 
                                className="flex flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-3 xs:p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-orange-500 [&:has([data-state=checked])]:border-orange-500 dark:border-neutral-600 dark:hover:bg-neutral-700 cursor-pointer"
                              >
                                <FiCreditCard className="mb-1 xs:mb-2 text-xl xs:text-2xl text-[var(--accent-color)]" />
                                <span className="text-sm xs:text-base dark:text-[var(--text-dark)]">Credit/Debit Card</span>
                              </FormLabel>
                            </FormItem>
                            
                            {/* UPI Payment */}
                            <FormItem className="flex flex-col">
                              <FormControl>
                                <RadioGroupItem value="upi" id="upi" className="peer hidden" />
                              </FormControl>
                              <FormLabel 
                                htmlFor="upi" 
                                className="flex flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-3 xs:p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-orange-500 [&:has([data-state=checked])]:border-orange-500 dark:border-neutral-600 dark:hover:bg-neutral-700 cursor-pointer"
                              >
                                <FiSmartphone className="mb-1 xs:mb-2 text-xl xs:text-2xl text-[var(--accent-color)]" />
                                <span className="text-sm xs:text-base dark:text-[var(--text-dark)]">UPI Payment</span>
                              </FormLabel>
                            </FormItem>
                            
                            {/* Cash on Delivery */}
                            <FormItem className="flex flex-col">
                              <FormControl>
                                <RadioGroupItem value="cash" id="cash" className="peer hidden" />
                              </FormControl>
                              <FormLabel 
                                htmlFor="cash" 
                                className="flex flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-3 xs:p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-orange-500 [&:has([data-state=checked])]:border-orange-500 dark:border-neutral-600 dark:hover:bg-neutral-700 cursor-pointer"
                              >
                                <TbTruckDelivery className="mb-1 xs:mb-2 text-xl xs:text-2xl text-[var(--accent-color)]" />
                                <span className="text-sm xs:text-base dark:text-[var(--text-dark)]">Cash on Delivery</span>
                              </FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Payment Details Based on Selection */}
                  {paymentMethod === 'card' && (
                    <div className="mt-4 xs:mt-5 sm:mt-6 space-y-3 xs:space-y-4">
                      <FormField
                        control={form.control}
                        name="cardNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm xs:text-base text-[var(--darkgray)]">Card Number</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="1234 5678 9012 3456" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-[var(--darkgray-2)] h-10 xs:h-12"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
                        <FormField
                          control={form.control}
                          name="expiryDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm xs:text-base text-[var(--darkgray)]">Expiry Date</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="MM/YY" 
                                  {...field} 
                                  className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-[var(--darkgray-2)] h-10 xs:h-12"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="cvv"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm xs:text-base text-[var(--darkgray)]">CVV</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="123" 
                                  {...field} 
                                  className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-[var(--darkgray-2)] h-10 xs:h-12"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'upi' && (
                    <div className="mt-4 xs:mt-5 sm:mt-6">
                      <FormField
                        control={form.control}
                        name="upiId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm xs:text-base text-[var(--darkgray)]">UPI ID</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="yourname@upi" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-[var(--darkgray-2)] h-10 xs:h-12"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <p className="text-xs xs:text-sm text-gray-500 dark:text-gray-400 mt-2">
                        We'll send a payment request to this UPI ID
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'cash' && (
                    <div className="mt-4 xs:mt-5 sm:mt-6">
                      <p className='text-xs xs:text-sm text-gray-500 dark:text-gray-400'>
                        You will pay cash on delivery
                      </p>
                    </div>
                  )}
                </Form>
              </div>
            </div>

            {/* Order Summary - Right Column */}
            <div className="lg:col-span-1">
              <div className="bg-[var(--bg-light)] dark:bg-neutral-800 rounded-lg xs:rounded-xl p-4 xs:p-5 sm:p-6 shadow-sm border border-gray-100 dark:border-neutral-700 sticky top-4 xs:top-6">
                <h2 className="text-lg xs:text-xl font-semibold mb-3 xs:mb-4 dark:text-[var(--text-dark)] flex items-center gap-2">
                  <MdOutlineSummarize className="text-[var(--accent-color)]"/>
                  Order Summary
                </h2>
                
                <div className="max-h-[40vh] xs:max-h-[50vh] sm:max-h-[55vh] overflow-y-auto pr-2 mb-3 xs:mb-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex justify-between items-center py-2 xs:py-3 border-b border-gray-100 dark:border-neutral-700">
                      <div className="flex items-center gap-2 xs:gap-3">
                        <div>
                          <p className="text-sm xs:text-base font-medium dark:text-[var(--text-dark)]">{item.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="text-sm xs:text-base text-[var(--accent-color)] dark:text-orange-300 font-medium">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 xs:space-y-3 border-t border-gray-100 dark:border-neutral-700 pt-3 xs:pt-4">
                  <div className="flex justify-between">
                    <span className="text-sm xs:text-base dark:text-[var(--text-secondary)] text-[var(--darkgray)]">Delivery</span>
                    <span className="text-sm xs:text-base dark:text-[var(--text-dark)]">Free</span>
                  </div>
                  <div className="flex justify-between text-base xs:text-lg font-bold mt-2 xs:mt-3">
                    <span className="dark:text-[var(--text-dark)]">Total</span>
                    <span className="text-[var(--accent-color)] dark:text-orange-300">₹{totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 xs:py-3 rounded-lg mt-4 xs:mt-5 sm:mt-6 font-medium transition-colors text-sm xs:text-base"
                  onClick={form.handleSubmit(onSubmit)}
                >
                  Place Order
                </Button>

                <p className="text-2xs xs:text-xs text-gray-500 dark:text-gray-400 mt-2 xs:mt-3 text-center">
                  By placing your order, you agree to our Terms of Service
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;