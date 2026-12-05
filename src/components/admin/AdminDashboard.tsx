import React, { useState } from 'react';
import { 
  Package, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  CreditCard,
  TrendingUp,
  Search,
  Filter,
  Download,
  Plus,
  Eye,
  Edit,
  Phone,
  Mail,
  Calendar,
  User,
  FileText,
  MoreVertical
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Mock data types
interface Order {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  packageService: string;
  orderDate: string;
  paymentStatus: 'Paid' | 'Partial' | 'Unpaid';
  paymentAmount: number;
  totalAmount: number;
  deliveryStatus: 'Delivered' | 'In Process' | 'Canceled';
  deliveredBy?: string;
  deliveryDate?: string;
  deliveryTime?: string;
  notes?: string;
}

// Neutral demo orders
const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    clientName: 'Sample Client A',
    clientEmail: 'client-a@example.com',
    clientPhone: '+971 50 000 0001',
    packageService: 'Standard Monthly Plan',
    orderDate: 'Sample Date 1',
    paymentStatus: 'Paid',
    paymentAmount: 750,
    totalAmount: 750,
    deliveryStatus: 'Delivered',
    deliveredBy: 'Demo Team Member',
    deliveryDate: 'Sample Delivery 1',
    deliveryTime: '14:30',
    notes: 'Sample order record for preview'
  },
  {
    id: 'ORD-002',
    clientName: 'Sample Client B',
    clientEmail: 'client-b@example.com',
    clientPhone: '+971 50 000 0002',
    packageService: 'Complete Brand & Website',
    orderDate: 'Sample Date 2',
    paymentStatus: 'Partial',
    paymentAmount: 1175,
    totalAmount: 2350,
    deliveryStatus: 'In Process',
    deliveredBy: 'Demo Team Member',
    notes: 'Sample in-progress record'
  },
  {
    id: 'ORD-003',
    clientName: 'Sample Client C',
    clientEmail: 'client-c@example.com',
    clientPhone: '+971 50 000 0003',
    packageService: 'Basic Monthly Plan',
    orderDate: 'Sample Date 3',
    paymentStatus: 'Unpaid',
    paymentAmount: 0,
    totalAmount: 300,
    deliveryStatus: 'Canceled',
    notes: 'Sample canceled record'
  }
];

const AdminDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [chartPeriod, setChartPeriod] = useState('monthly');

  // Calculate summary statistics
  const totalOrders = mockOrders.length;
  const deliveredOrders = mockOrders.filter(order => order.deliveryStatus === 'Delivered').length;
  const pendingOrders = mockOrders.filter(order => order.deliveryStatus === 'In Process').length;
  const totalPaymentReceived = mockOrders.reduce((sum, order) => sum + order.paymentAmount, 0);
  const totalPaymentRemaining = mockOrders.reduce((sum, order) => sum + (order.totalAmount - order.paymentAmount), 0);

  // Filter orders based on search and status
  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || order.deliveryStatus.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
      case 'Paid':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'In Process':
      case 'Partial':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Canceled':
      case 'Unpaid':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-blue-100 border border-blue-300 text-blue-800 text-xs font-medium">
                Demo preview
              </span>
            </div>
            <p className="text-gray-600 mt-1">Sample layout for service order management</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Order
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card className="bg-white shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalOrders}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Orders Delivered</CardTitle>
              <CheckCircle className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">{deliveredOrders}</div>
              <p className="text-xs text-muted-foreground">Completed successfully</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Orders Pending</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{pendingOrders}</div>
              <p className="text-xs text-muted-foreground">In progress</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Payment Received</CardTitle>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">{totalPaymentReceived} AED</div>
              <p className="text-xs text-muted-foreground">Total collected</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Payment Remaining</CardTitle>
              <CreditCard className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{totalPaymentRemaining} AED</div>
              <p className="text-xs text-muted-foreground">Outstanding amount</p>
            </CardContent>
          </Card>
        </div>

        {/* Orders Trend Chart */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Orders Trend</CardTitle>
              <Tabs value={chartPeriod} onValueChange={setChartPeriod}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="monthly">Monthly</TabsTrigger>
                  <TabsTrigger value="weekly">Weekly</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Chart visualization would go here</p>
                <p className="text-sm text-gray-400">Integration with chart library needed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters and Search */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Clients & Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by client name or order ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="in process">In Process</SelectItem>
                  <SelectItem value="canceled">Canceled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Client</TableHead>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Package/Service</TableHead>
                    <TableHead>Order Date</TableHead>
                    <TableHead>Payment Status</TableHead>
                    <TableHead>Delivery Status</TableHead>
                    <TableHead>Delivered By</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{order.clientName}</div>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Phone className="h-3 w-3" />
                            {order.clientPhone}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Mail className="h-3 w-3" />
                            {order.clientEmail}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono">{order.id}</TableCell>
                      <TableCell>{order.packageService}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          {order.orderDate}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(order.paymentStatus)}>
                          {order.paymentStatus}
                        </Badge>
                        <div className="text-sm text-gray-500 mt-1">
                          {order.paymentAmount} / {order.totalAmount} AED
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(order.deliveryStatus)}>
                          {order.deliveryStatus}
                        </Badge>
                        {order.deliveryDate && (
                          <div className="text-sm text-gray-500 mt-1">
                            {order.deliveryDate} at {order.deliveryTime}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {order.deliveredBy && (
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-gray-400" />
                            {order.deliveredBy}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => setSelectedOrder(order)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Order Details - {order.id}</DialogTitle>
                              </DialogHeader>
                              {selectedOrder && (
                                <div className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <h4 className="font-medium mb-2">Client Information</h4>
                                      <div className="space-y-1 text-sm">
                                        <p><strong>Name:</strong> {selectedOrder.clientName}</p>
                                        <p><strong>Email:</strong> {selectedOrder.clientEmail}</p>
                                        <p><strong>Phone:</strong> {selectedOrder.clientPhone}</p>
                                      </div>
                                    </div>
                                    <div>
                                      <h4 className="font-medium mb-2">Order Information</h4>
                                      <div className="space-y-1 text-sm">
                                        <p><strong>Package:</strong> {selectedOrder.packageService}</p>
                                        <p><strong>Order Date:</strong> {selectedOrder.orderDate}</p>
                                        <p><strong>Total Amount:</strong> {selectedOrder.totalAmount} AED</p>
                                        <p><strong>Paid Amount:</strong> {selectedOrder.paymentAmount} AED</p>
                                      </div>
                                    </div>
                                  </div>
                                  {selectedOrder.deliveredBy && (
                                    <div>
                                      <h4 className="font-medium mb-2">Delivery Information</h4>
                                      <div className="space-y-1 text-sm">
                                        <p><strong>Delivered By:</strong> {selectedOrder.deliveredBy}</p>
                                        <p><strong>Delivery Date:</strong> {selectedOrder.deliveryDate}</p>
                                        <p><strong>Delivery Time:</strong> {selectedOrder.deliveryTime}</p>
                                      </div>
                                    </div>
                                  )}
                                  {selectedOrder.notes && (
                                    <div>
                                      <h4 className="font-medium mb-2">Notes</h4>
                                      <p className="text-sm bg-gray-50 p-3 rounded">{selectedOrder.notes}</p>
                                    </div>
                                  )}
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;