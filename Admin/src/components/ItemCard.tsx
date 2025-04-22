// import { MenuItem } from '../types/types';

// type ItemCardProps = {
//   item: MenuItem;
//   onDelete: (id: string) => void;
//   onEdit: (item: MenuItem) => void;
// };

// export const ItemCard = ({ item, onDelete, onEdit }: ItemCardProps) => {
//       const getImageSrc = () => {
//             if (typeof item.image === 'string') {
//               return item.image || 'https://via.placeholder.com/300';
//             }
//             return item.image ? String(item.image) : 'https://via.placeholder.com/300';
//           };
//   return (
//     <div className="bg-[var(--bg-light)] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
//        <div className="h-48 overflow-hidden">
//         <img
//           src={getImageSrc()}
//           alt={item.name}
//           className="w-full h-full object-cover"
//         />
//       </div>
//       <div className="p-4">
//         <div className="flex justify-between items-start">
//           <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
//           <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
//             {item.category}
//           </span>
//         </div>
//         <div className="mt-2 flex justify-between items-center">
//           <span className="dark:text-[var(--text-secondary)]">₹{item.price.toFixed(2)}</span>
         
//         </div>
//         <div className="mt-4 flex space-x-2">
//           <button
//             onClick={() => onEdit(item)}
//             className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors cursor-pointer"
//           >
//             Edit
//           </button>
//           <button
//             onClick={() => onDelete(item.id)}
//             className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors cursor-pointer"
//           >
//             Delete
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };