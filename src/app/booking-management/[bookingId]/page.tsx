"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Phone,
  User,
  Car,
  Wrench,
  Receipt,
  CreditCard,
  FileText,
  Edit,
  Star,
  CheckCircle,
  FileText as FileTextIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";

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
    id: number;
    name: string;
    price: number;
    image?: string;
  }[];
  invoice: {
    subtotal: number;
    tax: number;
    total: number;
  };
  paymentMethod: string;
  notes?: string;
  completionDate?: string;
  customerRating?: {
    rating: number;
    review: string;
    reviewDate: string;
    reviewerName: string;
  };
}

const mockBookings: { [key: string]: Booking } = {
  BK1034: {
    id: 2,
    bookingId: "#BK1034",
    customer: "John Doe",
    customerPhone: "+91 87654 32109",
    vehicle: "Yamaha MT-15",
    vehicleImage: "/api/placeholder/300/200",
    service: "Emergency Service",
    price: 4500,
    date: "22 Jun 2025, 02:00PM",
    assignedStaff: null,
    status: "Completed",
    bookingDateTime: "8 August 2025",
    pickupDateTime: "8 August 2025, 8:00 AM",
    dropDateTime: "8 August 2025, 4:00 AM",
    pickupLocation: "Radhe Radhe, Bhaktapur (8:00 AM)",
    dropLocation: "Radhe Radhe, Bhaktapur (4:00 AM)",
    serviceType: "Emergency Service",
    vehicleInfo: {
      make: "Yamaha",
      model: "MT-15",
      year: 2024,
      plateNumber: "DL 8C XY 5678",
      color: "Blue",
    },
    additionalServices: [
      {
        id: 1,
        name: "Oil Change",
        price: 250,
        image: "/api/placeholder/50/50",
      },
      {
        id: 2,
        name: "Brake Pad Replacement",
        price: 450,
        image: "/api/placeholder/50/50",
      },
      {
        id: 3,
        name: "Air Filter Change",
        price: 180,
        image: "/api/placeholder/50/50",
      },
      {
        id: 4,
        name: "Chain Lubrication",
        price: 120,
        image: "/api/placeholder/50/50",
      },
      {
        id: 5,
        name: "Spark Plug Replacement",
        price: 200,
        image: "/api/placeholder/50/50",
      },
      {
        id: 6,
        name: "Battery Check",
        price: 100,
        image: "/api/placeholder/50/50",
      },
      {
        id: 7,
        name: "Tire Pressure Check",
        price: 50,
        image: "/api/placeholder/50/50",
      },
      {
        id: 8,
        name: "Coolant Top-up",
        price: 150,
        image: "/api/placeholder/50/50",
      },
      {
        id: 9,
        name: "Headlight Adjustment",
        price: 80,
        image: "/api/placeholder/50/50",
      },
      {
        id: 10,
        name: "Horn Check",
        price: 60,
        image: "/api/placeholder/50/50",
      },
      {
        id: 11,
        name: "Mirror Adjustment",
        price: 40,
        image: "/api/placeholder/50/50",
      },
      {
        id: 12,
        name: "Indicator Check",
        price: 70,
        image: "/api/placeholder/50/50",
      },
      {
        id: 13,
        name: "Brake Fluid Check",
        price: 90,
        image: "/api/placeholder/50/50",
      },
      {
        id: 14,
        name: "Clutch Adjustment",
        price: 110,
        image: "/api/placeholder/50/50",
      },
      {
        id: 15,
        name: "Throttle Cable Check",
        price: 85,
        image: "/api/placeholder/50/50",
      },
      {
        id: 16,
        name: "Suspension Check",
        price: 130,
        image: "/api/placeholder/50/50",
      },
      {
        id: 17,
        name: "Carburetor Cleaning",
        price: 146,
        image: "/api/placeholder/50/50",
      },
      {
        id: 18,
        name: "Fuel Filter Change",
        price: 167,
        image: "/api/placeholder/50/50",
      },
      {
        id: 19,
        name: "Radiator Flush",
        price: 233,
        image: "/api/placeholder/50/50",
      },
      {
        id: 20,
        name: "Transmission Service",
        price: 197,
        image: "/api/placeholder/50/50",
      },
    ],
    invoice: {
      subtotal: 4500,
      tax: 450,
      total: 4950,
    },
    paymentMethod: "Khalti",
    notes: "Please make sure everything is fixed",
    completionDate: "22 Jun 2025, 01:30PM",
    customerRating: {
      rating: 4.0,
      review:
        "Great service! The technician was very professional and fixed my bike quickly. The pickup and drop service was on time. However, the cost was a bit higher than expected but overall satisfied with the quality of work.",
      reviewDate: "22 Jun 2025, 02:15PM",
      reviewerName: "John Doe",
    },
  },
};

