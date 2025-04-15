import { useState } from 'react';
import imageCompression from 'browser-image-compression';
import { useRestaurant } from '../context/RestaurantContext';
import { EditItemModal } from './EditItemModal';
import { ItemCard } from './ItemCard';
import { CATEGORIES } from '../types/types';
import { IoMdAdd } from "react-icons/io";
import { TbLetterX } from "react-icons/tb";
import { CiImageOn } from "react-icons/ci";
import {Table,TableBody,TableCell,TableHead,TableHeader,TableRow,} from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {Pagination,PaginationContent,PaginationEllipsis,PaginationItem,PaginationLink, PaginationNext,PaginationPrevious,} from '../components/ui/pagination';



// AddItemModal component to contain the form in a popup
const AddItemModal = ({ onClose }: { onClose: () => void }) => {
  const { addMenuItem } = useRestaurant();
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    category: CATEGORIES[0].name,
    image: '',
  });

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'rating' ? parseFloat(value) : value,
    }));
  };

  // const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0];
  //   if (file) {
  //     // Validate image size (max 2MB)
  //     if (file.size > 2 * 1024 * 1024) {
  //       alert('Image size should be less than 2MB');
  //       return;
  //     }

  //     const reader = new FileReader();
  //     reader.onloadstart = () => setIsSubmitting(true);
  //     reader.onloadend = () => {
  //       setFormData(prev => ({
  //         ...prev,
  //         image: reader.result as string,
  //       }));
  //       setPreviewImage(reader.result as string);
  //       setIsSubmitting(false);
  //     };
  //     reader.onerror = () => {
  //       alert('Error reading file');
  //       setIsSubmitting(false);
  //     };
  //     reader.readAsDataURL(file);
  //   }
  // };


            //Compress the image 

     const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
       const file = e.target.files?.[0];
       if (file) {
         if (file.size > 4 * 1024 * 1024) {
           alert('Image size should be less than 4MB');
           return;
         }
     
         const options = {
           maxSizeMB: 0.05, // = 50KB
           maxWidthOrHeight: 800,
           useWebWorker: true,
           fileType: "image/webp"
         };
         const compressedFile = await imageCompression(file, options);

         console.log('Original file size:', (file.size / 1024).toFixed(2), 'KB');
         console.log('Compressed file size:', (compressedFile.size / 1024).toFixed(2), 'KB');
     
     
         try {
           setIsSubmitting(true);
           const compressedFile = await imageCompression(file, options);
           const compressedDataUrl = await imageCompression.getDataUrlFromFile(compressedFile);
     
           setFormData(prev => ({
             ...prev,
             image: compressedDataUrl,
           }));
     
           setPreviewImage(compressedDataUrl);
         } catch (error) {
           console.error('Compression error:', error);
           alert('Failed to compress image');
         } finally {
           setIsSubmitting(false);
         }
       }
       
     };
     
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      addMenuItem(formData);
      // Close modal after successful submission
      onClose();
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Failed to add item');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0  backdrop-filter backdrop-blur-lg flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Add New Menu Item</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 cursor-pointer"
          >
          <TbLetterX/>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
              placeholder="Enter item name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">₹</span>
              <input
                type="number"
                name="price"
                value={formData.price || ''}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full pl-8 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
                placeholder="0.00"
              />
            </div>
          </div>


          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              {CATEGORIES.map(category => (
                <option key={category.name} value={category.name}>
                  {category.emoji} {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Item Image</label>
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

          </div>

          <div className="flex space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 py-2 px-4 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-1/2 py-2 px-4 rounded-lg transition-colors cursor-pointer ${
                isSubmitting
                  ? 'bg-blue-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isSubmitting ? 'Adding...' : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const MenuItems = () => {
  const { menuItems, deleteMenuItem, updateMenuItem } = useRestaurant();
  const [editingItem, setEditingItem] = useState<null | any>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentPage , setCurrentPage] = useState(1);
  const itemsPerPage=5

  //calculate the pagination 
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = menuItems.slice(indexOfFirstItem,indexOfLastItem)
  const totalPages = Math.ceil(menuItems.length / itemsPerPage)


  const handlePageChange = (page:number)=>{
    setCurrentPage(page)
  }

  const pageNumbers = []
  for(let i=1; i<=totalPages;i++){
    pageNumbers.push(i)
  }


  const getImageSrc = (image: string | File) => {
    if (typeof image === 'string') {
      return image || 'https://via.placeholder.com/300';
    }
    return image ? URL.createObjectURL(image) : 'https://via.placeholder.com/300';
  };


  return (
    <div className="p-8">
         <div className="max-w-7xl mx-auto">
           <div className="flex justify-between items-center mb-8">
             <h1 className="text-3xl font-bold font-serif text-black">Menu Items</h1>
             <Button 
               onClick={() => setIsAddModalOpen(true)}
               className="flex items-center gap-2 cursor-pointer"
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
             <div className="rounded-md border">
               <Table>
                 <TableHeader>
                   <TableRow className='text-lg font-light'>
                     <TableHead>Image</TableHead>
                     <TableHead>Name</TableHead>
                     <TableHead>Category</TableHead>
                     <TableHead>Price</TableHead>
                     <TableHead className="text-right">Actions</TableHead>
                   </TableRow>
                 </TableHeader>
                 <TableBody>
                   {currentItems.map(item => (
                     <TableRow key={item.id}>
                       <TableCell>
                         <div className="w-16 h-16 overflow-hidden rounded-md">
                           <img
                             src={getImageSrc(item.image)}
                             alt={item.name}
                             className="w-full h-full object-cover"
                           />
                         </div>
                       </TableCell>
                       <TableCell className="font-medium">{item.name}</TableCell>
                       <TableCell>
                         <Badge variant="outline" className="capitalize px-3 py-1">
                           {item.category}
                         </Badge>
                       </TableCell>
                       <TableCell>₹{item.price.toFixed(2)}</TableCell>
                     
                       <TableCell className="text-right space-x-2">
                         <Button
                           variant="outline"
                           size="sm"
                           onClick={() => setEditingItem(item)}
                           className='cursor-pointer'
                         >
                           Edit
                         </Button>
                         <Button
                           variant="destructive"
                           size="sm"
                           onClick={() => deleteMenuItem(item.id)}
                           className='cursor-pointer hover:bg-red-700'
                         >
                           Delete
                         </Button>
                       </TableCell>
                     </TableRow>
                   ))}
                 </TableBody>
               </Table>
             </div>

                  {/* pagination hai */}

             {menuItems.length > itemsPerPage &&(
               <div className='mt-4'>
                   <Pagination>
                     <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={()=>handlePageChange(Math.max(1,currentPage-1))}
                          className={currentPage===1? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>

                       {pageNumbers.map(number => {
                          if(
                            number === 1 || number === totalPages || (number >= currentPage -1 && number <= currentPage +1)
                          ){
                            return(
                              <PaginationItem key={number}>
                                <PaginationLink
                                  isActive={number === currentPage}
                                  onClick={() => handlePageChange(number)}
                                  className='cursor-pointer'
                                >{number}</PaginationLink>
                              </PaginationItem>
                            )
                          }
                          else if(
                            number === currentPage - 2 || number === currentPage + 2
                          ){
                            return(
                              <PaginationItem key={number}>
                                <PaginationEllipsis/>
                              </PaginationItem>
                            )
                          }
                          return null
                       })}

                       <PaginationItem>
                        <PaginationNext
                         onClick={()=> handlePageChange(Math.min(totalPages,currentPage+1))}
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