import { useState } from 'react';
import imageCompression from 'browser-image-compression';
import { useRestaurant } from '../context/RestaurantContext';
import { EditItemModal } from './EditItemModal';
import { CATEGORIES } from '../types/types';
import { IoMdAdd } from "react-icons/io";
import { TbLetterX } from "react-icons/tb";
import { CiImageOn } from "react-icons/ci";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow,} from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {Pagination,PaginationContent,PaginationEllipsis,PaginationItem,PaginationLink,PaginationNext,PaginationPrevious,} from '../components/ui/pagination';
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {Form,FormControl,FormDescription,FormField,FormItem,FormLabel,FormMessage,} from "../components/ui/form";
import { Input } from "../components/ui/input";
import {Select,SelectContent,SelectItem,SelectTrigger,SelectValue,} from "../components/ui/select";

// Define the form schema with Zod
const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z.coerce.number().min( 0,"Price must be a positive number"),
  category: z.string().min(1, "Category is required"),
  image: z.string().optional(),
});

// AddItemModal component to contain the form in a popup
const AddItemModal = ({ onClose }: { onClose: () => void }) => {
  const { addMenuItem } = useRestaurant();
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize the form with react-hook-form and zod validation
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      category: CATEGORIES[0].name,
      image: "",
    },
  });

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) {
        alert('Image size should be less than 4MB');
        return;
      }
  
      const options = {
        maxSizeMB: 0.05,
        maxWidthOrHeight: 800,
        useWebWorker: true,
        fileType: "image/webp"
      };
  
      try {
        setIsSubmitting(true);
        const compressedFile = await imageCompression(file, options);
        const compressedDataUrl = await imageCompression.getDataUrlFromFile(compressedFile);
  
        form.setValue("image", compressedDataUrl);
        setPreviewImage(compressedDataUrl);
      } catch (error) {
        console.error('Compression error:', error);
        alert('Failed to compress image');
      } finally {
        setIsSubmitting(false);
      }
    }
  };
  
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      addMenuItem(values);
      onClose();
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Failed to add item');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 backdrop-filter backdrop-blur-lg flex items-center justify-center z-50 p-4">
      <div className="bg-[var(--bg-light)] rounded-xl shadow-xl w-full max-w-md p-4 sm:p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Add New Menu Item</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-[var(--label)] cursor-pointer text-xl"
          >
            <TbLetterX/>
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
                    <Input placeholder="Enter item name" {...field} />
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
                        placeholder="0.00"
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
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                    <div className="space-y-2">
                      <label className="flex flex-col items-center justify-center w-full p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                        <div className="flex flex-col items-center justify-center">
                          {previewImage ? (
                            <img 
                              src={previewImage} 
                              alt="Preview" 
                              className="w-16 h-16 object-cover rounded-md mb-2"
                            />
                          ) : (
                            <>
                              <CiImageOn className="w-8 h-8 text-gray-400" />
                              <p className="text-sm text-gray-500 mt-2">
                                Click to upload or drag and drop
                              </p>
                              <p className="text-xs text-gray-400">images up to 4MB</p>
                            </>
                          )}
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                          disabled={isSubmitting}
                        />
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                type="button"
                onClick={onClose}
                variant="outline"
                className="w-full sm:w-1/2"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-1/2"
              >
                {isSubmitting ? 'Adding...' : 'Add Item'}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export const MenuItems = () => {
  const { menuItems, deleteMenuItem, updateMenuItem } = useRestaurant();
  const [editingItem, setEditingItem] = useState<null | any>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Responsive items per page
  const itemsPerPage = typeof window !== 'undefined' ? 
    (window.innerWidth < 640 ? 3 : 
     window.innerWidth < 768 ? 4 : 
     window.innerWidth < 1024 ? 5 : 6) : 5;

  // Calculate the pagination 
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = menuItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(menuItems.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const pageNumbers = [];
  for(let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  const getImageSrc = (image: string | File) => {
    if (typeof image === 'string') {
      return image || 'https://via.placeholder.com/300';
    }
    return image ? URL.createObjectURL(image) : 'https://via.placeholder.com/300';
  };

  return (
    <div className="p-4 sm:p-6 md:pl-20 lg:pl-64 ">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-center mb-6 gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-black">Menu Items</h1>
          <Button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 cursor-pointer w-full sm:w-auto"
          >
            <IoMdAdd /> Add Item
          </Button>
        </div>
        
        {menuItems.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-lg">No menu items yet. Add your first item!</p>
          </div>
        ) : (
          <>
            <div className="rounded-md border overflow-x-auto">
              <Table className="min-w-full">
                <TableHeader>
                  <TableRow className='text-sm sm:text-lg font-light'>
                    <TableHead className="px-2 sm:px-4">Image</TableHead>
                    <TableHead className="px-2 sm:px-4">Name</TableHead>
                    <TableHead className="px-2 sm:px-4">Category</TableHead>
                    <TableHead className="px-2 sm:px-4">Price</TableHead>
                    <TableHead className="px-2 sm:px-4 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentItems.map(item => (
                    <TableRow key={item.id} className="hover:bg-gray-50">
                      <TableCell className="px-2 sm:px-4 py-3">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 overflow-hidden rounded-md">
                          <img
                            src={getImageSrc(item.image)}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="px-2 sm:px-4 py-3 font-medium text-sm sm:text-base">
                        {item.name}
                      </TableCell>
                      <TableCell className="px-2 sm:px-4 py-3">
                        <Badge variant="outline" className="capitalize px-2 py-0.5 sm:px-3 sm:py-1 text-xs sm:text-sm">
                          {item.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-2 sm:px-4 py-3 text-sm sm:text-base">
                        ₹{item.price.toFixed(2)}
                      </TableCell>
                    
                      <TableCell className="px-2 sm:px-4 py-3 text-right space-x-1 sm:space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingItem(item)}
                          className='cursor-pointer text-xs sm:text-sm'
                        >
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => deleteMenuItem(item.id)}
                          className='cursor-pointer hover:bg-red-700 text-xs sm:text-sm'
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {menuItems.length > itemsPerPage && (
              <div className='mt-4'>
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                        className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>

                    {/* Show limited page numbers on mobile */}
                    {typeof window !== 'undefined' && window.innerWidth < 640 ? (
                      <>
                        {currentPage > 2 && (
                          <PaginationItem>
                            <PaginationEllipsis />
                          </PaginationItem>
                        )}
                        
                        {Array.from({ length: 3 }, (_, i) => {
                          const page = currentPage - 1 + i;
                          if (page < 1 || page > totalPages) return null;
                          return (
                            <PaginationItem key={page}>
                              <PaginationLink
                                isActive={page === currentPage}
                                onClick={() => handlePageChange(page)}
                                className='cursor-pointer'
                              >
                                {page}
                              </PaginationLink>
                            </PaginationItem>
                          );
                        })}
                        
                        {currentPage < totalPages - 1 && (
                          <PaginationItem>
                            <PaginationEllipsis />
                          </PaginationItem>
                        )}
                      </>
                    ) : (
                      // Show more page numbers on larger screens
                      pageNumbers.map(number => {
                        if (
                          number === 1 || 
                          number === totalPages || 
                          (number >= currentPage - 1 && number <= currentPage + 1)
                        ) {
                          return (
                            <PaginationItem key={number}>
                              <PaginationLink
                                isActive={number === currentPage}
                                onClick={() => handlePageChange(number)}
                                className='cursor-pointer'
                              >
                                {number}
                              </PaginationLink>
                            </PaginationItem>
                          );
                        } else if (
                          number === currentPage - 2 || number === currentPage + 2
                        ) {
                          return (
                            <PaginationItem key={number}>
                              <PaginationEllipsis />
                            </PaginationItem>
                          );
                        }
                        return null;
                      })
                    )}

                    <PaginationItem>
                      <PaginationNext
                        onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                        className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        )}

        {editingItem && (
          <EditItemModal
            item={editingItem}
            onClose={() => setEditingItem(null)}
            onSave={updateMenuItem}
          />
        )}

        {isAddModalOpen && (
          <AddItemModal onClose={() => setIsAddModalOpen(false)} />
        )}
      </div>
    </div>
  );
};