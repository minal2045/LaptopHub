import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Cpu, HardDrive, Monitor, Zap } from "lucide-react"

export default function HomePage() {
  const featuredLaptops = [
    {
      id: 1,
      name: 'MacBook Pro 16"',
      brand: "Apple",
      price: "$2,499",
      originalPrice: "$2,799",
      image: "/silver-macbook-pro.png",
      rating: 4.8,
      reviews: 1247,
      specs: {
        processor: "M3 Pro",
        ram: "18GB",
        storage: "512GB SSD",
        display: '16.2" Liquid Retina XDR',
      },
      badge: "Best Seller",
    },
    {
      id: 2,
      name: "ThinkPad X1 Carbon",
      brand: "Lenovo",
      price: "$1,899",
      originalPrice: "$2,199",
      image: "/placeholder-l8203.png",
      rating: 4.6,
      reviews: 892,
      specs: {
        processor: "Intel i7-13th Gen",
        ram: "16GB",
        storage: "1TB SSD",
        display: '14" WUXGA',
      },
      badge: "Business Choice",
    },
    {
      id: 3,
      name: "ROG Strix G16",
      brand: "ASUS",
      price: "$1,599",
      originalPrice: "$1,899",
      image: "/asus-rog-rgb-laptop.png",
      rating: 4.7,
      reviews: 634,
      specs: {
        processor: "Intel i7-13650HX",
        ram: "16GB DDR5",
        storage: "1TB SSD",
        display: '16" FHD 165Hz',
      },
      badge: "Gaming",
    },
  ]

  const categories = [
    {
      name: "Gaming Laptops",
      description: "High-performance laptops for gaming enthusiasts",
      image: "/placeholder-y8nhg.png",
      count: "24 models",
    },
    {
      name: "Business Laptops",
      description: "Professional laptops for work and productivity",
      image: "/placeholder-jtbmn.png",
      count: "18 models",
    },
    {
      name: "Ultrabooks",
      description: "Thin, light, and portable premium laptops",
      image: "/placeholder-tgmsb.png",
      count: "15 models",
    },
    {
      name: "Budget Laptops",
      description: "Affordable laptops without compromising quality",
      image: "/placeholder-uoji4.png",
      count: "32 models",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Monitor className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">LaptopHub</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Gaming
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Business
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Ultrabooks
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Support
              </Link>
            </div>
            <Button>Shop Now</Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Find Your Perfect
            <span className="text-primary block">Laptop</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover the latest laptops from top brands. Whether you're gaming, working, or creating, we have the
            perfect laptop for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Browse Laptops
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Compare Models
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Laptops */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Laptops</h2>
            <p className="text-muted-foreground text-lg">
              Hand-picked laptops that deliver exceptional performance and value
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredLaptops.map((laptop) => (
              <Card key={laptop.id} className="group hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div className="relative">
                    <Image
                      src={laptop.image || "/placeholder.svg"}
                      alt={laptop.name}
                      width={400}
                      height={300}
                      className="w-full h-64 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-4 left-4" variant="secondary">
                      {laptop.badge}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{laptop.brand}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{laptop.rating}</span>
                      <span className="text-sm text-muted-foreground">({laptop.reviews})</span>
                    </div>
                  </div>
                  <CardTitle className="mb-2">{laptop.name}</CardTitle>
                  <CardDescription className="mb-4">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center space-x-1">
                        <Cpu className="h-3 w-3" />
                        <span>{laptop.specs.processor}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Zap className="h-3 w-3" />
                        <span>{laptop.specs.ram}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <HardDrive className="h-3 w-3" />
                        <span>{laptop.specs.storage}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Monitor className="h-3 w-3" />
                        <span>{laptop.specs.display}</span>
                      </div>
                    </div>
                  </CardDescription>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold">{laptop.price}</span>
                      <span className="text-sm text-muted-foreground line-through">{laptop.originalPrice}</span>
                    </div>
                    <Button>View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground text-lg">Find the perfect laptop for your specific needs</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all cursor-pointer">
                <CardHeader className="p-0">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded-t-lg group-hover:scale-105 transition-transform"
                  />
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="mb-2">{category.name}</CardTitle>
                  <CardDescription className="mb-3">{category.description}</CardDescription>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{category.count}</span>
                    <Button variant="ghost" size="sm">
                      Explore →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose LaptopHub?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Free shipping on orders over $500. Get your laptop delivered within 2-3 business days.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Monitor className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Support</h3>
              <p className="text-muted-foreground">
                Our tech experts are here to help you choose the right laptop for your needs.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Best Prices</h3>
              <p className="text-muted-foreground">
                We guarantee the best prices on all laptops with our price match promise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Monitor className="h-6 w-6" />
                <span className="text-xl font-bold">LaptopHub</span>
              </div>
              <p className="text-gray-400">Your trusted destination for the latest laptops and technology.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    Gaming Laptops
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Business Laptops
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Ultrabooks
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Budget Laptops
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Warranty
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Returns
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Press
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 LaptopHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
