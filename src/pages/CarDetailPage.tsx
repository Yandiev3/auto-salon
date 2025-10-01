import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Phone, 
  MessageCircle,
  Fuel,
  Calendar,
  Users,
  Cog,
  Shield,
  Star
} from "lucide-react";
import { ImageGallery } from "../components/cars/ImageGallery";
import { Car } from "../types/car";
import { mockCars } from "../data/mockCars";

export function CarDetailPage() {
  const { carId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("description");
  const [isFavorite, setIsFavorite] = useState(false);

  const car = mockCars.find(c => c.id === parseInt(carId || "0"));

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-medium mb-4">Автомобиль не найден</h2>
          <Button onClick={() => navigate("/used")}>
            Вернуться к каталогу
          </Button>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `${(price / 1000000).toFixed(1)} млн ₽`;
    }
    return `${price.toLocaleString()} ₽`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Хлебные крошки и навигация */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Назад</span>
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Левая колонка - галерея и описание */}
          <div className="lg:col-span-2 space-y-8">
            {/* Галерея изображений */}
            <ImageGallery images={car.images} carName={car.name} />

            {/* Информация об автомобиле */}
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      {car.rating && (
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{car.rating}</span>
                        </div>
                      )}
                    </div>
                    <h1 className="text-2xl font-medium">{car.brand} {car.model}</h1>
                    <p className="text-muted-foreground mt-1">{car.year} год</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsFavorite(!isFavorite)}
                    >
                      <Heart className={`h-4 w-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Цена */}
                <div className="border-t border-border pt-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-3xl font-medium">{formatPrice(car.price)}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {car.isNew ? "С учетом всех скидок" : "Возможен торг"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-medium">от 25 000 ₽/мес</p>
                      <p className="text-sm text-muted-foreground">в кредит</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Табы с информацией */}
            <Card>
              <div className="border-b border-border">
                <div className="flex space-x-8 px-6">
                  {[
                    { id: "description", label: "Описание" },
                    { id: "features", label: "Характеристики" },
                    { id: "history", label: "История" },
                    { id: "reviews", label: "Отзывы" }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === tab.id
                          ? "border-foreground text-foreground"
                          : "border-transparent text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <CardContent className="p-6">
                {activeTab === "description" && (
                  <div className="space-y-4">
                    <p className="text-foreground leading-relaxed">
                      {car.description || `Отличное состояние ${car.brand} ${car.model}. Автомобиль прошел полную проверку и готов к эксплуатации.`}
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                      <div className="flex items-center space-x-2">
                        <Fuel className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{car.fuel}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Cog className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{car.transmission}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{car.drive}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{car.year} год</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === "features" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {car.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-foreground rounded-full" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Правая колонка - контакты и действия */}
          <div className="space-y-6">
            {/* Контакты */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <Shield className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-medium">Alif Auto</h3>
                    <p className="text-sm text-muted-foreground">Официальный дилер</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">г. Назрань</span>
                    <span className="font-medium">{car.location}</span>
                  </div>
                  
                  {car.warranty && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Гарантия</span>
                      <span className="font-medium">{car.warranty}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-3 mt-6">
                  <Button className="w-full bg-foreground text-background hover:bg-foreground/90">
                    <Phone className="h-4 w-4 mr-2" />
                    Позвонить
                  </Button>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Написать сообщение
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Дополнительная информация */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-medium mb-4">Дополнительно</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">VIN</span>
                    <span>WAUZZZ8TZBA123456</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Кузов</span>
                    <span>{car.bodyType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Цвет</span>
                    <span>{car.color}</span>
                  </div>
                  {!car.isNew && car.mileage && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Пробег</span>
                      <span>{car.mileage.toLocaleString()} км</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}