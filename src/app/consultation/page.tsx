"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Brain, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Heart, 
  Shield, 
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Stethoscope,
  Activity
} from "lucide-react"

interface ConsultationForm {
  name: string
  email: string
  phone: string
  age: string
  gender: string
  healthDescription: string
}

interface AIRecommendation {
  summary: string
  recommendations: string[]
  suggestedProducts: string[]
  lifestyleTips: string[]
  followUp: string
}

export default function ConsultationPage() {
  const [formData, setFormData] = useState<ConsultationForm>({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    healthDescription: ""
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (field: keyof ConsultationForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setError(null)
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError("الرجاء إدخال الاسم")
      return false
    }
    if (!formData.email.trim()) {
      setError("الرجاء إدخال البريد الإلكتروني")
      return false
    }
    if (!formData.healthDescription.trim()) {
      setError("الرجاء وصف حالتك الصحية")
      return false
    }
    if (formData.healthDescription.length < 50) {
      setError("الرجاء تقديم وصف أكثر تفصيلاً لحالتك الصحية (50 حرف على الأقل)")
      return false
    }
    return true
  }

  const generateAIRecommendation = async (healthDescription: string): Promise<AIRecommendation> => {
    // In a real implementation, this would use the Z-AI SDK
    // For now, we'll simulate AI processing with context-aware responses
    
    const lowerDescription = healthDescription.toLowerCase()
    
    // Detect common health issues and provide tailored recommendations
    if (lowerDescription.includes("إرهاق") || lowerDescription.includes("تعب") || lowerDescription.includes("طاقة")) {
      return {
        summary: "بناءً على الوصف المقدم، يبدو أنك تعاني من أعراض تتعلق بالإرهاق العام وضعف الطاقة. يوصى باتباع نظام غذائي متوازن وممارسة الرياضة بانتظام.",
        recommendations: [
          "زيادة تناول الفواكه والخضروات الطازجة",
          "الحصول على قسط كافٍ من النوم (7-8 ساعات يومياً)",
          "شرب كميات كافية من الماء يومياً",
          "تقليل تناول المشروبات المحلاة والمعالجة"
        ],
        suggestedProducts: [
          "مشروب القهوة الصحية - لزيادة الطاقة naturally",
          "فيتامين سي متعدد - لتعزيز المناعة",
          "مكمل غذائي جينكو - لتحسين الدورة الدموية"
        ],
        lifestyleTips: [
          "ممارسة الرياضة المعتدلة لمدة 30 دقيقة يومياً",
          "تقنيات الاسترخاء مثل التأمل والتنفس العميق",
          "تجنب الإجهاد المزمن وإدارة التوتر",
          "الحفاظ على مواعيد نوم منتظمة"
        ],
        followUp: "يوصى بمتابعة الحالة مع أخصائي رعاية صحية مؤهل. يمكن إعادة الاستشارة بعد 4 أسابيع لتقييم التحسن."
      }
    }
    
    if (lowerDescription.includes("مناعة") || lowerDescription.includes("برد") || lowerDescription.includes("إنفلونزا")) {
      return {
        summary: "تشير الأعراض المذكورة إلى ضعف في جهاز المناعة أو زيادة susceptibility للعدوى. يوصى بتقوية المناعة من خلال التغذية السليمة ونمط الحياة الصحي.",
        recommendations: [
          "زيادة تناول فيتامين سي والزنك",
          "الحصول على قسط كافٍ من الراحة والنوم",
          "تقليل التوتر والإجهاد",
          "تجنب الأماكن المزدحمة خلال مواسم الأمراض"
        ],
        suggestedProducts: [
          "فيتامين سي متعدد - لتعزيز المناعة",
          "عصير الرواند - لتنقية الجسم وتعزيز الطاقة",
          "مشروب القهوة الصحية - مضادات أكسدة قوية"
        ],
        lifestyleTips: [
          "غسل اليدين بانتظام بالماء والصابون",
          "تجنب لمس الوجه والعينين",
          "الحفاظ على التباعد الاجتماعي عند المرض",
          "استخدام المناديل الورقية عند السعال أو العطاس"
        ],
        followUp: "إذا استمرت الأعراض لأكثر من أسبوع، يرجى استشارة الطبيب. يمكن إعادة الاستشارة بعد 3 أسابيع."
      }
    }
    
    if (lowerDescription.includes("بشرة") || lowerDescription.contains("حب") || lowerDescription.includes("حبوب")) {
      return {
        summary: "تشير المشاكل الجلدية المذكورة إلى احتياج للعناية بالبشرة والتغذية السليمة من الداخل والخارج.",
        recommendations: [
          "الحفاظ على نظافة البشرة اليومية",
          "استخدام منتجات العناية الطبيعية",
          "شرب كميات كافية من الماء",
          "تناول غذاء غني بمضادات الأكسدة"
        ],
        suggestedProducts: [
          "زيت شجرة الشاي - خصائص مضادة للبكتيريا",
          "غسول الوجه العضوي - تنظيف لطيف",
          "فيتامين سي متعدد - للصحة العامة"
        ],
        lifestyleTips: [
          "تجنب لمس الوجه باليدين غير النظيفة",
          "استخدام واقي الشمس يومياً",
          "الحصول على قسط كافٍ من النوم",
          "تقليل التوتر الذي يؤثر على البشرة"
        ],
        followUp: "إذا لم تتحسن الحالة خلال أسبوعين، يرجى استشارة طبيب جلدية. يمكن إعادة الاستشارة بعد شهر."
      }
    }
    
    // Default recommendation for other cases
    return {
      summary: "بناءً على الوصف المقدم، يوصى باتباع نمط حياة صحي والتغذية المتوازنة مع ممارسة الرياضة بانتظام.",
      recommendations: [
        "اتباع نظام غذائي متوازن وغني بالمغذيات",
        "ممارسة الرياضة بانتظام (30 دقيقة يومياً)",
        "الحصول على قسط كافٍ من النوم",
        "شرب كميات كافية من الماء"
      ],
      suggestedProducts: [
        "مشروب القهوة الصحية - للطاقة العامة",
        "فيتامين سي متعدد - دعم المناعة",
        "مكمل غذائي جينكو - للصحة العامة"
      ],
      lifestyleTips: [
        "الإقلاع عن التدخين وتقليل الكحول",
        "إدارة التوتر والضغوط النفسية",
        "الحفاظ على وزن صحي",
        "الفحوصات الطبية الدورية"
      ],
      followUp: "يوصى بزيارة الطبيب للفحص الدوري ومتابعة الصحة العامة."
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)
    setError(null)

    try {
      // First, save the consultation to the database
      const consultationData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        age: formData.age ? parseInt(formData.age) : null,
        gender: formData.gender || null,
        healthDescription: formData.healthDescription
      }

      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(consultationData),
      })

      if (!response.ok) {
        throw new Error('فشل في حفظ الاستشارة')
      }

      const result = await response.json()
      
      if (!result.success) {
        throw new Error(result.error || 'فشل في حفظ الاستشارة')
      }

      // Generate AI recommendation
      const aiRecommendation = await generateAIRecommendation(formData.healthDescription)
      
      // Update the consultation with AI recommendation (in a real app, this would be done by the backend)
      await fetch(`/api/consultations/${result.data.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          aiRecommendation: JSON.stringify(aiRecommendation)
        }),
      })

      setRecommendation(aiRecommendation)
    } catch (err) {
      console.error('Error submitting consultation:', err)
      setError(err instanceof Error ? err.message : "حدث خطأ أثناء معالجة استشارتك. الرجاء المحاولة مرة أخرى لاحقاً.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      age: "",
      gender: "",
      healthDescription: ""
    })
    setRecommendation(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center">
                <Brain className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              الاستشارة الذكية
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              احصل على توصيات صحية مبدئية مدعومة بالذكاء الاصطناعي بناءً على وصف حالتك
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="text-lg">آمن وموثوق</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                نظام محمي بالكامل يضمن سرية معلوماتك الصحية
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle className="text-lg">ذكاء اصطناعي</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                توصيات مبنية على أحدث الأبحاث الطبية والعلمية
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle className="text-lg">مجاني</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                استشارة أولية مجانية بدون أي تكاليف
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Important Medical Notice */}
        <Alert className="mb-8 border-red-200 bg-red-50">
          <AlertCircle className="w-4 h-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>تنبيه طبي هام:</strong> هذه الاستشارة هي لأغراض إرشادية وإعلامية فقط ولا تغني أبداً عن استشارة الطبيب المختص أو الممارس الصحي المؤهل. 
            في حالات الطوارئ الصحية الخطيرة، الرجاء التوجه لأقرب مستشفى أو الاتصال بالطوارئ الطبية فوراً.
            المعلومات المقدمة لا تشكل تشخيصاً طبياً ولا يجب الاعتماد كبديل عن الرعاية الطبية المهنية.
          </AlertDescription>
        </Alert>

        {/* Consultation Form */}
        {!recommendation ? (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl flex items-center">
                <Activity className="w-6 h-6 ml-2 text-purple-600" />
                نموذج الاستشارة الصحية
              </CardTitle>
              <CardDescription>
                يرجى ملء النموذج أدناه بصدق ودقة للحصول على توصيات مناسبة
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="w-4 h-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">الاسم الكامل *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="أدخل اسمك الكامل"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">البريد الإلكتروني *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="example@email.com"
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="phone">رقم الهاتف</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="+966 5X XXX XXXX"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="age">العمر</Label>
                    <Input
                      id="age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleInputChange("age", e.target.value)}
                      placeholder="30"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="gender">الجنس</Label>
                    <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="اختر الجنس" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">ذكر</SelectItem>
                        <SelectItem value="female">أنثى</SelectItem>
                        <SelectItem value="other">أخرى</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Health Description */}
                <div>
                  <Label htmlFor="healthDescription">وصف الحالة الصحية *</Label>
                  <Textarea
                    id="healthDescription"
                    value={formData.healthDescription}
                    onChange={(e) => handleInputChange("healthDescription", e.target.value)}
                    placeholder="يرجى وصف حالتك الصحية بالتفصيل، بما في ذلك الأعراض التي تعاني منها ومدتها، وأي معلومات أخرى ذات صلة..."
                    className="mt-1 min-h-32"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    كلما كان الوصف أكثر تفصيلاً، كانت التوصيات أكثر دقة ودقة علمية
                  </p>
                </div>

                {/* Medical Disclaimer */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                    <Shield className="w-4 h-4 ml-2" />
                    إقرار طبي
                  </h4>
                  <p className="text-blue-800 text-sm">
                    أفهم وأقر أن المعلومات التي أقدمها هي لأغراض إرشادية فقط، وأن هذه الاستشارة لا تغني عن استشارة الطبيب المختص. 
                    أتحمل المسؤولية الكاملة عن استخدام هذه التوصيات وأوافق على استشارة مقدم رعاية صحية مؤهل قبل تطبيق أي نصيحة.
                  </p>
                </div>

                {/* Submit Button */}
                <div className="flex justify-center">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="bg-purple-600 hover:bg-purple-700 px-8"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                        جاري المعالجة...
                      </>
                    ) : (
                      <>
                        <Brain className="w-5 h-5 ml-2" />
                        احصل على التوصيات
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        ) : (
          /* AI Recommendation Results */
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center">
                      <CheckCircle className="w-6 h-6 ml-2 text-green-600" />
                      نتائج الاستشارة الذكية
                    </CardTitle>
                    <CardDescription>
                      بناءً على المعلومات التي قدمتها، إليك التوصيات الصحية المقترحة
                    </CardDescription>
                  </div>
                  <Button variant="outline" onClick={resetForm}>
                    استشارة جديدة
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Summary */}
                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center">
                    <Lightbulb className="w-5 h-5 ml-2 text-yellow-500" />
                    ملخص التقييم الصحي
                  </h3>
                  <p className="text-gray-700 leading-relaxed bg-yellow-50 p-4 rounded-lg">
                    {recommendation.summary}
                  </p>
                </div>

                {/* Medical Disclaimer */}
                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <h4 className="font-semibold text-red-900 mb-2 flex items-center">
                    <AlertCircle className="w-4 h-4 ml-2" />
                    تنبيه طبي مهم
                  </h4>
                  <p className="text-red-800 text-sm">
                    هذه التوصيات هي لأغراض إرشادية فقط ومبنية على المعلومات المقدمة. 
                    يجب استشارة الطبيب المختص قبل تطبيق أي توصية صحية أو تغيير في نظام العلاج.
                    هذه الاستشارة لا تشكل تشخيصاً طبياً ولا تغني عن الرعاية الطبية المهنية.
                  </p>
                </div>

                {/* Recommendations */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">التوصيات الرئيسية</h3>
                  <ul className="space-y-2">
                    {recommendation.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 ml-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Suggested Products */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">المنتجات المقترحة</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {recommendation.suggestedProducts.map((product, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <span className="text-gray-700 font-medium">{product}</span>
                        <Badge variant="outline" className="text-green-700 border-green-300">
                          مقترح
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lifestyle Tips */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">نصائح نمط الحياة</h3>
                  <ul className="space-y-2">
                    {recommendation.lifestyleTips.map((tip, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 ml-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Follow Up */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">متابعة الحالة</h4>
                  <p className="text-blue-800">{recommendation.followUp}</p>
                </div>

                {/* Success Message */}
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-green-800 mb-2">
                    تم حفظ استشارتك بنجاح
                  </h3>
                  <p className="text-green-700">
                    شكراً لثقتك في منصتنا. تم حفظ استشارتك في نظامنا وسيتم الرد عليها في أقرب وقت ممكن.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}