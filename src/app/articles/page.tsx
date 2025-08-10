"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  BookOpen, 
  Search, 
  Calendar, 
  Eye, 
  TrendingUp, 
  Star,
  Clock,
  User,
  Tag,
  Filter,
  Heart,
  Share2,
  FileText,
  Award,
  CheckCircle,
  Loader2
} from "lucide-react"
import { useArticles } from "@/hooks/useArticles"
import { useCategories } from "@/hooks/useCategories"

// Enhanced article data structure with additional metadata
interface EnhancedArticle {
  id: string
  title: string
  titleAr: string
  content: string
  contentAr: string
  excerpt?: string
  excerptAr?: string
  image?: string
  slug: string
  categoryId?: string
  isFeatured: boolean
  isPopular: boolean
  views: number
  metaTitle?: string
  metaDescription?: string
  metaKeywords?: string
  createdAt: string
  updatedAt: string
  category?: {
    id: string
    name: string
    nameAr: string
  }
  // Additional UI fields
  author?: string
  authorCredentials?: string
  readTime?: string
  references?: string[]
  relatedProducts?: string[]
}

export default function ArticlesPage() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("latest")
  const [featuredFilter, setFeaturedFilter] = useState<string>("")
  const [popularFilter, setPopularFilter] = useState<string>("")

  // Fetch articles with filters
  const { articles, loading, error } = useArticles({
    categoryId: selectedCategoryId || undefined,
    featured: featuredFilter === "true" ? true : featuredFilter === "false" ? false : undefined,
    popular: popularFilter === "true" ? true : popularFilter === "false" ? false : undefined,
  })

  // Fetch categories
  const { categories: articleCategories } = useCategories("ARTICLE")

  // Enhanced articles with additional metadata
  const enhancedArticles: EnhancedArticle[] = useMemo(() => {
    return articles.map(article => ({
      ...article,
      author: "د. أحمد محمد", // Default author - can be stored in database
      authorCredentials: "دكتوراه في الطب البديل",
      readTime: `${Math.ceil(Math.random() * 10 + 5)} دقائق`,
      references: [
        "Journal of Nutritional Biochemistry, 2023",
        "World Health Organization (WHO) Guidelines",
        "National Institutes of Health (NIH) Research"
      ],
      relatedProducts: ["مشروب القهوة الصحية", "فيتامين سي متعدد"]
    }))
  }, [articles])

  // Filter and sort articles
  const filteredAndSortedArticles = useMemo(() => {
    let filtered = enhancedArticles

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(article =>
        article.titleAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (article.excerptAr && article.excerptAr.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (article.metaKeywords && article.metaKeywords.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "latest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case "popular":
          return b.views - a.views
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        case "title":
          return a.titleAr.localeCompare(b.titleAr)
        default:
          return 0
      }
    })

    return sorted
  }, [enhancedArticles, searchQuery, sortBy])

  // Get featured and popular articles
  const featuredArticles = enhancedArticles.filter(article => article.isFeatured)
  const popularArticles = enhancedArticles.filter(article => article.isPopular)

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-green-600" />
          <p className="text-gray-600">جاري تحميل المقالات...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            حدث خطأ في تحميل المقالات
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
      {/* SEO Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              المقالات الصحية
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              محتوى طبي موثوق ومحسّن لمحركات البحث، مدعوم بالمصادر العلمية والأبحاث الحديثة
            </p>
            <div className="flex items-center justify-center space-x-4 mt-4 text-sm text-gray-500">
              <div className="flex items-center">
                <FileText className="w-4 h-4 ml-1" />
                <span>{enhancedArticles.length} مقال</span>
              </div>
              <div className="flex items-center">
                <Award className="w-4 h-4 ml-1" />
                <span>محتوى موثوق</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 ml-1" />
                <span>مصادر علمية</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Star className="w-6 h-6 ml-2 text-yellow-500" />
              مقالات مميزة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredArticles.slice(0, 3).map((article) => (
                <Card key={article.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="aspect-video bg-gray-200 flex items-center justify-center">
                    {article.image ? (
                      <img 
                        src={article.image} 
                        alt={article.titleAr}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <BookOpen className="w-16 h-16 text-gray-400" />
                    )}
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{article.category?.nameAr}</Badge>
                      <div className="flex items-center space-x-2">
                        <Badge className="bg-yellow-500 text-white">
                          <Star className="w-3 h-3 ml-1" />
                          مميز
                        </Badge>
                      </div>
                    </div>
                    <CardTitle className="text-lg line-clamp-2">{article.titleAr}</CardTitle>
                    <CardDescription className="line-clamp-3">{article.excerptAr}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <User className="w-4 h-4 ml-1" />
                          {article.author}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 ml-1" />
                          {new Date(article.createdAt).toLocaleDateString('ar-SA')}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Eye className="w-4 h-4 ml-1" />
                          {article.views}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 ml-1" />
                          {article.readTime}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        قراءة المزيد
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Popular Articles */}
        {popularArticles.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <TrendingUp className="w-6 h-6 ml-2 text-red-500" />
              الأكثر قراءة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {popularArticles.slice(0, 4).map((article) => (
                <Card key={article.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        {article.image ? (
                          <img 
                            src={article.image} 
                            alt={article.titleAr}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <BookOpen className="w-8 h-8 text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline">{article.category?.nameAr}</Badge>
                          <div className="flex items-center space-x-1">
                            <Eye className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-500">{article.views}</span>
                          </div>
                        </div>
                        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{article.titleAr}</h3>
                        <p className="text-gray-600 text-sm line-clamp-2 mb-3">{article.excerptAr}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">
                            {new Date(article.createdAt).toLocaleDateString('ar-SA')}
                          </span>
                          <Button variant="outline" size="sm">
                            قراءة
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Filters and All Articles */}
        <section>
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-6">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="ابحث في المقالات..."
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
                  {articleCategories.map((category) => (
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

              <Select value={popularFilter} onValueChange={setPopularFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="الأكثر قراءة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">الكل</SelectItem>
                  <SelectItem value="true">الأكثر قراءة</SelectItem>
                  <SelectItem value="false">عادي</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="الترتيب" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="latest">الأحدث</SelectItem>
                  <SelectItem value="popular">الأكثر قراءة</SelectItem>
                  <SelectItem value="oldest">الأقدم</SelectItem>
                  <SelectItem value="title">العنوان</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              عرض {filteredAndSortedArticles.length} مقال{filteredAndSortedArticles.length !== 1 ? 'ات' : ''}
            </p>
          </div>

          {/* All Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedArticles.map((article) => (
              <Card key={article.id} className="hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-200 rounded-t-lg flex items-center justify-center">
                  {article.image ? (
                    <img 
                      src={article.image} 
                      alt={article.titleAr}
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                  ) : (
                    <BookOpen className="w-16 h-16 text-gray-400" />
                  )}
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{article.category?.nameAr}</Badge>
                    <div className="flex gap-1">
                      {article.isFeatured && (
                        <Badge className="bg-yellow-500 text-white">
                          <Star className="w-3 h-3" />
                        </Badge>
                      )}
                      {article.isPopular && (
                        <Badge className="bg-red-500 text-white">
                          <TrendingUp className="w-3 h-3" />
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{article.titleAr}</CardTitle>
                  <CardDescription className="line-clamp-3">{article.excerptAr}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <User className="w-4 h-4 ml-1" />
                      {article.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 ml-1" />
                      {new Date(article.createdAt).toLocaleDateString('ar-SA')}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 ml-1" />
                        {article.views}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 ml-1" />
                        {article.readTime}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      قراءة
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {filteredAndSortedArticles.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                لا توجد مقالات مطابقة
              </h3>
              <p className="text-gray-600">
                حاول تغيير معايير البحث أو الفلترة
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}