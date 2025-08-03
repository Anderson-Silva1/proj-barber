"use client";

import { useState, useEffect } from "react";
import {
  Moon,
  Sun,
  ChevronUp,
  Clock,
  Star,
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
  Scissors,
  Users,
  Award,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export default function JLDoCorte() {
  const [isDark, setIsDark] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem("jl-theme");
    if (savedTheme) {
      setIsDark(savedTheme === "dark");
    }

    // Check business hours
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay();

    // Monday to Saturday (1-6), 8AM to 7PM
    setIsOpen(day >= 1 && day <= 6 && hour >= 8 && hour < 19);

    // Scroll event listener
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Apply theme to document
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
      localStorage.setItem("jl-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
      localStorage.setItem("jl-theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const services = [
    {
      name: "Corte Tradicional",
      description:
        "Corte clássico com acabamento perfeito e atenção aos detalhes",
      price: "R$ 25,00",
      icon: <Scissors className="h-8 w-8" />,
    },
    {
      name: "Corte Degradê",
      description: "Estilo moderno com transições suaves e técnica apurada",
      price: "R$ 30,00",
      icon: <Users className="h-8 w-8" />,
    },
    {
      name: "Barba com Navalha",
      description: "Barba feita com navalha tradicional e produtos premium",
      price: "R$ 20,00",
      icon: <Award className="h-8 w-8" />,
    },
    {
      name: "Sobrancelha",
      description: "Design e acabamento profissional das sobrancelhas",
      price: "R$ 15,00",
      icon: <Star className="h-8 w-8" />,
    },
    {
      name: "Combo Corte + Barba",
      description: "Pacote completo com desconto especial e atendimento VIP",
      price: "R$ 40,00",
      icon: <MessageCircle className="h-8 w-8" />,
    },
  ];

  const testimonials = [
    {
      name: "Carlos Silva",
      rating: 5,
      comment:
        "Melhor barbeiro da região! Sempre saio satisfeito com o corte. Profissionalismo nota 10!",
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Roberto Santos",
      rating: 5,
      comment:
        "Profissional excelente, ambiente top e preço justo. Recomendo de olhos fechados!",
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "André Costa",
      rating: 5,
      comment:
        "JL é o cara! Sempre acerta no corte que eu quero. Atendimento personalizado.",
      avatar: "/placeholder.svg?height=60&width=60",
    },
  ];

  const faqItems = [
    {
      question: "Preciso marcar horário?",
      answer:
        "Recomendamos marcar horário pelo WhatsApp para garantir seu atendimento no horário desejado, mas também atendemos por ordem de chegada quando possível.",
    },
    {
      question: "Aceitam pix ou cartão?",
      answer:
        "Sim! Aceitamos todas as formas de pagamento: dinheiro, pix, cartão de débito e crédito para sua total comodidade.",
    },
    {
      question: "Fazem corte infantil?",
      answer:
        "Claro! Temos experiência com cortes infantis e um ambiente acolhedor para as crianças se sentirem à vontade.",
    },
    {
      question: "Quanto tempo dura em média o atendimento?",
      answer:
        "Um corte simples leva cerca de 30 minutos. Serviços completos como combo corte + barba podem levar até 1 hora.",
    },
  ];

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        isDark
          ? "bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white"
          : "bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900"
      }`}
    >
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 backdrop-blur-md border-b transition-all duration-300 ${
          isDark
            ? "bg-black/80 border-gray-800/50"
            : "bg-white/80 border-gray-200/50"
        }`}
      >
        <div className="container mx-auto px-6 md:px-8 max-w-7xl py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-2 rounded-lg">
              <Scissors className="h-6 w-6 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                JL DO CORTE
              </h1>
              <p
                className={`text-xs ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Barbearia Premium
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              "inicio",
              "servicos",
              "sobre",
              "depoimentos",
              "faq",
              "contato",
            ].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`capitalize font-medium transition-all duration-300 hover:text-yellow-400 hover:scale-105 ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}
              >
                {section === "inicio" ? "Início" : section}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className={`transition-all duration-300 hover:scale-110 ${
                isDark
                  ? "text-yellow-400 hover:bg-yellow-400/10"
                  : "text-orange-500 hover:bg-orange-500/10"
              }`}
            >
              {isDark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className={`md:hidden transition-all duration-300 ${
                isDark
                  ? "text-white hover:bg-gray-800"
                  : "text-gray-900 hover:bg-gray-100"
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            className={`md:hidden border-t transition-all duration-300 ${
              isDark
                ? "bg-black/95 border-gray-800/50"
                : "bg-white/95 border-gray-200/50"
            }`}
          >
            <nav className="container mx-auto px-6 md:px-8 max-w-7xl py-6 flex flex-col space-y-4">
              {[
                "inicio",
                "servicos",
                "sobre",
                "depoimentos",
                "faq",
                "contato",
              ].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-left capitalize font-medium transition-all duration-300 hover:text-yellow-400 hover:translate-x-2 ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {section === "inicio" ? "Início" : section}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Landing Page */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/placeholder.svg?height=1080&width=1920')`,
          }}
        >
          <div
            className={`absolute inset-0 ${
              isDark
                ? "bg-gradient-to-br from-black/80 via-black/70 to-gray-900/80"
                : "bg-gradient-to-br from-black/60 via-black/50 to-gray-900/60"
            }`}
          ></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black mb-6 text-white drop-shadow-2xl">
              JL DO CORTE
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-8 rounded-full"></div>
          </div>

          <p className="text-xl md:text-2xl lg:text-4xl mb-6 font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Estilo, precisão e personalidade no seu corte
          </p>
          <p className="text-base md:text-lg lg:text-xl mb-12 text-gray-300 max-w-2xl mx-auto leading-relaxed px-4">
            Transforme seu visual com a expertise de mais de 10 anos em
            barbearia premium. Agende agora e descubra o que é um atendimento de
            excelência.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-yellow-400/25 transition-all duration-300 hover:scale-105"
              onClick={() =>
                window.open(
                  "https://wa.me/5511999999999?text=Olá! Gostaria de agendar um horário na JL DO CORTE",
                  "_blank"
                )
              }
            >
              <Phone className="mr-2 h-5 w-5" />
              Agendar no WhatsApp
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-4 text-lg rounded-full transition-all duration-300 hover:scale-105 bg-transparent"
              onClick={() => scrollToSection("servicos")}
            >
              Ver Serviços
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronUp className="h-6 w-6 text-white rotate-180" />
        </div>
      </section>

      {/* Business Hours */}
      <section
        className={`py-16 ${
          isDark
            ? "bg-gradient-to-r from-gray-900 via-black to-gray-900"
            : "bg-gradient-to-r from-gray-100 via-white to-gray-100"
        }`}
      >
        <div className="container mx-auto px-6 md:px-8 max-w-7xl">
          <Card
            className={`max-w-2xl mx-auto ${
              isDark
                ? "bg-gray-800/50 border-gray-700/50 backdrop-blur-sm"
                : "bg-white/80 border-gray-200/50 backdrop-blur-sm"
            }`}
          >
            <CardContent className="p-8">
              <div className="flex items-center justify-center space-x-6">
                <Clock className="h-8 w-8 text-yellow-400" />
                <div className="text-center">
                  <p className="text-xl font-semibold mb-2">
                    Horário de Funcionamento
                  </p>
                  <p
                    className={`text-lg ${
                      isDark ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Segunda a Sábado - 08h às 19h
                  </p>
                </div>
                <Badge
                  variant={isOpen ? "default" : "secondary"}
                  className={`px-4 py-2 text-sm font-semibold ${
                    isOpen
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : "bg-red-500 hover:bg-red-600 text-white"
                  }`}
                >
                  {isOpen ? "Aberto agora" : "Fechado"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Services */}
      <section
        id="servicos"
        className={`py-24 ${
          isDark
            ? "bg-gradient-to-br from-gray-900 via-black to-gray-800"
            : "bg-gradient-to-br from-gray-50 via-white to-gray-100"
        }`}
      >
        <div className="container mx-auto px-6 md:px-8 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Nossos Serviços
            </h2>
            <p
              className={`text-lg md:text-xl max-w-2xl mx-auto ${
                isDark ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Qualidade premium e estilo único em cada atendimento. Descubra por
              que somos referência na região.
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className={`group hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer ${
                  isDark
                    ? "bg-gray-800/50 border-gray-700/50 hover:bg-gray-800/70 hover:border-yellow-400/50"
                    : "bg-white/80 border-gray-200/50 hover:bg-white hover:border-yellow-400/50"
                } backdrop-blur-sm`}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-6 p-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full text-black group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl md:text-2xl mb-3 group-hover:text-yellow-400 transition-colors duration-300">
                    {service.name}
                  </CardTitle>
                  <CardDescription
                    className={`text-base leading-relaxed ${
                      isDark ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center pt-4">
                  <div className="text-2xl md:text-3xl font-bold text-yellow-400 mb-4">
                    {service.price}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300 bg-transparent"
                  >
                    Agendar Agora
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="sobre"
        className={`py-24 ${
          isDark
            ? "bg-gradient-to-r from-black via-gray-900 to-black"
            : "bg-gradient-to-r from-white via-gray-50 to-white"
        }`}
      >
        <div className="container mx-auto px-6 md:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                A História por Trás da Tesoura
              </h2>
              <div className="space-y-6 text-base md:text-lg leading-relaxed">
                <p className={isDark ? "text-gray-300" : "text-gray-600"}>
                  <strong className="text-yellow-400">JL</strong> é um barbeiro
                  com mais de <strong>10 anos de experiência</strong>. Começou
                  no quintal de casa com um sonho simples: transformar o visual
                  das pessoas e elevar sua autoestima.
                </p>
                <p className={isDark ? "text-gray-300" : "text-gray-600"}>
                  Hoje, como fundador do{" "}
                  <strong className="text-yellow-400">JL DO CORTE</strong>, é
                  referência em estilo e atendimento na região. Sua paixão pela
                  profissão e dedicação ao trabalho fazem toda a diferença no
                  resultado final.
                </p>
                <p className={isDark ? "text-gray-300" : "text-gray-600"}>
                  Cada corte é uma obra de arte, cada cliente é tratado como
                  único.
                  <strong className="text-yellow-400">
                    {" "}
                    Estilo, técnica e atendimento personalizado
                  </strong>{" "}
                  são os pilares do nosso sucesso.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-yellow-400">
                    10+
                  </div>
                  <div
                    className={`text-xs md:text-sm ${
                      isDark ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Anos de Experiência
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-yellow-400">
                    1000+
                  </div>
                  <div
                    className={`text-xs md:text-sm ${
                      isDark ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Clientes Satisfeitos
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-yellow-400">
                    5★
                  </div>
                  <div
                    className={`text-xs md:text-sm ${
                      isDark ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Avaliação Média
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 text-center">
              <div className="relative">
                <img
                  src="/placeholder.svg?height=500&width=400"
                  alt="JL - Barbeiro Profissional"
                  className="rounded-2xl shadow-2xl mx-auto hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-full">
                  <Award className="h-8 w-8 text-black" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="depoimentos"
        className={`py-24 ${
          isDark
            ? "bg-gradient-to-br from-gray-800 via-gray-900 to-black"
            : "bg-gradient-to-br from-gray-100 via-gray-50 to-white"
        }`}
      >
        <div className="container mx-auto px-6 md:px-8 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              O que nossos clientes dizem
            </h2>
            <p
              className={`text-lg md:text-xl max-w-2xl mx-auto ${
                isDark ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Depoimentos reais de quem confia no nosso trabalho e experimenta a
              excelência do JL DO CORTE
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className={`group hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                  isDark
                    ? "bg-gray-800/50 border-gray-700/50 hover:bg-gray-800/70"
                    : "bg-white/80 border-gray-200/50 hover:bg-white"
                } backdrop-blur-sm`}
              >
                <CardHeader className="text-center pb-4">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-yellow-400 group-hover:scale-110 transition-transform duration-300"
                  />
                  <CardTitle className="text-xl mb-2 group-hover:text-yellow-400 transition-colors duration-300">
                    {testimonial.name}
                  </CardTitle>
                  <div className="flex justify-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p
                    className={`text-center italic leading-relaxed ${
                      isDark ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    {`"${testimonial.comment}"`}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section
        className={`py-24 ${
          isDark
            ? "bg-gradient-to-r from-black via-gray-900 to-black"
            : "bg-gradient-to-r from-white via-gray-50 to-white"
        }`}
      >
        <div className="container mx-auto px-6 md:px-8 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Galeria Antes e Depois
            </h2>
            <p
              className={`text-lg md:text-xl max-w-2xl mx-auto ${
                isDark ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Veja a transformação incrível dos nossos clientes e inspire-se
              para sua próxima mudança de visual
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="relative group overflow-hidden rounded-2xl shadow-2xl hover:shadow-yellow-400/25 transition-all duration-500"
              >
                <img
                  src={`/placeholder.svg?height=400&width=350&query=antes+depois+corte+cabelo+transformacao+${item}`}
                  alt={`Transformação ${item}`}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-white font-bold text-lg mb-2">
                      Transformação Completa
                    </h3>
                    <p className="text-gray-300 text-sm">
                      Antes & Depois - JL DO CORTE
                    </p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
                  #{item}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className={`py-24 ${
          isDark
            ? "bg-gradient-to-br from-gray-900 via-black to-gray-800"
            : "bg-gradient-to-br from-gray-50 via-white to-gray-100"
        }`}
      >
        <div className="container mx-auto px-6 md:px-8 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Perguntas Frequentes
            </h2>
            <p
              className={`text-lg md:text-xl max-w-2xl mx-auto ${
                isDark ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Tire suas dúvidas sobre nossos serviços e descubra por que somos a
              escolha certa para seu visual
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqItems.map((item, index) => (
              <Collapsible key={index}>
                <CollapsibleTrigger
                  className={`flex w-full items-center justify-between rounded-2xl p-6 md:p-8 text-left font-semibold text-base md:text-lg transition-all duration-300 hover:scale-[1.02] ${
                    isDark
                      ? "bg-gray-800/50 hover:bg-gray-800/70 border border-gray-700/50 hover:border-yellow-400/50"
                      : "bg-white/80 hover:bg-white border border-gray-200/50 hover:border-yellow-400/50"
                  } backdrop-blur-sm`}
                >
                  <span className="flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-black font-bold text-sm mr-4">
                      {index + 1}
                    </div>
                    {item.question}
                  </span>
                  <ChevronUp className="h-6 w-6 text-yellow-400 transition-transform duration-300 [&[data-state=open]]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent
                  className={`px-6 md:px-8 pb-6 md:pb-8 pt-4 text-base md:text-lg leading-relaxed ${
                    isDark ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {item.answer}
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contato"
        className={`py-24 ${
          isDark
            ? "bg-gradient-to-r from-black via-gray-900 to-black"
            : "bg-gradient-to-r from-white via-gray-50 to-white"
        }`}
      >
        <div className="container mx-auto px-6 md:px-8 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Entre em Contato
            </h2>
            <p
              className={`text-lg md:text-xl max-w-2xl mx-auto ${
                isDark ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Agende seu horário, tire suas dúvidas ou venha nos conhecer.
              Estamos prontos para transformar seu visual!
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <Card
                className={`${
                  isDark
                    ? "bg-gray-800/50 border-gray-700/50"
                    : "bg-white/80 border-gray-200/50"
                } backdrop-blur-sm`}
              >
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl font-bold mb-6 md:mb-8 flex items-center">
                    <Mail className="mr-3 h-6 w-6 text-yellow-400" />
                    Envie uma mensagem
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Input
                    placeholder="Seu nome completo"
                    className={`h-10 md:h-12 text-base md:text-lg ${
                      isDark
                        ? "bg-gray-700/50 border-gray-600 focus:border-yellow-400"
                        : "bg-gray-50 border-gray-300 focus:border-yellow-400"
                    }`}
                  />
                  <Input
                    type="email"
                    placeholder="Seu melhor e-mail"
                    className={`h-10 md:h-12 text-base md:text-lg ${
                      isDark
                        ? "bg-gray-700/50 border-gray-600 focus:border-yellow-400"
                        : "bg-gray-50 border-gray-300 focus:border-yellow-400"
                    }`}
                  />
                  <Textarea
                    placeholder="Sua mensagem ou dúvida..."
                    rows={5}
                    className={`text-lg resize-none ${
                      isDark
                        ? "bg-gray-700/50 border-gray-600 focus:border-yellow-400"
                        : "bg-gray-50 border-gray-300 focus:border-yellow-400"
                    }`}
                  />
                  <Button className="w-full h-10 md:h-12 text-base md:text-lg bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold rounded-xl transition-all duration-300 hover:scale-105">
                    <Mail className="mr-2 h-5 w-5" />
                    Enviar Mensagem
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 flex items-center">
                  <Phone className="mr-3 h-6 w-6 text-yellow-400" />
                  Informações de Contato
                </h3>
                <div className="space-y-6">
                  <div
                    className={`flex items-center space-x-4 p-4 rounded-xl ${
                      isDark ? "bg-gray-800/30" : "bg-gray-100/50"
                    }`}
                  >
                    <MapPin className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Endereço</p>
                      <p className={isDark ? "text-gray-300" : "text-gray-600"}>
                        Rua das Tesouras, 123 - Centro
                        <br />
                        São Paulo, SP - CEP: 01234-567
                      </p>
                    </div>
                  </div>
                  <div
                    className={`flex items-center space-x-4 p-4 rounded-xl ${
                      isDark ? "bg-gray-800/30" : "bg-gray-100/50"
                    }`}
                  >
                    <Phone className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Telefone</p>
                      <p className={isDark ? "text-gray-300" : "text-gray-600"}>
                        (11) 99999-9999
                      </p>
                    </div>
                  </div>
                  <div
                    className={`flex items-center space-x-4 p-4 rounded-xl ${
                      isDark ? "bg-gray-800/30" : "bg-gray-100/50"
                    }`}
                  >
                    <Mail className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">E-mail</p>
                      <p className={isDark ? "text-gray-300" : "text-gray-600"}>
                        contato@jldocorte.com.br
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 flex items-center">
                  <MapPin className="mr-3 h-6 w-6 text-yellow-400" />
                  Nossa Localização
                </h3>
                <div
                  className={`rounded-2xl h-64 flex items-center justify-center border-2 border-dashed transition-all duration-300 hover:border-yellow-400 ${
                    isDark
                      ? "bg-gray-800/30 border-gray-700 text-gray-400"
                      : "bg-gray-100/50 border-gray-300 text-gray-500"
                  }`}
                >
                  <div className="text-center">
                    <MapPin className="h-12 w-12 mx-auto mb-4 text-yellow-400" />
                    <p className="text-lg font-semibold">Google Maps</p>
                    <p className="text-sm">Localização da Barbearia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="container mx-auto px-6 md:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-3 rounded-lg">
                  <Scissors className="h-8 w-8 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                    JL DO CORTE
                  </h3>
                  <p className="text-gray-400">Barbearia Premium</p>
                </div>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Mais de 10 anos transformando visuais com estilo, precisão e
                personalidade. Sua satisfação é nossa maior conquista.
              </p>
              <div className="flex space-x-4">
                <Button
                  variant="outline"
                  size="icon"
                  className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black bg-transparent"
                >
                  <Phone className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black bg-transparent"
                >
                  <Mail className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black bg-transparent"
                >
                  <MapPin className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-xl mb-6 text-yellow-400">
                Links Rápidos
              </h4>
              <div className="space-y-3">
                {["servicos", "sobre", "depoimentos", "faq", "contato"].map(
                  (section) => (
                    <button
                      key={section}
                      onClick={() => scrollToSection(section)}
                      className="block text-gray-300 hover:text-yellow-400 transition-all duration-300 hover:translate-x-2 capitalize"
                    >
                      {section}
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-xl mb-6 text-yellow-400">
                Redes Sociais
              </h4>
              <div className="space-y-3">
                <a
                  href="#"
                  className="block text-gray-300 hover:text-yellow-400 transition-all duration-300 hover:translate-x-2"
                >
                  Instagram
                </a>
                <a
                  href="#"
                  className="block text-gray-300 hover:text-yellow-400 transition-all duration-300 hover:translate-x-2"
                >
                  Facebook
                </a>
                <a
                  href="#"
                  className="block text-gray-300 hover:text-yellow-400 transition-all duration-300 hover:translate-x-2"
                >
                  WhatsApp
                </a>
                <a
                  href="#"
                  className="block text-gray-300 hover:text-yellow-400 transition-all duration-300 hover:translate-x-2"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 text-center md:text-left">
                © 2025 JL DO CORTE. Todos os direitos reservados.
              </p>
              <div className="flex space-x-6">
                <a
                  href="#"
                  className="text-gray-400 hover:text-yellow-400 transition-colors duration-300"
                >
                  Política de Privacidade
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-yellow-400 transition-colors duration-300"
                >
                  Termos de Uso
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar um horário na JL DO CORTE"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 z-50 animate-pulse hover:animate-none"
      >
        <Phone className="h-7 w-7" />
      </a>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black p-4 rounded-full shadow-2xl z-50 transition-all duration-300 hover:scale-110"
          size="icon"
        >
          <ChevronUp className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
}
