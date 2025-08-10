"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart3, 
  Users, 
  FileText, 
  Package, 
  TrendingUp, 
  Eye,
  Star,
  MessageSquare,
  Settings,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Search
} from "lucide-react"

// Mock data for dashboard
const stats = {
  totalArticles: 156,
  totalProducts: 24,
  totalViews: 45230,
  totalTestimonials: 89
}

const recentArticles = [
  { id: 1, title: "فوائد مضادات الأكسدة للجسم", views: 1250, date: "2024-01-15", status: "published" },
  { id: 2, title: "تعزيز المناعة الطبيعية", views: 980, date: "2024-01-10", status: "published" },
  { id: 3, title: "العناية الطبيعية بالبشرة", views: 750, date: "2024-01-05", status: "draft" }
]

const recentProducts = [
  { id: 1, name: "مشروب القهوة الصحية", price: 120, sales: 45, date: "2024-01-15", status: "active" },
  { id: 2, name: "فيتامين سي متعدد", price: 75, sales: 32, date: "2024-01-10", status: "active" },
  { id: 3, name: "زيت شجرة الشاي", price: 65, sales: 28, date: "2024-01-05", status: "inactive" }
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">لوحة التحكم</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">المدير</span>
              <Button variant="outline" size="sm">
                <LogOut className="w-4 h-4 ml-2" />
                خروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">الرئيسية</TabsTrigger>
            <TabsTrigger value="articles">المقالات</TabsTrigger>
            <TabsTrigger value="products">المنتجات</TabsTrigger>
            <TabsTrigger value="testimonials">التجارب</TabsTrigger>
            <TabsTrigger value="analytics">الإحصائيات</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">إجمالي المقالات</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalArticles}</div>
                  <p className="text-xs text-muted-foreground">مقال منشورة</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">المنتجات</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalProducts}</div>
                  <p className="text-xs text-muted-foreground">منتج متاح</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">المشاهدات</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">مشاهدة إجمالية</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">التجارب</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalTestimonials}</div>
                  <p className="text-xs text-muted-foreground">تقييم موثق</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Articles */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>المقالات الأخيرة</CardTitle>
                    <Button size="sm">
                      <Plus className="w-4 h-4 ml-2" />
                      إضافة
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentArticles.map((article) => (
                      <div key={article.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{article.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>{article.views} مشاهدة</span>
                            <span>{article.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={article.status === "published" ? "default" : "secondary"}>
                            {article.status === "published" ? "منشور" : "مسودة"}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Products */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>المنتجات الأخيرة</CardTitle>
                    <Button size="sm">
                      <Plus className="w-4 h-4 ml-2" />
                      إضافة
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentProducts.map((product) => (
                      <div key={product.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{product.name}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>{product.price} ريال</span>
                            <span>{product.sales} مبيع</span>
                            <span>{product.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={product.status === "active" ? "default" : "secondary"}>
                            {product.status === "active" ? "نشط" : "غير نشط"}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="articles" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>إدارة المقالات</CardTitle>
                    <CardDescription>إضافة وتعديل وحذف المقالات الصحية</CardDescription>
                  </div>
                  <Button>
                    <Plus className="w-4 h-4 ml-2" />
                    مقال جديد
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input placeholder="ابحث في المقالات..." className="pr-10" />
                  </div>
                  <select className="px-3 py-2 border border-gray-300 rounded-md">
                    <option>جميع التصنيفات</option>
                    <option>تغذية</option>
                    <option>صحة</option>
                    <option>عناية شخصية</option>
                  </select>
                </div>
                
                <div className="space-y-4">
                  {recentArticles.map((article) => (
                    <div key={article.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <FileText className="w-6 h-6 text-gray-500" />
                        </div>
                        <div>
                          <h3 className="font-medium">{article.title}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>{article.views} مشاهدة</span>
                            <span>{article.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={article.status === "published" ? "default" : "secondary"}>
                          {article.status === "published" ? "منشور" : "مسودة"}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>إدارة المنتجات</CardTitle>
                    <CardDescription>إضافة وتعديل وحذف المنتجات الطبيعية</CardDescription>
                  </div>
                  <Button>
                    <Plus className="w-4 h-4 ml-2" />
                    منتج جديد
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input placeholder="ابحث في المنتجات..." className="pr-10" />
                  </div>
                  <select className="px-3 py-2 border border-gray-300 rounded-md">
                    <option>جميع الفئات</option>
                    <option>مشروبات</option>
                    <option>مكملات</option>
                    <option>عناية شخصية</option>
                  </select>
                </div>
                
                <div className="space-y-4">
                  {recentProducts.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Package className="w-6 h-6 text-gray-500" />
                        </div>
                        <div>
                          <h3 className="font-medium">{product.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>{product.price} ريال</span>
                            <span>{product.sales} مبيع</span>
                            <span>{product.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={product.status === "active" ? "default" : "secondary"}>
                          {product.status === "active" ? "نشط" : "غير نشط"}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="testimonials" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>إدارة التجارب</CardTitle>
                    <CardDescription>مراجعة ونشر تجارب العملاء</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    إدارة تجارب العملاء
                  </h3>
                  <p className="text-gray-600">
                    سيتم عرض تجارب العملاء هنا مع إمكانية المراجعة والنشر
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>إحصائيات المشاهدات</CardTitle>
                  <CardDescription>نمو المشاهدات خلال الأشهر الستة الماضية</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-16 h-16 text-gray-400" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>المنتجات الأكثر مبيعاً</CardTitle>
                  <CardDescription>ترتيب المنتجات حسب عدد المبيعات</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentProducts.map((product, index) => (
                      <div key={product.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <span className="font-medium">{product.name}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-600">{product.sales} مبيع</span>
                          <TrendingUp className="w-4 h-4 text-green-600" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>المقالات الأكثر قراءة</CardTitle>
                <CardDescription>ترتيب المقالات حسب عدد المشاهدات</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentArticles.map((article, index) => (
                    <div key={article.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <span className="font-medium">{article.title}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">{article.views} مشاهدة</span>
                        <Eye className="w-4 h-4 text-blue-600" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}