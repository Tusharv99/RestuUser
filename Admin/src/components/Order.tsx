import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow,} from '../components/ui/table';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious,} from '../components/ui/pagination';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import {Select,SelectContent,SelectItem,SelectTrigger,SelectValue,} from '../components/ui/select';
import { Input } from '../components/ui/input';
import { CiSearch } from "react-icons/ci";
import orderData from '../data/orders.json';

export default function OrderPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [paymentFilter, setPaymentFilter] = useState<string | null>(null);
  const [deliveryFilter, setDeliveryFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 10;
  
  // Filter orders based on selected filters and search query
  const filteredOrders = orderData.filter(order => {
    // Apply status filters
    const paymentMatch = paymentFilter ? order.paymentStatus === paymentFilter : true;
    const deliveryMatch = deliveryFilter ? order.deliveryStatus === deliveryFilter : true;
    
    // Apply search filter (case insensitive)
    const searchMatch = searchQuery === '' || 
      order.customerId.toLowerCase().includes(searchQuery.toLowerCase()) || 
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    
    return paymentMatch && deliveryMatch && searchMatch;
  });
  
  // Calculate pagination for filtered data
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredOrders.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };
  
  // Reset all filters
  const showAllItems = () => {
    setPaymentFilter(null);
    setDeliveryFilter(null);
    setSearchQuery('');
    setCurrentPage(1);
  };
  
  // Handle search input change
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };
  
  // Generate page numbers for pagination
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }
  
  return (
    <div className="p-6 max-w-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-semibold font-serif">Orders</h1>
        <div className='flex flex-col border border-orange-600 items-center px-8 py-4 rounded-full '>
          <h1>Total Orders</h1>
          <p className="text-2xl font-bold">{filteredOrders.length}</p>
        </div>
      </div>
      
      {/* Search and Filter Controls */}
      <div className="flex flex-col gap-4 mb-6">
        
        <div className="flex flex-wrap gap-4 items-center">
          {/* Show All Items Button */}
          <Button
            variant={!paymentFilter && !deliveryFilter && !searchQuery ? "default" : "outline"}
            onClick={showAllItems}
          >
            Show All Items
          </Button>
          
          {/* Payment Status Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Payment:</span>
            <Select
              value={paymentFilter || ""}
              onValueChange={(value) => {
                setPaymentFilter(value === "all" ? null : value);
                setCurrentPage(1);
              }}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter payment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Payments</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Delivery Status Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Delivery:</span>
            <Select
              value={deliveryFilter || ""}
              onValueChange={(value) => {
                setDeliveryFilter(value === "all" ? null : value);
                setCurrentPage(1);
              }}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter delivery" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Deliveries</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>

             {/* Search Bar */}
        <div className="relative w-full max-w-md">
          <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by customer ID or name..."
            className="pl-10"
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
        </div>
      </div>
      
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer ID</TableHead>
              <TableHead>Customer Name</TableHead>
              <TableHead>Customer Address</TableHead>
              <TableHead>Payment Status</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Delivery Status</TableHead>
              <TableHead className="text-right">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentItems.length > 0 ? (
              currentItems.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.customerId}</TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>{order.customerAddress}</TableCell>
                  <TableCell>
                    <Badge variant={order.paymentStatus === 'success' ? 'default' : 'secondary'} 
                      className={order.paymentStatus === 'success' ? 'bg-green-500' : 'bg-yellow-500'}>
                      {order.paymentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>{order.numberOfItems}</TableCell>
                  <TableCell>
                    <Badge variant={order.deliveryStatus === 'success' ? 'default' : 'secondary'} 
                      className={order.deliveryStatus === 'success' ? 'bg-green-500' : 'bg-yellow-500'}>
                      {order.deliveryStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">₹{order.price}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  No orders found matching your criteria
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      
      {currentItems.length > 0 && (
        <div className="mt-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>
              
              {pageNumbers.map(number => {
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
                        className="cursor-pointer"
                      >
                        {number}
                      </PaginationLink>
                    </PaginationItem>
                  );
                }
                else if (
                  number === currentPage - 2 ||
                  number === currentPage + 2
                ) {
                  return (
                    <PaginationItem key={number}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  );
                }
                return null;
              })}
              
              <PaginationItem>
                <PaginationNext 
                  onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                  className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}