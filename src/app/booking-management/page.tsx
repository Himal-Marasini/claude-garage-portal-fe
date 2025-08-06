"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import type { Column } from "@/components/ui/data-table";
import type { DateRange } from "react-day-picker";
import {
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Edit,
  Calendar,
  MapPin,
  Phone,
  User,
  Car,
  Wrench,
  Receipt,
  CreditCard,
  FileText,
  Search,
  RefreshCw,
} from "lucide-react";

interface Booking {
  id: number;
  bookingId: string;
  customer: string;
  customerPhone: string;
  vehicle: string;
  vehicleImage: string;
  service: string;
  price: number;
  date: string;
  assignedStaff: string | null;
  status: "Completed" | "Rejected" | "Cancelled" | "In Progress" | "Pending";
  // Extended details for view page
  bookingDateTime: string;
  pickupDateTime: string;
  dropDateTime: string;
  pickupLocation: string;
  dropLocation: string;
  serviceType: "General Service" | "Emergency Service";
  vehicleInfo: {
    make: string;
    model: string;
    year: number;
    plateNumber: string;
    color: string;
  };
  additionalServices: {
    name: string;
    price: number;
  }[];
  invoice: {
    subtotal: number;
    tax: number;
    total: number;
  };
  paymentMethod: string;
  notes?: string;
}

const mockPastBookings: Booking[] = [
  {
    id: 1,
    bookingId: "#BK1033",
    customer: "Suman R.",
    customerPhone: "+91 98765 43210",
    vehicle: "FZ V2",
    vehicleImage: "/api/placeholder/300/200",
    service: "General Service",
    price: 10000,
    date: "25 Jun 2025, 10:00AM",
    assignedStaff: "Ram S.",
    status: "Completed",
    bookingDateTime: "20 Jun 2025, 09:00AM",
    pickupDateTime: "25 Jun 2025, 10:00AM",
    dropDateTime: "25 Jun 2025, 06:00PM",
    pickupLocation: "Rajouri Garden, New Delhi",
    dropLocation: "Same as pickup",
    serviceType: "General Service",
    vehicleInfo: {
      make: "Yamaha",
      model: "FZ V2",
      year: 2023,
      plateNumber: "DL 3C AB 1234",
      color: "Black",
    },
    additionalServices: [
      { name: "Brake Replacement", price: 3000 },
      { name: "Sidelight Replacement", price: 1500 },
    ],
    invoice: {
      subtotal: 14500,
      tax: 1450,
      total: 15950,
    },
    paymentMethod: "Credit Card",
    notes: "Customer requested premium service package",
  },
  {
    id: 2,
    bookingId: "#BK1034",
    customer: "John D.",
    customerPhone: "+91 87654 32109",
    vehicle: "MT-15",
    vehicleImage: "/api/placeholder/300/200",
    service: "Emergency Service",
    price: 4500,
    date: "22 Jun 2025, 02:00PM",
    assignedStaff: null,
    status: "Rejected",
    bookingDateTime: "22 Jun 2025, 01:30PM",
    pickupDateTime: "22 Jun 2025, 02:00PM",
    dropDateTime: "22 Jun 2025, 04:00PM",
    pickupLocation: "Connaught Place, New Delhi",
    dropLocation: "Same as pickup",
    serviceType: "Emergency Service",
    vehicleInfo: {
      make: "Yamaha",
      model: "MT-15",
      year: 2024,
      plateNumber: "DL 8C XY 5678",
      color: "Blue",
    },
    additionalServices: [],
    invoice: {
      subtotal: 4500,
      tax: 450,
      total: 4950,
    },
    paymentMethod: "UPI",
    notes: "Emergency breakdown service",
  },
];

const mockOngoingBookings: Booking[] = [
  {
    id: 11,
    bookingId: "#BK1040",
    customer: "Alice M.",
    customerPhone: "+91 76543 21098",
    vehicle: "R15 V4",
    vehicleImage: "/api/placeholder/300/200",
    service: "Engine Repair",
    price: 15000,
    date: "05 Aug 2025, 09:00AM",
    assignedStaff: "Mike T.",
    status: "In Progress",
    bookingDateTime: "03 Aug 2025, 10:00AM",
    pickupDateTime: "05 Aug 2025, 09:00AM",
    dropDateTime: "05 Aug 2025, 07:00PM",
    pickupLocation: "Lajpat Nagar, New Delhi",
    dropLocation: "Same as pickup",
    serviceType: "General Service",
    vehicleInfo: {
      make: "Yamaha",
      model: "R15 V4",
      year: 2024,
      plateNumber: "DL 1C MN 9876",
      color: "Red",
    },
    additionalServices: [
      { name: "Oil Change", price: 2000 },
      { name: "Chain Cleaning", price: 800 },
    ],
    invoice: {
      subtotal: 17800,
      tax: 1780,
      total: 19580,
    },
    paymentMethod: "Cash",
    notes: "Complete engine overhaul required",
  },
];

