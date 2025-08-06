import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Wrench, Shield, Clock } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Wrench,
    title: "Expert Repairs",
    description: "Professional bike maintenance and repair services by certified technicians.",
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    description: "All our work comes with a quality guarantee and warranty coverage.",
  },
  {
    icon: Clock,
    title: "Quick Turnaround",
    description: "Fast and efficient service to get you back on the road quickly.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <div className="mx-auto w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mb-6">
              <Wrench className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900">
              Garage Customer
              <span className="text-blue-600"> Portal</span>
            </h1>
            <p className="text-xl text-gray-600 font-normal max-w-3xl mx-auto">
              Your trusted partner for professional bike maintenance and repair services. 
              Track your service history and manage appointments online.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 font-medium">
              <Link href="/dashboard">
                Access Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="font-medium">
              <Link href="/login">
                Customer Login
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <service.icon className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="font-semibold text-gray-900">{service.title}</CardTitle>
                <CardDescription className="font-normal text-gray-600">{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Card className="max-w-2xl mx-auto border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="font-semibold text-gray-900">Why Choose Our Service?</CardTitle>
              <CardDescription className="font-normal text-gray-600">
                We provide comprehensive bike maintenance services with customer-first approach.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-sm text-gray-600 font-normal">
                  ✅ Certified and experienced technicians<br />
                  ✅ Online service tracking and history<br />
                  ✅ Competitive pricing and transparent quotes<br />
                  ✅ Quality parts and professional tools<br />
                  ✅ Customer satisfaction guaranteed<br />
                  ✅ Convenient appointment scheduling
                </div>
                <Button asChild className="bg-blue-600 hover:bg-blue-700 font-medium">
                  <Link href="/login">
                    Get Started Today
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}