// src/components/CheckoutPage.tsx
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

const CheckoutPage = ({ darkMode, toggleDarkMode }) => {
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
      <div className="bg-white dark:bg-neutral-900 min-h-screen py-6 pt-25">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-black dark:text-white font-serif">Checkout</h1>
            <Link to="/" className="text-orange-500 dark:text-orange-300 hover:text-orange-600">
              Back to Menu
            </Link>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Shipping Information - Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Card */}
              <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-neutral-700">
                <h2 className="text-xl font-semibold mb-4 dark:text-white flex items-center gap-2">
                  <FiShoppingCart className="text-orange-500" />
                  Shipping Information
                </h2>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="dark:text-gray-300">Full Name</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your full name" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-gray-200"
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
                            <FormLabel className="dark:text-gray-300">Email</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your email" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-gray-200"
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
                          <FormLabel className="dark:text-gray-300">Address</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your address" 
                              {...field} 
                              className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-gray-200"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="dark:text-gray-300">City</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your city" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-gray-200"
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
                            <FormLabel className="dark:text-gray-300">State</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your state" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-gray-200"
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
                            <FormLabel className="dark:text-gray-300">ZIP Code</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter ZIP code" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-gray-200"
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
                          <FormLabel className="dark:text-gray-300">Phone Number</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter phone number" 
                              {...field} 
                              className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-gray-200"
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
              <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-neutral-700">
                <h2 className="text-xl font-semibold mb-4 dark:text-white flex items-center gap-2">
                  <FiCreditCard className="text-orange-500" />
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
                            className="grid grid-cols-1 md:grid-cols-3 gap-4"
                          >
                            {/* Card Payment */}
                            <FormItem className="flex flex-col">
                              <FormControl>
                                <RadioGroupItem value="card" id="card" className="peer hidden" />
                              </FormControl>
                              <FormLabel 
                                htmlFor="card" 
                                className="flex flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-orange-500 [&:has([data-state=checked])]:border-orange-500 dark:border-neutral-600 dark:hover:bg-neutral-700 cursor-pointer"
                              >
                                <FiCreditCard className="mb-2 text-2xl text-orange-500" />
                                <span className="dark:text-white">Credit/Debit Card</span>
                              </FormLabel>
                            </FormItem>
                            
                            {/* UPI Payment */}
                            <FormItem className="flex flex-col">
                              <FormControl>
                                <RadioGroupItem value="upi" id="upi" className="peer hidden" />
                              </FormControl>
                              <FormLabel 
                                htmlFor="upi" 
                                className="flex flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-orange-500 [&:has([data-state=checked])]:border-orange-500 dark:border-neutral-600 dark:hover:bg-neutral-700 cursor-pointer"
                              >
                                <FiSmartphone className="mb-2 text-2xl text-orange-500" />
                                <span className="dark:text-white">UPI Payment</span>
                              </FormLabel>
                            </FormItem>
                            
                            {/* Cash on Delivery */}
                            <FormItem className="flex flex-col">
                              <FormControl>
                                <RadioGroupItem value="cash" id="cash" className="peer hidden" />
                              </FormControl>
                              <FormLabel 
                                htmlFor="cash" 
                                className="flex flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-orange-500 [&:has([data-state=checked])]:border-orange-500 dark:border-neutral-600 dark:hover:bg-neutral-700 cursor-pointer"
                              >
                                <TbTruckDelivery className="mb-2 text-2xl text-orange-500" />
                                <span className="dark:text-white">Cash on Delivery</span>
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
                    <div className="mt-6 space-y-4">
                      <FormField
                        control={form.control}
                        name="cardNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="dark:text-gray-300">Card Number</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="1234 5678 9012 3456" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-gray-200"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="expiryDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="dark:text-gray-300">Expiry Date</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="MM/YY" 
                                  {...field} 
                                  className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-gray-200"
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
                              <FormLabel className="dark:text-gray-300">CVV</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="123" 
                                  {...field} 
                                  className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-gray-200"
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
                    <div className="mt-6">
                      <FormField
                        control={form.control}
                        name="upiId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="dark:text-gray-300">UPI ID</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="yourname@upi" 
                                {...field} 
                                className="dark:bg-neutral-700 dark:border-neutral-600 dark:text-gray-200"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                        We'll send a payment request to this UPI ID
                      </p>
                    </div>
                  )}

               {paymentMethod === 'cash' && (
                    <div className="mt-6">
                      <FormField
                        control={form.control}
                        name="upiId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="dark:text-gray-300">Cash on Delivery</FormLabel>
                            <FormControl>
                              <p className='text-sm text-gray-500 dark:text-gray-400 mt-2'>You will pay cash on delivery</p>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  )} 
                </Form>
              </div>
            </div>

            {/* Order Summary - Right Column */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-neutral-700 sticky top-6">
                <h2 className="text-xl font-semibold mb-4 dark:text-white flex items-center gap-2"><MdOutlineSummarize className="text-orange-500"/>Order Summary</h2>
                
                <div className="max-h-96 overflow-y-auto pr-2 mb-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-neutral-700">
                      <div className="flex items-center gap-3">
                        <div>
                          <p className="font-medium dark:text-white">{item.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="text-orange-500 dark:text-orange-300 font-medium">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-gray-100 dark:border-neutral-700 pt-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Delivery</span>
                    <span className="dark:text-white">Free</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold mt-4">
                    <span className="dark:text-white">Total</span>
                    <span className="text-orange-500 dark:text-orange-300">₹{totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg mt-6 font-medium transition-colors"
                  onClick={form.handleSubmit(onSubmit)}
                >
                  Place Order
                </Button>

                <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 text-center">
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