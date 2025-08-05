"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Star,
  Heart,
  Search,
  Filter,
  Fuel,
  Users,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Zap,
  Shield,
  Award,
} from "lucide-react"

interface Vehicle {
  id: number
  name: string
  brand: string
  price: number
  originalPrice?: number
  image: string
  rating: number
  reviews: number
  year: number
  mileage: string
  fuelType: string
  transmission: string
  seats: number
  category: string
  features: string[]
  description: string
  available: boolean
  location: string
  badge?: string
}

export default function DynamicCarWebsite() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBrand, setSelectedBrand] = useState("all")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState("all")
  const [favorites, setFavorites] = useState<number[]>([])
  const [compareList, setCompareList] = useState<number[]>([])
  const [showFilters, setShowFilters] = useState(false)

  const cars: Vehicle[] = [
    {
      id: 1,
      name: "Model S Plaid",
      brand: "Tesla",
      price: 89990,
      originalPrice: 94990,
      image: "/tesla-model-s.png",
      rating: 4.8,
      reviews: 342,
      year: 2024,
      mileage: "405 miles",
      fuelType: "Electric",
      transmission: "Automatic",
      seats: 5,
      category: "luxury",
      features: ["Autopilot", "Supercharging", "Premium Audio", "Glass Roof"],
      description: "The fastest production sedan ever built with tri-motor all-wheel drive.",
      available: true,
      location: "San Francisco, CA",
      badge: "Best Seller",
    },
    {
      id: 2,
      name: "Mustang GT",
      brand: "Ford",
      price: 55300,
      originalPrice: 58000,
      image: "/ford-mustang-gt.png",
      rating: 4.6,
      reviews: 189,
      year: 2024,
      mileage: "21 mpg",
      fuelType: "Gasoline",
      transmission: "Manual",
      seats: 4,
      category: "sports",
      features: ["V8 Engine", "Performance Package", "Brembo Brakes", "Track Apps"],
      description: "Iconic American muscle car with legendary V8 performance.",
      available: true,
      location: "Detroit, MI",
      badge: "Performance",
    },
    {
      id: 3,
      name: "Prius Prime",
      brand: "Toyota",
      price: 32350,
      originalPrice: 34500,
      image: "/toyota-prius-prime.png",
      rating: 4.4,
      reviews: 267,
      year: 2024,
      mileage: "127 mpg",
      fuelType: "Hybrid",
      transmission: "CVT",
      seats: 5,
      category: "eco",
      features: ["Solar Roof", "Wireless Charging", "Safety Sense 2.0", "JBL Audio"],
      description: "Most fuel-efficient car in America with plug-in hybrid technology.",
      available: true,
      location: "Los Angeles, CA",
      badge: "Eco-Friendly",
    },
    {
      id: 4,
      name: "X5 M Competition",
      brand: "BMW",
      price: 108900,
      originalPrice: 115000,
      image: "/bmw-x5-m.png",
      rating: 4.7,
      reviews: 156,
      year: 2024,
      mileage: "15 mpg",
      fuelType: "Gasoline",
      transmission: "Automatic",
      seats: 7,
      category: "suv",
      features: ["M Performance", "xDrive AWD", "Harman Kardon", "Panoramic Roof"],
      description: "High-performance luxury SUV with M-tuned twin-turbo V8 engine.",
      available: false,
      location: "New York, NY",
      badge: "Luxury",
    },
    {
      id: 5,
      name: "Civic Type R",
      brand: "Honda",
      price: 43990,
      originalPrice: 46000,
      image: "/honda-civic-type-r.png",
      rating: 4.5,
      reviews: 203,
      year: 2024,
      mileage: "25 mpg",
      fuelType: "Gasoline",
      transmission: "Manual",
      seats: 5,
      category: "sports",
      features: ["VTEC Turbo", "Brembo Brakes", "Recaro Seats", "Track Mode"],
      description: "Ultimate hot hatch with race-bred performance and daily usability.",
      available: true,
      location: "Chicago, IL",
      badge: "Track Ready",
    },
    {
      id: 6,
      name: "Wrangler Rubicon",
      brand: "Jeep",
      price: 48395,
      originalPrice: 51000,
      image: "/jeep-wrangler-rubicon.png",
      rating: 4.3,
      reviews: 298,
      year: 2024,
      mileage: "22 mpg",
      fuelType: "Gasoline",
      transmission: "Automatic",
      seats: 5,
      category: "suv",
      features: ["4x4 Capability", "Rock-Trac 4WD", "Removable Doors", "Fold-Down Windshield"],
      description: "Most capable SUV ever with legendary off-road performance.",
      available: true,
      location: "Denver, CO",
      badge: "Off-Road",
    },
  ]

  const brands = ["all", ...Array.from(new Set(cars.map((car) => car.brand)))]
  const categories = ["all", "luxury", "sports", "eco", "suv"]

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchesSearch =
        car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesBrand = selectedBrand === "all" || car.brand === selectedBrand
      const matchesCategory = selectedCategory === "all" || car.category === selectedCategory
      const matchesPrice =
        priceRange === "all" ||
        (priceRange === "under50k" && car.price < 50000) ||
        (priceRange === "50k-80k" && car.price >= 50000 && car.price < 80000) ||
        (priceRange === "over80k" && car.price >= 80000)

      return matchesSearch && matchesBrand && matchesCategory && matchesPrice
    })
  }, [searchTerm, selectedBrand, selectedCategory, priceRange])

  const toggleFavorite = (carId: number) => {
    setFavorites((prev) => (prev.includes(carId) ? prev.filter((id) => id !== carId) : [...prev, carId]))
  }

  const toggleCompare = (carId: number) => {
    setCompareList((prev) => {
      if (prev.includes(carId)) {
        return prev.filter((id) => id !== carId)
      } else if (prev.length < 3) {
        return [...prev, carId]
      }
      return prev
    })
  }

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedBrand("all")
    setSelectedCategory("all")
    setPriceRange("all")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Fuel className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">AutoHub</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#inventory" className="text-muted-foreground hover:text-foreground">
                Inventory
              </a>
              <a href="#financing" className="text-muted-foreground hover:text-foreground">
                Financing
              </a>
              <a href="#services" className="text-muted-foreground hover:text-foreground">
                Services
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground">
                Contact
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Heart className="h-4 w-4 mr-1" />
                {favorites.length}
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" disabled={compareList.length === 0}>
                    Compare ({compareList.length})
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <DialogHeader>
                    <DialogTitle>Compare Cars</DialogTitle>
                    <DialogDescription>Side-by-side comparison of selected vehicles</DialogDescription>
                  </DialogHeader>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {compareList.map((carId) => {
                      const car = cars.find((c) => c.id === carId)
                      if (!car) return null
                      return (
                        <Card key={car.id}>
                          <CardHeader className="p-4">
                            <Image
                              src={car.image || "/placeholder.svg"}
                              alt={car.name}
                              width={200}
                              height={150}
                              className="w-full h-32 object-cover rounded"
                            />
                            <CardTitle className="text-lg">{car.name}</CardTitle>
                            <CardDescription>${car.price.toLocaleString()}</CardDescription>
                          </CardHeader>
                          <CardContent className="p-4 pt-0">
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Year:</span>
                                <span>{car.year}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Fuel:</span>
                                <span>{car.fuelType}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Mileage:</span>
                                <span>{car.mileage}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Seats:</span>
                                <span>{car.seats}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Find Your Dream
            <span className="text-blue-400 block">Car Today</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover thousands of quality vehicles from trusted dealers. Search, compare, and find the perfect car for
            your lifestyle.
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto bg-white rounded-lg p-4 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search cars..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 text-gray-900"
                />
              </div>
              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger className="text-gray-900">
                  <SelectValue placeholder="Brand" />
                </SelectTrigger>
                <SelectContent>
                  {brands.map((brand) => (
                    <SelectItem key={brand} value={brand}>
                      {brand === "all" ? "All Brands" : brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="text-gray-900">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "All Categories" : category.charAt(0).toUpperCase() + category.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="text-gray-900">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="under50k">Under $50k</SelectItem>
                  <SelectItem value="50k-80k">$50k - $80k</SelectItem>
                  <SelectItem value="over80k">Over $80k</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Results Bar */}
      <section className="bg-muted/50 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">{filteredCars.length} cars found</span>
              {(searchTerm || selectedBrand !== "all" || selectedCategory !== "all" || priceRange !== "all") && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear Filters
                </Button>
              )}
            </div>
            <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)} className="md:hidden">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>
      </section>

      {/* Car Inventory */}
      <section id="inventory" className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCars.map((car) => (
              <Card key={car.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardHeader className="p-0 relative">
                  <div className="relative overflow-hidden">
                    <Image
                      src={car.image || "/placeholder.svg"}
                      alt={car.name}
                      width={400}
                      height={250}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {car.badge && (
                        <Badge variant="secondary" className="bg-white/90 text-gray-900">
                          {car.badge}
                        </Badge>
                      )}
                      {!car.available && <Badge variant="destructive">Sold</Badge>}
                    </div>
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      <Button
                        size="sm"
                        variant={favorites.includes(car.id) ? "default" : "secondary"}
                        className="h-8 w-8 p-0"
                        onClick={() => toggleFavorite(car.id)}
                      >
                        <Heart className={`h-4 w-4 ${favorites.includes(car.id) ? "fill-current" : ""}`} />
                      </Button>
                      <Button
                        size="sm"
                        variant={compareList.includes(car.id) ? "default" : "secondary"}
                        className="h-8 w-8 p-0"
                        onClick={() => toggleCompare(car.id)}
                        disabled={!compareList.includes(car.id) && compareList.length >= 3}
                      >
                        <span className="text-xs font-bold">C</span>
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{car.brand}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{car.rating}</span>
                      <span className="text-sm text-muted-foreground">({car.reviews})</span>
                    </div>
                  </div>
                  <CardTitle className="mb-2">{car.name}</CardTitle>
                  <CardDescription className="mb-4">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{car.year}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Fuel className="h-3 w-3" />
                        <span>{car.mileage}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Zap className="h-3 w-3" />
                        <span>{car.fuelType}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>{car.seats} seats</span>
                      </div>
                    </div>
                  </CardDescription>
                  <div className="flex items-center space-x-1 mb-4">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{car.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold">${car.price.toLocaleString()}</span>
                      {car.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${car.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button disabled={!car.available}>{car.available ? "View Details" : "Sold Out"}</Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>{car.name}</DialogTitle>
                          <DialogDescription>
                            {car.brand} • {car.year}
                          </DialogDescription>
                        </DialogHeader>
                        <Tabs defaultValue="overview" className="w-full">
                          <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="overview">Overview</TabsTrigger>
                            <TabsTrigger value="features">Features</TabsTrigger>
                            <TabsTrigger value="contact">Contact</TabsTrigger>
                          </TabsList>
                          <TabsContent value="overview" className="space-y-4">
                            <Image
                              src={car.image || "/placeholder.svg"}
                              alt={car.name}
                              width={600}
                              height={300}
                              className="w-full h-64 object-cover rounded-lg"
                            />
                            <p className="text-muted-foreground">{car.description}</p>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <h4 className="font-semibold mb-2">Specifications</h4>
                                <div className="space-y-1 text-sm">
                                  <div className="flex justify-between">
                                    <span>Year:</span>
                                    <span>{car.year}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Fuel Type:</span>
                                    <span>{car.fuelType}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Transmission:</span>
                                    <span>{car.transmission}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Seats:</span>
                                    <span>{car.seats}</span>
                                  </div>
                                </div>
                              </div>
                              <div>
                                <h4 className="font-semibold mb-2">Pricing</h4>
                                <div className="space-y-1 text-sm">
                                  <div className="flex justify-between">
                                    <span>Price:</span>
                                    <span className="font-bold">${car.price.toLocaleString()}</span>
                                  </div>
                                  {car.originalPrice && (
                                    <div className="flex justify-between">
                                      <span>Original:</span>
                                      <span className="line-through text-muted-foreground">
                                        ${car.originalPrice.toLocaleString()}
                                      </span>
                                    </div>
                                  )}
                                  <div className="flex justify-between">
                                    <span>Location:</span>
                                    <span>{car.location}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </TabsContent>
                          <TabsContent value="features" className="space-y-4">
                            <h4 className="font-semibold">Key Features</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {car.features.map((feature, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                  <Shield className="h-4 w-4 text-green-500" />
                                  <span className="text-sm">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </TabsContent>
                          <TabsContent value="contact" className="space-y-4">
                            <div className="space-y-4">
                              <div className="flex items-center space-x-2">
                                <Phone className="h-4 w-4" />
                                <span>(555) 123-4567</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Mail className="h-4 w-4" />
                                <span>sales@autohub.com</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <MapPin className="h-4 w-4" />
                                <span>{car.location}</span>
                              </div>
                              <div className="flex gap-2">
                                <Button className="flex-1">Schedule Test Drive</Button>
                                <Button variant="outline" className="flex-1 bg-transparent">
                                  Get Quote
                                </Button>
                              </div>
                            </div>
                          </TabsContent>
                        </Tabs>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCars.length === 0 && (
            <div className="text-center py-12">
              <Fuel className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No cars found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or browse all available vehicles.
              </p>
              <Button onClick={clearFilters}>Clear All Filters</Button>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose AutoHub?</h2>
            <p className="text-muted-foreground text-lg">Your trusted partner in finding the perfect vehicle</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-muted-foreground">
                Every vehicle undergoes thorough inspection and comes with our quality guarantee.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Best Prices</h3>
              <p className="text-muted-foreground">Competitive pricing with transparent fees and no hidden costs.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Support</h3>
              <p className="text-muted-foreground">
                Our experienced team helps you find the perfect car for your needs and budget.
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
                <Fuel className="h-6 w-6" />
                <span className="text-xl font-bold">AutoHub</span>
              </div>
              <p className="text-gray-400">Your trusted destination for quality vehicles and exceptional service.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Inventory</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    New Cars
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Used Cars
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Luxury Cars
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Electric Cars
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Financing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Trade-In
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Service Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Warranty
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>(555) 123-4567</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>info@autohub.com</span>
                </li>
                <li className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>123 Auto Street, Car City</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AutoHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