export default function BookingDetailsPage({
  params,
}: {
  params: { bookingId: string };
}) {
  const router = useRouter();
  const booking = mockBookings[params.bookingId];

  if (!booking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="mb-2 text-xl font-bold text-gray-900">
            Booking Not Found
          </h1>
          <p className="mb-4 text-sm text-gray-600">
            The booking you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button onClick={() => router.push("/booking-management")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Bookings
          </Button>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const baseClasses =
      "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium";

    switch (status) {
      case "Completed":
        return (
          <span className={`${baseClasses} bg-green-100 text-green-700`}>
            {status}
          </span>
        );
      case "Rejected":
        return (
          <span className={`${baseClasses} bg-red-100 text-red-700`}>
            {status}
          </span>
        );
      case "Cancelled":
        return (
          <span className={`${baseClasses} bg-gray-100 text-gray-700`}>
            {status}
          </span>
        );
      case "In Progress":
        return (
          <span className={`${baseClasses} bg-blue-100 text-blue-700`}>
            {status}
          </span>
        );
      case "Pending":
        return (
          <span className={`${baseClasses} bg-yellow-100 text-yellow-700`}>
            {status}
          </span>
        );
      default:
        return <span className={baseClasses}>{status}</span>;
    }
  };

  const getPaymentMethodBadge = (method: string) => {
    return (
      <span className="inline-flex items-center rounded-full bg-purple-100 px-2 py-1 text-xs font-medium text-purple-700">
        {method}
      </span>
    );
  };

  const totalAdditionalServices = booking.additionalServices.reduce(
    (sum, service) => sum + service.price,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => router.push("/booking-management")}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="text-sm">Back to Bookings</span>
              </Button>
              <div className="border-l border-gray-300 pl-4">
                <h1 className="text-lg font-semibold text-gray-900">
                  Booking Details
                </h1>
                <div className="mt-1 flex items-center space-x-2 text-xs text-gray-500">
                  <span>Dashboard</span>
                  <span>→</span>
                  <span>Bookings</span>
                  <span>→</span>
                  <span className="font-medium text-blue-600">
                    {booking.bookingId}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button className="flex items-center space-x-2 bg-blue-600 text-white hover:bg-blue-700">
                <FileText className="h-4 w-4" />
                <span className="text-sm">Download Invoice</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-6">
        {/* Service Summary Card */}
        <Card className="mb-6 border-0 bg-white shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {booking.bookingId}
                </h2>
                {booking.completionDate && (
                  <p className="mt-1 text-sm text-gray-600">
                    Completed on {booking.completionDate}
                  </p>
                )}
                <div className="mt-2 flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Payment via</span>
                  {getPaymentMethodBadge(booking.paymentMethod)}
                </div>
              </div>
              <div className="text-right">
                {getStatusBadge(booking.status)}
                <div className="mt-2 text-xl font-bold text-gray-900">
                  ₹{booking.invoice.total.toLocaleString()}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer Details - Full Width */}
        <Card className="mb-6 border-0 bg-white shadow-sm">
          <CardContent className="p-6">
            <div className="mb-4 flex items-center space-x-2">
              <User className="h-4 w-4 text-gray-600" />
              <h3 className="text-base font-semibold text-gray-900">
                Customer Details
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs text-gray-600">Customer Name</p>
                <p className="text-sm font-medium text-gray-900">
                  {booking.customer}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-3 w-3 text-gray-500" />
                <div>
                  <p className="text-xs text-gray-600">Customer Phone</p>
                  <p className="text-sm font-medium text-gray-900">
                    {booking.customerPhone}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Service Details - Full Width */}
        <Card className="mb-6 border-0 bg-white shadow-sm">
          <CardContent className="p-6">
            <div className="mb-4 flex items-center space-x-2">
              <Car className="h-4 w-4 text-gray-600" />
              <h3 className="text-base font-semibold text-gray-900">
                Service Details
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-xs text-gray-600">Vehicle</p>
                <p className="text-sm font-medium text-gray-900">
                  {booking.vehicle}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Registration</p>
                <p className="text-sm font-medium text-gray-900">
                  {booking.vehicleInfo.plateNumber}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Service Type</p>
                <p className="text-sm font-medium text-gray-900">
                  {booking.serviceType}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Booking Date</p>
                <p className="text-sm font-medium text-gray-900">
                  {booking.bookingDateTime}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-3 w-3 text-green-600" />
                <div>
                  <p className="text-xs text-gray-600">Pick Up Location</p>
                  <p className="text-sm font-medium text-gray-900">
                    {booking.pickupLocation}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-3 w-3 text-red-600" />
                <div>
                  <p className="text-xs text-gray-600">Drop Location</p>
                  <p className="text-sm font-medium text-gray-900">
                    {booking.dropLocation}
                  </p>
                </div>
              </div>
            </div>
            {booking.notes && (
              <div className="mt-4">
                <p className="text-xs text-gray-600">Additional Notes</p>
                <p className="mt-1 rounded-md bg-gray-50 p-3 text-sm text-gray-900">
                  {booking.notes}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Additional Services */}
        <Card className="mb-6 border-0 bg-white shadow-sm">
          <CardContent className="p-6">
            <div className="mb-4 flex items-center space-x-2">
              <Wrench className="h-4 w-4 text-gray-600" />
              <h3 className="text-base font-semibold text-gray-900">
                Additional Services ({booking.additionalServices.length}{" "}
                Services)
              </h3>
            </div>
            <div className="overflow-hidden">
              <div className="max-h-80 overflow-y-auto">
                <table className="w-full">
                  <thead className="sticky top-0 bg-white">
                    <tr className="border-b border-gray-200">
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-900">
                        No.
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-900">
                        Image
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-900">
                        Service
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-900">
                        Price
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {booking.additionalServices.map((service, index) => (
                      <tr key={service.id} className="border-b border-gray-100">
                        <td className="px-3 py-2 text-xs text-gray-900">
                          {index + 1}
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100">
                            <Car className="h-4 w-4 text-blue-600" />
                          </div>
                        </td>
                        <td className="px-3 py-2 text-xs text-gray-900">
                          {service.name}
                        </td>
                        <td className="px-3 py-2 text-xs text-gray-900">
                          Rs. {service.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="mt-4 border-t border-gray-200 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">
                  Total Additional Services
                </span>
                <span className="text-sm font-bold text-gray-900">
                  Rs. {totalAdditionalServices.toLocaleString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer Rating and Review */}
        {booking.customerRating && (
          <Card className="border-0 bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="mb-4 flex items-center space-x-2">
                <Star className="h-4 w-4 text-gray-600" />
                <h3 className="text-base font-semibold text-gray-900">
                  Customer Rating And Review
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(booking.customerRating!.rating)
                            ? "fill-current text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {booking.customerRating.rating} / 5.0
                  </span>
                  <span className="text-xs text-gray-500">
                    {booking.customerRating.reviewDate}
                  </span>
                </div>
                <div>
                  <div className="mb-2 flex items-center space-x-2">
                    <FileTextIcon className="h-3 w-3 text-gray-600" />
                    <span className="text-sm font-medium text-gray-900">
                      Customer Review
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-gray-700">
                    {booking.customerRating.review}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-600">
                    Reviewed by {booking.customerRating.reviewerName}
                  </span>
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  <span className="text-xs font-medium text-green-600">
                    Verified Customer
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
