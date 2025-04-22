import { useState, useEffect } from 'react';
import { MenuItem, CATEGORIES } from '../types/types';
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {Form,FormControl,FormField,FormItem,FormLabel,FormMessage,} from "../components/ui/form";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import {Select,SelectContent,SelectItem,SelectTrigger,SelectValue,} from "../components/ui/select";
import { TbLetterX } from "react-icons/tb";


const formSchema=z.object({
   name:z.string().min(1,"Name is required"),
   price:z.coerce.number().min(0,"price must be positive"),
   category:z.string().min(1,"category is must"),
   image:z.string().optional()
})

type EditItemModalProps = {
  item: MenuItem | null;
  onClose: () => void;
  onSave: (id: string, updatedItem: Omit<MenuItem, 'id'>) => void;
};

export const EditItemModal = ({ item, onClose, onSave }: EditItemModalProps) => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // Initialize the form with react-hook-form and zod validation
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      price: 0,
      category: CATEGORIES[0].name,
      image: '',
    },
  });

  // Update form values when the item changes
  useEffect(() => {
    if (item) {
      form.reset({
        name: item.name,
        price: item.price,
        category: item.category,
        image: typeof item.image === 'string' ? item.image : '',
      });
      setPreviewImage(typeof item.image === 'string' ? item.image : null);
    }
  }, [item, form]);

  // Handle image change
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        form.setValue("image", result);
        setPreviewImage(result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Form submission handler
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (item) {
      onSave(item.id, values);
      onClose();
    }
  };

  if (!item) return null;
  

  return (
    <div className="fixed inset-0 backdrop-filter backdrop-blur-lg flex items-center justify-center p-4 z-50">
      <div className="bg-[var(--bg-light)] p-6 rounded-xl shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Edit Menu Item</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-[var(--label)] cursor-pointer"
          >
            <TbLetterX />
          </button>
        </div>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name *</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price *</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">₹</span>
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        className="pl-8"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category *</FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    defaultValue={field.value}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {CATEGORIES.map(category => (
                        <SelectItem key={category.name} value={category.name}>
                          {category.emoji} {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Item Image</FormLabel>
                  <FormControl>
                    <div className="flex items-center space-x-4">
                      <label className="flex flex-col items-center justify-center w-full p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                        <div className="flex flex-col items-center justify-center">
                          <svg
                            className="w-8 h-8 text-gray-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            ></path>
                          </svg>
                          <p className="text-sm text-gray-500 mt-2">
                            {previewImage ? 'Change image' : 'Click to upload'}
                          </p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </label>
                      {previewImage && (
                        <div className="w-16 h-16 rounded-lg overflow-hidden">
                          <img
                            src={previewImage}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex space-x-3 pt-2">
              <Button
                type="submit"
                className="flex-1"
              >
                Save Changes
              </Button>
              <Button
                type="button"
                onClick={onClose}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};