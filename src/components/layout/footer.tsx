import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Image 
                src="/seha-logo.png" 
                alt="صحة بوست مارت" 
                width={32} 
                height={32} 
                className="rounded-lg"
              />
              <span className="text-xl font-bold">صحة بوست مارت</span>
            </div>
            <p className="text-green-200 mb-4 text-sm leading-relaxed">
              العيادة الرقمية الذكية - منصتك للمحتوى الطبي الموثوق والمنتجات الطبيعية.
              نقدم حلولاً صحية مبتكرة تجمع بين المعرفة العلمية وجودة المنتجات.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-green-200 hover:text-white transition-colors text-sm">
                  المنتجات
                </Link>
              </li>
              <li>
                <Link href="/articles" className="text-green-200 hover:text-white transition-colors text-sm">
                  المقالات الصحية
                </Link>
              </li>
              <li>
                <Link href="/consultation" className="text-green-200 hover:text-white transition-colors text-sm">
                  الاستشارة الذكية
                </Link>
              </li>
              <li>
                <Link href="/membership" className="text-green-200 hover:text-white transition-colors text-sm">
                  برنامج العضوية
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">تواصل معنا</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-green-200 text-sm">
                <Phone className="w-4 h-4" />
                <span>للاستفسارات والطلبات</span>
              </div>
              <div className="flex items-center space-x-2 text-green-200 text-sm">
                <Mail className="w-4 h-4" />
                <span>info@sehapostmart.com</span>
              </div>
              <div className="flex items-center space-x-2 text-green-200 text-sm">
                <MapPin className="w-4 h-4" />
                <span>خدمة في جميع أنحاء العالم العربي</span>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-green-200 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-green-200 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-green-200 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-green-200 hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-green-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-green-200 text-sm">
            © 2024 صحة بوست مارت. جميع الحقوق محفوظة.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <Link href="#" className="text-green-200 hover:text-white text-sm transition-colors">
              سياسة الخصوصية
            </Link>
            <Link href="#" className="text-green-200 hover:text-white text-sm transition-colors">
              الشروط والأحكام
            </Link>
            <Link href="#" className="text-green-200 hover:text-white text-sm transition-colors">
              من نحن
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}