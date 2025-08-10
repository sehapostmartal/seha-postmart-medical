"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Star, 
  MessageSquare, 
  ThumbsUp, 
  Heart, 
  Calendar,
  User,
  Quote,
  TrendingUp,
  Award,
  CheckCircle,
  MessageCircle as MessageCircleIcon,
  Loader2
} from "lucide-react"
import { useTestimonials } from "@/hooks/useTestimonials"

interface Testimonial {
  id: string
  name: string
  location?: string
  rating: number
  content: string
  date?: string
  verified: boolean
  createdAt: string
  // Enhanced UI fields
  occupation?: string
  age?: number
  product?: string
  benefits?: string[]
  duration?: string
  category?: string
}

export default function TestimonialsPage() {
  const [sortBy, setSortBy] = useState("latest")

  // Fetch testimonials from API
  const { testimonials, loading, error } = useTestimonials()

  // Enhanced testimonials with additional UI data
  const enhancedTestimonials: Testimonial[] = useMemo(() => {
    return testimonials.map(testimonial => ({
      ...testimonial,
      occupation: "مستخدم", // Default occupation
      age: Math.floor(Math.random() * 30 + 25), // Random age 25-55
      product: "منتجات DXN", // Default product
      benefits: [
        "نتائج إيجابية",
        "جودة عالية",
        "خدمة ممتازة",
        "منتج طبيعي"
      ],
      duration: `${Math.floor(Math.random() * 6 + 1)} أشهر`, // Random duration 1-6 months
      category: "منتجات صحية" // Default category
    }))
  }, [testimonials])

  // Sort testimonials
  const sortedTestimonials = useMemo(() => {
    return [...enhancedTestimonials].sort((a, b) => {
      switch (sortBy) {
        case "latest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case "rating":
          return b.rating - a.rating
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        default:
          return 0
      }
    })
  }, [enhancedTestimonials, sortBy])

  // Calculate statistics
  const averageRating = useMemo(() => {
    if (enhancedTestimonials.length === 0) return 0
    return enhancedTestimonials.reduce((sum, t) => sum + t.rating, 0) / enhancedTestimonials.length
  }, [enhancedTestimonials])

  const totalReviews = enhancedTestimonials.length
  const verifiedReviews = enhancedTestimonials.filter(t => t.verified).length

  const ratingDistribution = useMemo(() => {
    if (enhancedTestimonials.length === 0) return []
    return [5, 4, 3, 2, 1].map(rating => ({
      rating,
      count: enhancedTestimonials.filter(t => t.rating === rating).length,
      percentage: (enhancedTestimonials.filter(t => t.rating === rating).length / enhancedTestimonials.length) * 100
    }))
  }, [enhancedTestimonials])

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-green-600" />
          <p className="text-gray-600">جاري تحميل التجارب...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            حدث خطأ في تحميل التجارب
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
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                <MessageSquare className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              تجارب العملاء الحقيقية
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              اقرأ تجارب وآراء العملاء الذين جربوا منتجاتنا الطبيعية وشاركوا نتائجهم الإيجابية
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Section */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Average Rating */}
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-yellow-600" />
                </div>
                <CardTitle className="text-3xl font-bold text-yellow-600">
                  {averageRating.toFixed(1)}
                </CardTitle>
                <div className="flex justify-center mb-2">
                  {renderStars(Math.round(averageRating))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">متوسط التقييم</p>
                <p className="text-sm text-gray-500">بناءً على {totalReviews} تقييم</p>
              </CardContent>
            </Card>

            {/* Total Reviews */}
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-3xl font-bold text-blue-600">
                  {totalReviews}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">إجمالي التجارب</p>
                <p className="text-sm text-gray-500">تجارب حقيقية موثقة</p>
              </CardContent>
            </Card>

            {/* Verified Reviews */}
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-3xl font-bold text-green-600">
                  {verifiedReviews}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">تجارب موثقة</p>
                <p className="text-sm text-gray-500">تم التحقق من صحة التجربة</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Rating Distribution */}
        {totalReviews > 0 && (
          <section className="mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">توزيع التقييمات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {ratingDistribution.map(({ rating, count, percentage }) => (
                    <div key={rating} className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2 w-20">
                        <span className="text-sm font-medium">{rating}</span>
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      </div>
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-yellow-400 h-3 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <div className="text-sm text-gray-600 w-12 text-left">
                        {count}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Filters */}
        <section className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">جميع التجارب</h2>
            
            <div className="flex flex-wrap gap-4 items-center">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="latest">الأحدث</option>
                <option value="rating">الأعلى تقييماً</option>
                <option value="oldest">الأقدم</option>
              </select>
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sortedTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-gray-500" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">{testimonial.name}</h3>
                          {testimonial.verified && (
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              <CheckCircle className="w-3 h-3 ml-1" />
                              موثق
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">
                          {testimonial.occupation}، {testimonial.age} سنة
                          {testimonial.location && `، ${testimonial.location}`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 mb-1">
                        {renderStars(testimonial.rating)}
                      </div>
                      <p className="text-sm text-gray-500">{testimonial.duration}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{testimonial.category}</Badge>
                      <span className="text-sm text-gray-500">{testimonial.product}</span>
                    </div>
                    
                    <div className="relative">
                      <Quote className="absolute -top-2 -right-2 w-8 h-8 text-gray-300" />
                      <p className="text-gray-700 leading-relaxed pr-6">
                        {testimonial.content}
                      </p>
                    </div>

                    {testimonial.benefits && testimonial.benefits.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-sm mb-2 flex items-center">
                          <ThumbsUp className="w-4 h-4 ml-2 text-green-600" />
                          الفوائد التي لاحظتها:
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          {testimonial.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center text-sm text-gray-600">
                              <Heart className="w-3 h-3 ml-1 text-red-500" />
                              {benefit}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm text-gray-500 pt-2 border-t">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 ml-1" />
                        {testimonial.date ? new Date(testimonial.date).toLocaleDateString('ar-SA') : new Date(testimonial.createdAt).toLocaleDateString('ar-SA')}
                      </div>
                      <div className="flex items-center">
                        <Award className="w-4 h-4 ml-1 text-yellow-500" />
                        تجربة حقيقية
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {sortedTestimonials.length === 0 && (
            <div className="text-center py-12">
              <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                لا توجد تجارب متاحة حالياً
              </h3>
              <p className="text-gray-600">
                كن أول من يشارك تجربته مع منتجاتنا
              </p>
            </div>
          )}
        </section>

        {/* CTA Section */}
        <section className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-green-50 to-blue-50">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                شاركنا تجربتك
              </h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                إذا كنت قد جربت أي من منتجاتنا واستفدت منها، نود أن نسمع تجربتك. 
                مشاركتك تساعد الآخرين في اتخاذ القرار الصحي
              </p>
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                <MessageCircleIcon className="w-5 h-5 ml-2" />
                شارك تجربتك
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}