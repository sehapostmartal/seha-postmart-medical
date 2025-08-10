"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Package, 
  Star, 
  TrendingUp, 
  Grid, 
  List, 
  Search, 
  Filter,
  MessageCircle,
  Heart,
  ShoppingCart,
  Eye,
  Leaf,
  Shield,
  Loader2
} from "lucide-react"
import { useProducts } from "@/hooks/useProducts"
import { useCategories } from "@/hooks/useCategories"

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("default")
  const [featuredFilter, setFeaturedFilter] = useState<string>("")
  const [bestsellerFilter, setBestsellerFilter] = useState<string>("")

  // Fetch products with filters
  const { products, loading, error } = useProducts({
    categoryId: selectedCategoryId || undefined,
    featured: featuredFilter === "true" ? true : featuredFilter === "false" ? false : undefined,
    bestseller: bestsellerFilter === "true" ? true : bestsellerFilter === "false" ? false : undefined,
  })

  // Fetch categories
  const { categories: productCategories } = useCategories("PRODUCT")

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.nameAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.descriptionAr.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "name":
          return a.nameAr.localeCompare(b.nameAr)
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        default:
          return 0
      }
    })

    return sorted
  }, [products, searchQuery, sortBy])

  const handleWhatsAppOrder = (product: any) => {
    const message = `مرحباً، أرغب في طلب المنتج التالي:\n\nالمنتج: ${product.nameAr}\nالسعر: ${product.price} ريال\n\nأرجو إرسال تفاصيل الدفع والشحن. شكراً!`
    const whatsappUrl = `https://wa.me/819026838?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-green-600" />
          <p className="text-gray-600">جاري تحميل المنتجات...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            حدث خطأ في تحميل المنتجات
          </h3>
          <p className="text-gray-600 mb-4">
            {error}
          </p>
          <Button onClick={() => window.location.reload()}>
            إعادة المحاولة
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              منتجاتنا الطبيعية
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              منتجات DXN الطبيعية عالية الجودة، مختارة بعناية لتلبية احتياجاتك الصحية
            </p>
            <div className="flex items-center justify-center space-x-6 mt-4 text-sm text-gray-500">
              <div className="flex items-center">
                <Package className="w-4 h-4 ml-1" />
                <span>منتجات طبيعية</span>
              </div>
              <div className="flex items-center">
                <Leaf className="w-4 h-4 ml-1" />
                <span>جودة عالية</span>
              </div>
              <div className="flex items-center">
                <Shield className="w-4 h-4 ml-1" />
                <span>مضمونة</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="ابحث عن منتج..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 items-center">
            <Select value={selectedCategoryId} onValueChange={setSelectedCategoryId}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="الفئة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">الكل</SelectItem>
                {productCategories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.nameAr}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={featuredFilter} onValueChange={setFeaturedFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="مميز" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">الكل</SelectItem>
                <SelectItem value="true">مميز فقط</SelectItem>
                <SelectItem value="false">غير مميز</SelectItem>
              </SelectContent>
            </Select>

            <Select value={bestsellerFilter} onValueChange={setBestsellerFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="الأكثر مبيعاً" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">الكل</SelectItem>
                <SelectItem value="true">الأكثر مبيعاً</SelectItem>
                <SelectItem value="false">عادي</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="الترتيب" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">الافتراضي</SelectItem>
                <SelectItem value="price-low">السعر: الأقل أولاً</SelectItem>
                <SelectItem value="price-high">السعر: الأعلى أولاً</SelectItem>
                <SelectItem value="name">الاسم</SelectItem>
                <SelectItem value="newest">الأحدث</SelectItem>
              </SelectContent>
            </Select>

            {/* View Mode */}
            <div className="flex border rounded-lg">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            عرض {filteredAndSortedProducts.length} منتج{filteredAndSortedProducts.length !== 1 ? 'ات' : ''}
          </p>
        </div>

        {/* Products Grid/List */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow group">
                <div className="relative">
                  <div className="aspect-square bg-gray-200 rounded-t-lg flex items-center justify-center">
                    {product.image ? (
                      <img 
                        src={product.image} 
                        alt={product.nameAr}
                        className="w-full h-full object-cover rounded-t-lg"
                      />
                    ) : (
                      <Package className="w-16 h-16 text-gray-400" />
                    )}
                  </div>
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {product.isFeatured && (
                      <Badge className="bg-yellow-500 text-white">
                        <Star className="w-3 h-3 ml-1" />
                        مميز
                      </Badge>
                    )}
                    {product.isBestseller && (
                      <Badge className="bg-red-500 text-white">
                        <TrendingUp className="w-3 h-3 ml-1" />
                        الأكثر مبيعاً
                      </Badge>
                    )}
                    {!product.inStock && (
                      <Badge variant="secondary" className="bg-gray-500 text-white">
                        غير متوفر
                      </Badge>
                    )}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{product.nameAr}</CardTitle>
                  <CardDescription>{product.descriptionAr}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-green-600">
                      {product.price} ريال
                    </span>
                    <Badge variant="outline">{product.category?.nameAr}</Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      className="flex-1 bg-green-600 hover:bg-green-700"
                      disabled={!product.inStock}
                      onClick={() => handleWhatsAppOrder(product)}
                    >
                      <MessageCircle className="w-4 h-4 ml-2" />
                      اطلب الآن
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAndSortedProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.nameAr}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <Package className="w-16 h-16 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold">{product.nameAr}</h3>
                          <p className="text-gray-600">{product.descriptionAr}</p>
                        </div>
                        <div className="flex flex-col gap-1">
                          {product.isFeatured && (
                            <Badge className="bg-yellow-500 text-white">
                              <Star className="w-3 h-3 ml-1" />
                              مميز
                            </Badge>
                          )}
                          {product.isBestseller && (
                            <Badge className="bg-red-500 text-white">
                              <TrendingUp className="w-3 h-3 ml-1" />
                              الأكثر مبيعاً
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 mt-4">
                        <span className="text-2xl font-bold text-green-600">
                          {product.price} ريال
                        </span>
                        <Badge variant="outline">{product.category?.nameAr}</Badge>
                        {!product.inStock && (
                          <Badge variant="secondary" className="bg-gray-500 text-white">
                            غير متوفر
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button 
                        className="bg-green-600 hover:bg-green-700"
                        disabled={!product.inStock}
                        onClick={() => handleWhatsAppOrder(product)}
                      >
                        <MessageCircle className="w-4 h-4 ml-2" />
                        اطلب الآن
                      </Button>
                      <Button variant="outline">
                        <Eye className="w-4 h-4 ml-2" />
                        التفاصيل
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredAndSortedProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              لا توجد منتجات مطابقة
            </h3>
            <p className="text-gray-600">
              حاول تغيير معايير البحث أو الفلترة
            </p>
          </div>
        )}
      </div>
    </div>
  )
}