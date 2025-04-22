// import { useState } from 'react';
// import { useRestaurant } from '../context/RestaurantContext';
// import { CATEGORIES } from '../types/types';

// export const AddItemForm = () => {
//   const { addMenuItem } = useRestaurant();
//   const [formData, setFormData] = useState({
//     name: '',
//     price: 0,
//     rating: 0,
//     category: CATEGORIES[0].name,
//     image: '',
//   });

//   const [previewImage, setPreviewImage] = useState<string | null>(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: name === 'price' || name === 'rating' ? parseFloat(value) : value,
//     }));
//   };

//   const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       // Validate image size (max 2MB)
//       if (file.size > 2 * 1024 * 1024) {
//         alert('Image size should be less than 2MB');
//         return;
//       }

//       const reader = new FileReader();
//       reader.onloadstart = () => setIsSubmitting(true);
//       reader.onloadend = () => {
//         setFormData(prev => ({
//           ...prev,
//           image: reader.result as string,
//         }));
//         setPreviewImage(reader.result as string);
//         setIsSubmitting(false);
//       };
//       reader.onerror = () => {
//         alert('Error reading file');
//         setIsSubmitting(false);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);
    
//     try {
//       addMenuItem(formData);
//       // Reset form after successful submission
//       setFormData({
//         name: '',
//         price: 0,
//         rating: 0,
//         category: CATEGORIES[0].name,
//         image: '',
//       });
//       setPreviewImage(null);
//     } catch (error) {
//       console.error('Error adding item:', error);
//       alert('Failed to add item');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div>
//         <label className="block text-sm font-medium text-[var(--label)] mb-1">Name *</label>
//         <input
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           required
//           placeholder="Enter item name"
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-[var(--label)] mb-1">Price *</label>
//         <div className="relative">
//           <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">₹</span>
//           <input
//             type="number"
//             name="price"
//             value={formData.price || ''}
//             onChange={handleChange}
//             min="0"
//             step="0.01"
//             className="w-full pl-8 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             required
//             placeholder="0.00"
//           />
//         </div>
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-[var(--label)] mb-1">Rating (1-5)</label>
//         <input
//           type="number"
//           name="rating"
//           value={formData.rating || ''}
//           onChange={handleChange}
//           min="0"
//           max="5"
//           step="0.1"
//           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           placeholder="3.5"
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-[var(--label)] mb-1">Category *</label>
//         <select
//           name="category"
//           value={formData.category}
//           onChange={handleChange}
//           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           required
//         >
//           {CATEGORIES.map(category => (
//             <option key={category.name} value={category.name}>
//               {category.emoji} {category.name}
//             </option>
//           ))}
//         </select>
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-[var(--label)] mb-1">Item Image</label>
//         <div className="space-y-2">
//           <label className="flex flex-col items-center justify-center w-full p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
//             <div className="flex flex-col items-center justify-center">
//               {previewImage ? (
//                 <img 
//                   src={previewImage} 
//                   alt="Preview" 
//                   className="w-16 h-16 object-cover rounded-md mb-2"
//                 />
//               ) : (
//                 <>
//                   <svg
//                     className="w-8 h-8 text-gray-500"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
//                     />
//                   </svg>
//                   <p className="text-sm text-gray-500 mt-2">
//                     Click to upload or drag and drop
//                   </p>
//                   <p className="text-xs text-gray-400">PNG, JPG up to 2MB</p>
//                 </>
//               )}
//             </div>
//             <input
//               type="file"
//               accept="image/png, image/jpeg, image/jpg"
//               onChange={handleImageChange}
//               className="hidden"
//               disabled={isSubmitting}
//             />
//           </label>
//         </div>
//       </div>

//       <button
//         type="submit"
//         disabled={isSubmitting}
//         className={`w-full py-2 px-4 rounded-lg transition-colors ${
//           isSubmitting
//             ? 'bg-blue-400 cursor-not-allowed'
//             : 'bg-blue-600 hover:bg-blue-700 text-white'
//         }`}
//       >
//         {isSubmitting ? 'Adding Item...' : 'Add Menu Item'}
//       </button>
//     </form>
//   );
// };