export default function BookingManagementPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"past" | "ongoing">("past");
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date("2025-06-15"),
    to: new Date("2025-06-22"),
  });
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [channelFilter, setChannelFilter] = useState("All Channel");

  const handleViewBooking = (booking: Booking) => {
    const bookingId = booking.bookingId.replace("#", "");
    router.push(`/booking-management/${bookingId}`);
  };

  const filterBookings = (bookings: Booking[]) => {
    return bookings.filter((booking) => {
      // Date range filter
      if (dateRange?.from && dateRange?.to) {
        const datePart = booking.date.split(",")[0];
        if (datePart) {
          const bookingDate = new Date(datePart);
          if (bookingDate < dateRange.from || bookingDate > dateRange.to) {
            return false;
          }
        }
      }

      // Status filter
      if (statusFilter !== "All Status" && booking.status !== statusFilter) {
        return false;
      }

      // Channel filter (for demo purposes, we'll use payment method as channel)
      if (channelFilter !== "All Channel") {
        const channelMap: { [key: string]: string } = {
          Online: "Credit Card",
          Phone: "UPI",
          "Walk-in": "Cash",
          "Mobile App": "Khalti",
        };
        if (booking.paymentMethod !== channelMap[channelFilter]) {
          return false;
        }
      }

      return true;
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="h-3 w-3 text-green-600" />;
      case "Rejected":
        return <XCircle className="h-3 w-3 text-red-600" />;
      case "Cancelled":
        return <XCircle className="h-3 w-3 text-gray-600" />;
      case "In Progress":
        return <Clock className="h-3 w-3 text-blue-600" />;
      case "Pending":
        return <AlertCircle className="h-3 w-3 text-yellow-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses =
      "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border gap-1";

    switch (status) {
      case "Completed":
        return (
          <span
            className={`${baseClasses} border-green-200 bg-green-100 text-green-700`}
          >
            {getStatusIcon(status)}
            {status}
          </span>
        );
      case "Rejected":
        return (
          <span
            className={`${baseClasses} border-red-200 bg-red-100 text-red-700`}
          >
            {getStatusIcon(status)}
            {status}
          </span>
        );
      case "Cancelled":
        return (
          <span
            className={`${baseClasses} border-gray-200 bg-gray-100 text-gray-700`}
          >
            {getStatusIcon(status)}
            {status}
          </span>
        );
      case "In Progress":
        return (
          <span
            className={`${baseClasses} border-blue-200 bg-blue-100 text-blue-700`}
          >
            {getStatusIcon(status)}
            {status}
          </span>
        );
      case "Pending":
        return (
          <span
            className={`${baseClasses} border-yellow-200 bg-yellow-100 text-yellow-700`}
          >
            {getStatusIcon(status)}
            {status}
          </span>
        );
      default:
        return <span className={baseClasses}>{status}</span>;
    }
  };

  const pastBookingColumns: Column<Booking>[] = [
    {
      key: "id",
      header: "#",
      cell: (booking) => `${booking.id}.`,
      width: "w-12",
    },
    {
      key: "bookingId",
      header: "Booking ID",
      cell: (booking) => booking.bookingId,
    },
    {
      key: "customer",
      header: "Customer",
      cell: (booking) => booking.customer,
    },
    { key: "vehicle", header: "Vehicle", cell: (booking) => booking.vehicle },
    { key: "service", header: "Service", cell: (booking) => booking.service },
    {
      key: "price",
      header: "Price",
      cell: (booking) => `₹${booking.price.toLocaleString()}`,
    },
    { key: "date", header: "Date", cell: (booking) => booking.date },
    {
      key: "assignedStaff",
      header: "Assigned Staff",
      cell: (booking) => booking.assignedStaff || "N/A",
    },
    {
      key: "status",
      header: "Status",
      cell: (booking) => getStatusBadge(booking.status),
    },
    {
      key: "actions",
      header: "Actions",
      cell: (booking) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleViewBooking(booking)}
          className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800"
        >
          <Eye className="h-3 w-3" />
          View
        </Button>
      ),
    },
  ];

  const ongoingBookingColumns: Column<Booking>[] = [
    {
      key: "id",
      header: "#",
      cell: (booking) => `${booking.id}.`,
      width: "w-12",
    },
    {
      key: "bookingId",
      header: "Booking ID",
      cell: (booking) => booking.bookingId,
    },
    {
      key: "customer",
      header: "Customer",
      cell: (booking) => booking.customer,
    },
    { key: "vehicle", header: "Vehicle", cell: (booking) => booking.vehicle },
    { key: "service", header: "Service", cell: (booking) => booking.service },
    {
      key: "price",
      header: "Price",
      cell: (booking) => `₹${booking.price.toLocaleString()}`,
    },
    { key: "date", header: "Date", cell: (booking) => booking.date },
    {
      key: "assignedStaff",
      header: "Assigned Staff",
      cell: (booking) => booking.assignedStaff || "Not Assigned",
    },
    {
      key: "status",
      header: "Status",
      cell: (booking) => getStatusBadge(booking.status),
    },
    {
      key: "actions",
      header: "Actions",
      cell: (booking) => (
        <div className="flex space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleViewBooking(booking)}
            className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800"
          >
            <Eye className="h-3 w-3" />
            View
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1 text-xs text-orange-600 hover:text-orange-800"
          >
            <Edit className="h-3 w-3" />
            Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1 text-xs text-green-600 hover:text-green-800"
          >
            <CheckCircle className="h-3 w-3" />
            Complete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <div className="border-b border-blue-100 bg-white shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  Booking Management
                </h1>
                <div className="mt-1 flex items-center space-x-2 text-xs text-gray-500">
                  <span>Dashboard</span>
                  <span>→</span>
                  <span className="font-medium text-blue-600">Bookings</span>
                </div>
              </div>
            </div>

            {/* Tab Navigation - Moved to Header Right */}
            <div className="flex space-x-1 rounded-lg bg-gray-100 p-1">
              <button
                onClick={() => setActiveTab("past")}
                className={`flex items-center space-x-2 rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  activeTab === "past"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <CalendarDays className="h-4 w-4" />
                <span>Past Bookings</span>
              </button>
              <button
                onClick={() => setActiveTab("ongoing")}
                className={`flex items-center space-x-2 rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  activeTab === "ongoing"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <Clock className="h-4 w-4" />
                <span>Ongoing Bookings</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Controls and Filters */}
        <Card className="mb-6 border-0 bg-white shadow-lg">
          <CardContent className="p-0">
            {/* <div className="flex items-center justify-between border-b bg-gray-50 px-6 py-4">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-600">Date:</span>
                  <DateRangePicker
                    dateRange={dateRange}
                    onDateRangeChange={setDateRange}
                    placeholder="Select date range"
                    className="w-64"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-600">Channel:</span>
                  <select
                    value={channelFilter}
                    onChange={(e) => setChannelFilter(e.target.value)}
                    className="min-w-[120px] rounded-md border border-gray-300 bg-white px-2 py-1 text-xs focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="All Channel">All Channel</option>
                    <option value="Online">Online</option>
                    <option value="Phone">Phone</option>
                    <option value="Walk-in">Walk-in</option>
                    <option value="Mobile App">Mobile App</option>
                  </select>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-600">Status:</span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="min-w-[120px] rounded-md border border-gray-300 bg-white px-2 py-1 text-xs focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="All Status">All Status</option>
                    <option value="Completed">Completed</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Pending">Pending</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="relative">
                  <Search className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 transform text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search bookings..."
                    className="h-8 w-56 border-gray-300 pl-8 text-xs focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div> */}
          </CardContent>
        </Card>

        {/* Data Table */}
        <div className="transition-all duration-300 ease-in-out">
          {activeTab === "past" ? (
            <DataTable
              data={filterBookings(mockPastBookings)}
              columns={pastBookingColumns}
              searchPlaceholder="Search past bookings..."
              emptyMessage="No past bookings found"
            />
          ) : (
            <DataTable
              data={filterBookings(mockOngoingBookings)}
              columns={ongoingBookingColumns}
              searchPlaceholder="Search ongoing bookings..."
              emptyMessage="No ongoing bookings found"
            />
          )}
        </div>
      </div>
    </div>
  );
}
