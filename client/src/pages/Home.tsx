import { Button } from "@/components/ui/button";
import { Star, MapPin, Phone, Clock, ChefHat } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Warm Bakery Classic
 * - Warm, natural colors (cream, deep brown, golden)
 * - Asymmetric layout with focus on pastry imagery
 * - Elegant typography (Playfair Display for headers, Lora for body)
 * - Smooth animations and transitions
 */

export default function Home() {
  const [expandedReview, setExpandedReview] = useState<number | null>(null);

  const reviews = [
    {
      id: 1,
      author: "Ирина Дедова",
      date: "8 марта 2026",
      rating: 5,
      title: "Очень вкусно!",
      text: "Попробовали морковный торт и меренговый рулет, очень вкусно! И вся остальная выпечка всегда вкусная (особенно \"уважаем\" ватрушки). В нашем микрорайоне самая вкусная выпечка в этой кондитерской. Спасибо!",
      reviewCount: 4,
    },
    {
      id: 2,
      author: "Juli K",
      date: "6 марта 2026",
      rating: 5,
      title: "Люди-оркестры",
      text: "Всегда стараюсь не дышать, когда иду на почту, чтобы не завернуть сюда и не напороться булок. Девушка бариста-продавец-кассир, в общем, человек-оркестр.. умница. Только из-за таких таких людей места становятся любимыми и оставляют желание вернуться.",
      reviewCount: 285,
    },
    {
      id: 3,
      author: "Яна Солошко",
      date: "28 февраля 2026",
      rating: 5,
      title: "Божественно вкусно",
      text: "Очень вкусно, с душой 🤗, определиться было очень сложно со сладостями поэтому взяли всего по чуть-чуть, это божественно вкусно. Ромовая баба очень напитанная, потрясающий наполеон нежный много крема, волшебные эклеры, корзиночка с черникой нежнейшая 🥰",
      reviewCount: 14,
    },
  ];

  const products = [
    {
      id: 1,
      name: "Круассаны",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663437594047/VFucoEJtV8G6eNbogdK8WG/hero-bakery-RVefzVfJeDxHEpDtVdJ33Y.webp",
      description: "Хрустящие французские круассаны со сливочным тестом",
    },
    {
      id: 2,
      name: "Торты",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663437594047/VFucoEJtV8G6eNbogdK8WG/cakes-showcase-8PytPeBEUPuRZAowuTnpim.webp",
      description: "Премиальные торты с натуральными ингредиентами",
    },
    {
      id: 3,
      name: "Хлеб",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663437594047/VFucoEJtV8G6eNbogdK8WG/bread-section-5S3654NUoKET3YfyVTaqPF.webp",
      description: "Ремесленный хлеб с традиционными рецептами",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <ChefHat className="w-8 h-8 text-primary" />
            <h1 className="font-playfair text-2xl font-bold text-primary">Сдобушка</h1>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-primary transition-colors">О нас</a>
            <a href="#products" className="hover:text-primary transition-colors">Меню</a>
            <a href="#reviews" className="hover:text-primary transition-colors">Отзывы</a>
            <a href="#contacts" className="hover:text-primary transition-colors">Контакты</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 py-20 items-center">
          {/* Left: Image */}
          <div className="order-2 lg:order-1">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663437594047/VFucoEJtV8G6eNbogdK8WG/featured-pastries-axBCQ8c7a6Eafad98FGwws.webp"
              alt="Премиальные пирожные"
              className="w-full h-auto rounded-lg shadow-2xl object-cover"
            />
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm font-semibold">4.8 (103 оценки)</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-4">
                <span className="text-primary">Сдобушка</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-6">
                Самая вкусная выпечка в ЖК Восток. Свежие круассаны, нежные торты и ремесленный хлеб, приготовленные с любовью каждый день.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <span>ЖК Восток, ул. Виктора Денисова, 16 к1, 1 этаж, Калининград</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Ежедневно с 08:00 до 20:00</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+79097980880" className="hover:text-primary transition-colors">+7‒909‒798‒08‒80</a>
                  <a href="tel:+79097927520" className="hover:text-primary transition-colors">+7‒909‒792‒75‒20</a>
                  <a href="tel:+79632978868" className="hover:text-primary transition-colors">+7‒963‒297‒88‒68</a>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Позвонить
              </Button>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                Написать
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Divider Wave */}
      <svg className="w-full h-auto" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ fill: '#F5E6D3' }}>
        <path d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z" />
      </svg>

      {/* Products Section */}
      <section id="products" className="bg-secondary/20 py-20">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-4">Наше меню</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Каждый день мы готовим свежую выпечку из лучших ингредиентов. Попробуйте наши фирменные рецепты.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="overflow-hidden h-64">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-primary">{product.name}</h3>
                  <p className="text-muted-foreground">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider Wave */}
      <svg className="w-full h-auto" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ fill: '#F5E6D3', transform: 'scaleY(-1)' }}>
        <path d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z" />
      </svg>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-4">Отзывы наших клиентов</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Более 88 отзывов от довольных клиентов. Читайте, что говорят люди о нашей выпечке.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{review.author}</h3>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                <h4 className="font-semibold mb-2 text-primary">{review.title}</h4>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {expandedReview === review.id
                    ? review.text
                    : review.text.substring(0, 120) + "..."}
                </p>

                {review.text.length > 120 && (
                  <button
                    onClick={() =>
                      setExpandedReview(expandedReview === review.id ? null : review.id)
                    }
                    className="text-primary hover:underline text-sm mt-3 font-medium"
                  >
                    {expandedReview === review.id ? "Скрыть" : "Читать целиком"}
                  </button>
                )}

                <p className="text-xs text-muted-foreground mt-4">
                  {review.reviewCount} отзывов
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-secondary/20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663437594047/VFucoEJtV8G6eNbogdK8WG/bakery-interior-QpQXdJMhRZb98aHrVLqdi7.webp"
                alt="Интерьер пекарни"
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">О пекарне Сдобушка</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Пекарня «Сдобушка» — это место, где каждый день рождается свежая выпечка с душой. Мы используем только натуральные ингредиенты и традиционные рецепты, чтобы каждое изделие было идеальным.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Наша команда профессионалов работает с ранних утренних часов, чтобы вы могли насладиться теплой, только что испеченной выпечкой. Мы гордимся качеством и вкусом каждого продукта.
              </p>
              <div className="pt-4">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Посетить нас
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contacts Section */}
      <section id="contacts" className="py-20 bg-primary text-primary-foreground">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Как нас найти</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <MapPin className="w-12 h-12 mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-semibold mb-2">Адрес</h3>
              <p className="opacity-90">
                ЖК Восток<br />
                ул. Виктора Денисова, 16 к1<br />
                1 этаж<br />
                Калининград, 236043
              </p>
            </div>

            <div className="text-center">
              <Clock className="w-12 h-12 mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-semibold mb-2">Режим работы</h3>
              <p className="opacity-90">
                Ежедневно<br />
                с 08:00 до 20:00<br />
                <span className="text-sm">Без выходных</span>
              </p>
            </div>

            <div className="text-center">
              <Phone className="w-12 h-12 mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-semibold mb-2">Телефоны</h3>
              <p className="opacity-90">
                <a href="tel:+79097980880" className="hover:underline">+7‒909‒798‒08‒80</a><br />
                <a href="tel:+79097927520" className="hover:underline">+7‒909‒792‒75‒20</a><br />
                <a href="tel:+79632978868" className="hover:underline">+7‒963‒297‒88‒68</a>
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="opacity-90 mb-4">2 филиала в Ленинградском районе</p>
            <Button variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
              Написать нам
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container text-center">
          <p className="opacity-75">
            © 2026 Пекарня «Сдобушка». Все права защищены.
          </p>
          <p className="text-sm opacity-60 mt-2">
            Сделано с ❤️ для самой вкусной выпечки в городе
          </p>
        </div>
      </footer>
    </div>
  );
}
