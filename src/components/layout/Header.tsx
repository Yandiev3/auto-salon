import { Car, Phone, MapPin, Search, Menu } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useState } from "react";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigation = [
    { name: "Главная", id: "home" },
    { name: "Б/У авто", id: "used" },
    { name: "Новые авто", id: "new" },
    { name: "Под заказ", id: "custom" },
    { name: "Контакты", id: "contacts" }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate("used");
      // В реальном приложении здесь был бы поиск
    }
  };

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      {/* Верхняя панель */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-12">
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+7 (931) 963-83-81</span>
              </div>
              <div className="hidden lg:flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>г. Назрань, ул. Рудаки, 123</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-sm">
                Избранное
              </Button>
              <Button variant="ghost" size="sm" className="text-sm">
                Сравнение
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Основная навигация */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Логотип */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => onNavigate("home")}
          >
            <Car className="h-8 w-8 mr-2" />
            <span className="text-xl font-medium">ALIF AUTO</span>
          </div>

          {/* Поиск */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Поиск по марке или модели..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-border bg-background"
              />
            </div>
          </form>

          {/* Навигация */}
          <nav className="hidden lg:flex space-x-8">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`py-2 text-sm font-medium transition-colors border-b-2 border-transparent hover:border-foreground ${
                  currentPage === item.id
                    ? "border-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Мобильное меню */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        {/* Мобильное меню */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border py-4">
            <div className="space-y-2">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left py-2 px-4 text-sm font-medium rounded ${
                    currentPage === item.id
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
