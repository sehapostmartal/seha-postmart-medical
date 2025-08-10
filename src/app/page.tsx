import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Heart, 
  Package, 
  BookOpen, 
  Brain, 
  Star, 
  TrendingUp, 
  Phone,
  MessageCircle,
  ArrowLeft,
  Shield,
  Leaf,
  Award,
  Users,
  Lightbulb
} from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                <Heart className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              العيادة الرقمية الذكية
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              رحلتك نحو الصحة وال wellness من خلال المعرفة العلمية والمنتجات الطبيعية الموثوقة
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3">
                <BookOpen className="w-5 h-5 ml-2" />
                اكتشف المقالات
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                <Brain className="w-5 h-5 ml-2" />
                استشارة ذكية
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            رسالتنا
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            نؤمن بأن الصحة هي أثمن ما يملكه الإنسان. من خلال منصتنا، نقدم لك محتوى طبياً موثوقاً ومنتجات طبيعية عالية الجودة، 
            مدعومة بأحدث الأبحاث العلمية والخبرة في مجال الطب التكميلي. هدفنا هو تمكينك من اتخاذ قرارات صحية مستنيرة 
            لتحسين جودة حياتك بشكل طبيعي وآمن.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ما نقدمه لك
            </h2>
            <p className="text-lg text-gray-600">
              حلول متكاملة لصحة أفضل
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Medical Articles */}
            <Card className="hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">مكتبة طبية متخصصة</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  مقالات طبية محسّنة لمحركات البحث، تغطي مختلف جوانب الصحة وال wellness، 
                  مدعومة بالمصادر العلمية والأبحاث الحديثة.
                </CardDescription>
                <Button asChild className="mt-4">
                  <Link href="/articles">
                    استكشف المقالات
                    <ArrowLeft className="w-4 h-4 mr-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Natural Products */}
            <Card className="hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-xl">منتجات طبيعية موثوقة</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  منتجات DXN الطبيعية عالية الجودة، مختارة بعناية لتلبية احتياجاتك الصحية، 
                  مع توصيات مبنية على الأدلة العلمية.
                </CardDescription>
                <Button asChild className="mt-4">
                  <Link href="/products">
                    تصفح المنتجات
                    <ArrowLeft className="w-4 h-4 mr-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Smart Consultation */}
            <Card className="hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">استشارة ذكية</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  احصل على توصيات صحية مبدئية مدعومة بالذكاء الاصطناعي، 
                  مع تركيز على الطب التكميلي والمكملات الغذائية الطبيعية.
                </CardDescription>
                <Button asChild className="mt-4">
                  <Link href="/consultation">
                    ابدأ الاستشارة
                    <ArrowLeft className="w-4 h-4 mr-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Articles Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">أحدث المقالات</h2>
            <Button variant="outline" asChild>
              <Link href="/articles">
                عرض جميع المقالات
                <ArrowLeft className="w-4 h-4 mr-2" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200 rounded-t-lg flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-gray-400" />
              </div>
              <CardHeader>
                <Badge className="w-fit mb-2">تغذية</Badge>
                <CardTitle className="text-lg line-clamp-2">فوائد مضادات الأكسدة للجسم</CardTitle>
                <CardDescription className="line-clamp-2">
                  تعرف على كيفية حماية جسمك من الأمراض المزمنة من خلال مضادات الأكسدة الطبيعية
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>د. أحمد محمد</span>
                  <span>5 دقائق قراءة</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200 rounded-t-lg flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-gray-400" />
              </div>
              <CardHeader>
                <Badge className="w-fit mb-2">صحة</Badge>
                <CardTitle className="text-lg line-clamp-2">تعزيز المناعة الطبيعية</CardTitle>
                <CardDescription className="line-clamp-2">
                  طرق طبيعية لتقوية جهاز المناعة والوقاية من الأمراض
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>د. فاطمة علي</span>
                  <span>8 دقائق قراءة</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200 rounded-t-lg flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-gray-400" />
              </div>
              <CardHeader>
                <Badge className="w-fit mb-2">عناية شخصية</Badge>
                <CardTitle className="text-lg line-clamp-2">العناية الطبيعية بالبشرة</CardTitle>
                <CardDescription className="line-clamp-2">
                  دليلك الشامل للعناية بالبشرة باستخدام المكونات الطبيعية
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>أ. سارة أحمد</span>
                  <span>6 دقائق قراءة</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">منتجات مميزة</h2>
            <Button variant="outline" asChild>
              <Link href="/products">
                عرض جميع المنتجات
                <ArrowLeft className="w-4 h-4 mr-2" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gray-200 rounded-t-lg flex items-center justify-center">
                <Package className="w-16 h-16 text-gray-400" />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">مشروبات</Badge>
                  <Badge className="bg-yellow-500 text-white">
                    <Star className="w-3 h-3 ml-1" />
                    مميز
                  </Badge>
                </div>
                <CardTitle className="text-lg">مشروب القهوة الصحية</CardTitle>
                <CardDescription>
                  غني بمضادات الأكسدة ويدعم الطاقة الطبيعية
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-green-600">120 ريال</span>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  <MessageCircle className="w-4 h-4 ml-2" />
                  اطلب الآن
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gray-200 rounded-t-lg flex items-center justify-center">
                <Package className="w-16 h-16 text-gray-400" />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">مكملات</Badge>
                  <Badge className="bg-red-500 text-white">
                    <TrendingUp className="w-3 h-3 ml-1" />
                    الأكثر مبيعاً
                  </Badge>
                </div>
                <CardTitle className="text-lg">فيتامين سي متعدد</CardTitle>
                <CardDescription>
                  يعزز المناعة ومقاومة الأمراض
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-green-600">75 ريال</span>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  <MessageCircle className="w-4 h-4 ml-2" />
                  اطلب الآن
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gray-200 rounded-t-lg flex items-center justify-center">
                <Package className="w-16 h-16 text-gray-400" />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">عناية شخصية</Badge>
                  <Badge className="bg-yellow-500 text-white">
                    <Star className="w-3 h-3 ml-1" />
                    مميز
                  </Badge>
                </div>
                <CardTitle className="text-lg">زيت شجرة الشاي</CardTitle>
                <CardDescription>
                  للعناية بالبشرة والشعر
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-green-600">65 ريال</span>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  <MessageCircle className="w-4 h-4 ml-2" />
                  اطلب الآن
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ابدأ رحلتك نحو صحة أفضل اليوم
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            استكشف معرفتنا الطبية واختر المنتجات الطبيعية المناسبة لك
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              <MessageCircle className="w-5 h-5 ml-2" />
              تواصل معنا
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3 text-white border-white hover:bg-white hover:text-green-600">
              <BookOpen className="w-5 h-5 ml-2" />
              اقرأ المزيد
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}