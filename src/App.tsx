import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, ReactNode, SVGProps } from "react";

type BoxDesign = {
  label: string;
  short: string;
  image: string;
};

type Product = {
  id: string;
  name: string;
  subtitle: string;
  oldPrice: number;
  price: number;
  description: string;
  includes: string;
  designs: BoxDesign[];
};

type CardModel = {
  id: string;
  name: string;
  bg: string;
  border: string;
  accent: string;
  corner: string;
  pattern: string;
};

type FloatingHeart = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  rotation: number;
  color: string;
};

type CartItem = {
  key: string;
  productId: string;
  name: string;
  design: string;
  oldPrice: number;
  price: number;
  quantity: number;
};

const WHATSAPP_NUMBER = "51984923721"; // Cambia este número por el WhatsApp real de Mariabakery.

const dedications = [
  "Mamá, tu amor es el ingrediente secreto de mis mejores recuerdos.",
  "Gracias por endulzar mi vida con paciencia, ternura y amor infinito.",
  "Para la mujer que convierte cualquier día en hogar.",
  "Mamá, hoy te regalo un pedacito dulce de todo lo que significas para mí.",
  "Tu abrazo siempre será mi lugar favorito en el mundo.",
  "Gracias por enseñarme que el amor también se demuestra en los detalles.",
  "Para quien me cuidó con manos suaves y corazón gigante.",
  "Mamá, cada bocado lleva gratitud, cariño y un millón de gracias.",
  "Hoy celebramos tu forma única de hacer que todo florezca.",
  "Gracias por darlo todo sin pedir nada y por amar incluso en silencio.",
];

const products: Product[] = [
  {
    id: "box-1",
    name: "Box 1",
    subtitle: "Detalle dulce personal",
    oldPrice: 25,
    price: 15,
    description: "Box pequeño con presentación limpia, ideal para un detalle dulce y directo.",
    includes: "Jugo + mini panes + mini donas + tarjeta",
    designs: [
      {
        label: "Box 1 - caja blanca minimalista",
        short: "Blanca minimal",
        image: "/images/box1.png",
      },
    ],
  },
  {
    id: "box-2",
    name: "Box 2",
    subtitle: "Desayuno especial para mamá",
    oldPrice: 50,
    price: 35,
    description: "Box mediano con desayuno, dulces y globo de corazón. Disponible en tres diseños de caja.",
    includes: "Jugo + petipanes + croissant + donas + yogurt + globo + tarjeta",
    designs: [
      {
        label: "Box 2 - caja diseño rojo con lunares",
        short: "Rojo lunares",
        image: "/images/box2-2.png",
      },
      {
        label: "Box 2 - caja diseño blanco floral con puntos",
        short: "Blanco floral",
        image: "/images/box2-3.png",
      },
      {
        label: "Box 2 - caja diseño durazno floral",
        short: "Durazno floral",
        image: "/images/box2-1.png",
      },
    ],
  },
  {
    id: "box-3",
    name: "Box 3",
    subtitle: "Box premium edición Día de la Madre",
    oldPrice: 90,
    price: 65,
    description: "Box grande con más productos, presentación premium y cuatro diseños de caja para elegir.",
    includes: "Jugo + 4 petipanes + croissant + yogurt + mini donas + cupcake + globo + dedicatoria",
    designs: [
      {
        label: "Box 3 - caja diseño flores pequeñas durazno",
        short: "Flores durazno",
        image: "/images/box3-1.png",
      },
      {
        label: "Box 3 - caja diseño tulipanes rojos",
        short: "Tulipanes rojos",
        image: "/images/box3-2.png",
      },
      {
        label: "Box 3 - caja diseño flores rojas",
        short: "Flores rojas",
        image: "/images/box3-3.png",
      },
      {
        label: "Box 3 - caja diseño flores acuarela",
        short: "Flores acuarela",
        image: "/images/box3-4.png",
      },
    ],
  },
];

const cardModels: CardModel[] = [
  {
    id: "floral-delicado",
    name: "Floral delicado",
    bg: "#FFF7FA",
    border: "#F2A7BA",
    accent: "#C17A8C",
    corner: "🌸",
    pattern: "radial-gradient(circle at 12% 18%, rgba(193,122,140,.18) 0 6px, transparent 7px), radial-gradient(circle at 88% 82%, rgba(193,122,140,.18) 0 6px, transparent 7px)",
  },
  {
    id: "minimal-elegante",
    name: "Minimal elegante",
    bg: "#FFFDF8",
    border: "#D4A574",
    accent: "#2C2C2C",
    corner: "♡",
    pattern: "linear-gradient(135deg, rgba(212,165,116,.12), transparent 45%)",
  },
  {
    id: "corazones-suaves",
    name: "Corazones suaves",
    bg: "#FFF1F4",
    border: "#E86886",
    accent: "#B83A59",
    corner: "♥",
    pattern: "radial-gradient(circle at 20% 25%, rgba(232,104,134,.18) 0 5px, transparent 6px), radial-gradient(circle at 78% 30%, rgba(232,104,134,.18) 0 5px, transparent 6px), radial-gradient(circle at 55% 82%, rgba(232,104,134,.14) 0 5px, transparent 6px)",
  },
  {
    id: "dorado-premium",
    name: "Dorado premium",
    bg: "#FFF9ED",
    border: "#C89555",
    accent: "#9A6633",
    corner: "✦",
    pattern: "linear-gradient(90deg, rgba(212,165,116,.13) 1px, transparent 1px), linear-gradient(0deg, rgba(212,165,116,.10) 1px, transparent 1px)",
  },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    maximumFractionDigits: 0,
  }).format(value);
}

function Icon({ name, className = "", filled = false }: { name: string; className?: string; filled?: boolean }) {
  const common: SVGProps<SVGSVGElement> = {
    className,
    viewBox: "0 0 24 24",
    fill: filled ? "currentColor" : "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const paths: Record<string, ReactNode> = {
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />,
    bag: <><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
    menu: <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>,
    x: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-5" /></>,
    truck: <><path d="M3 7h11v9H3z" /><path d="M14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>,
    sparkle: <><path d="M12 2v6" /><path d="M12 16v6" /><path d="M4.9 4.9l4.2 4.2" /><path d="m14.9 14.9 4.2 4.2" /><path d="M2 12h6" /><path d="M16 12h6" /><path d="m4.9 19.1 4.2-4.2" /><path d="m14.9 9.1 4.2-4.2" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    check: <path d="m20 6-11 11-5-5" />,
    minus: <path d="M5 12h14" />,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    whatsapp: <><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z" /><path d="M9 8.5c.2 3.2 2.3 5.3 5.5 6l1.2-1.2-2-1-1 .8c-1.1-.5-1.9-1.3-2.4-2.4l.8-1-1-2L9 8.5Z" /></>,
    card: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18" /><path d="M7 15h3" /></>,
  };

  return <svg {...common}>{paths[name] || paths.sparkle}</svg>;
}

function HeartShape({ className = "", style = {} }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}

function FloatingHearts({ hearts }: { hearts: FloatingHeart[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {hearts.map((heart) => (
        <HeartShape
          key={heart.id}
          className="absolute bottom-[-90px] animate-heart-float opacity-70 blur-[0.1px]"
          style={{
            left: `${heart.left}%`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            fill: heart.color,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            "--heart-rotate": `${heart.rotation}deg`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}

function Pill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/75 px-3 py-1 text-xs font-medium text-[#2C2C2C] shadow-sm backdrop-blur ${className}`}>
      {children}
    </span>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F8E8EE] px-4 py-2 text-sm font-semibold text-[#8F5363]">
      <Icon name="sparkle" className="h-4 w-4" />
      {children}
    </div>
  );
}

export default function MariabakeryMothersDay() {
  const [introVisible, setIntroVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toast, setToast] = useState(false);
  const [message, setMessage] = useState(() => dedications[Math.floor(Math.random() * dedications.length)]);
  const [recipientName, setRecipientName] = useState("Mamá");
  const [senderName, setSenderName] = useState("Con amor");
  const [deliveryDate, setDeliveryDate] = useState("Día de la Madre");
  const [selectedDesignIndex, setSelectedDesignIndex] = useState<Record<string, number>>(() =>
    Object.fromEntries(products.map((product) => [product.id, 0]))
  );
  const [selectedCardModelId, setSelectedCardModelId] = useState(cardModels[0].id);

  const hearts = useMemo(() => {
    const palette = ["#F8A1B7", "#E86886", "#C17A8C", "#D94F70", "#FFB3C7", "#B83A59", "#F06F91", "#FF8FAB"];
    return Array.from({ length: 44 }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      size: 12 + Math.random() * 42,
      duration: 6 + Math.random() * 9,
      delay: Math.random() * 4.2,
      rotation: -35 + Math.random() * 70,
      color: palette[index % palette.length],
    }));
  }, []);

  const selectedCardModel = cardModels.find((model) => model.id === selectedCardModelId) || cardModels[0];

  useEffect(() => {
  document.body.style.overflow = "hidden";

  const timer = window.setTimeout(() => {
    setIntroVisible(false);
    document.body.style.overflow = "";
  }, 4500);

  return () => {
    window.clearTimeout(timer);
    document.body.style.overflow = "";
  };
}, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalBeforeDiscount = cart.reduce((sum, item) => sum + item.oldPrice * item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savings = subtotalBeforeDiscount - total;

  const selectDesign = (productId: string, nextIndex: number) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    const safeIndex = (nextIndex + product.designs.length) % product.designs.length;
    setSelectedDesignIndex((current) => ({ ...current, [productId]: safeIndex }));
  };

  const addToCart = (product: Product) => {
    const index = selectedDesignIndex[product.id] || 0;
    const design = product.designs[index];
    const key = `${product.id}-${design.label}`;

    setCart((items) => {
      const existing = items.find((item) => item.key === key);
      if (existing) {
        return items.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...items,
        {
          key,
          productId: product.id,
          name: product.name,
          design: design.label,
          oldPrice: product.oldPrice,
          price: product.price,
          quantity: 1,
        },
      ];
    });

    setToast(true);
    window.setTimeout(() => setToast(false), 1800);
  };

  const updateQuantity = (key: string, delta: number) => {
    setCart((items) =>
      items
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const buildWhatsAppMessage = () => {
    const productLines = cart
      .map((item) => `${item.quantity}x ${item.name}`)
      .join("\n");

    return `Hola Mariabakery 💖
Quiero realizar este pedido por el Día de la Madre:

${productLines}

Total a pagar: ${formatPrice(total)}`;
  };

  const openWhatsAppCheckout = () => {
    if (!cart.length) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#FDF8F5] text-[#2C2C2C] selection:bg-[#D4A574]/30">
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes toastIn { from { opacity: 0; transform: translateY(16px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes heartFloat {
          0% { transform: translate3d(0, 0, 0) rotate(var(--heart-rotate, 0deg)); opacity: 0; }
          12% { opacity: .85; }
          55% { transform: translate3d(18px, -55vh, 0) rotate(calc(var(--heart-rotate, 0deg) + 22deg)); }
          100% { transform: translate3d(-14px, -118vh, 0) rotate(calc(var(--heart-rotate, 0deg) - 28deg)); opacity: 0; }
        }
        @keyframes introProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .animate-fade-up { animation: fadeUp .7s ease both; }
        .animate-slide-in { animation: slideIn .26s ease both; }
        .animate-toast-in { animation: toastIn .2s ease both; }
        .animate-heart-float { animation-name: heartFloat; animation-timing-function: linear; animation-iteration-count: infinite; }
        .intro-progress { animation: introProgress 4.5s linear forwards; }
        .paper-thread {
          background-image:
            linear-gradient(90deg, rgba(193,122,140,.05) 1px, transparent 1px),
            linear-gradient(0deg, rgba(94,139,126,.05) 1px, transparent 1px);
          background-size: 9px 9px;
        }
        .intro-exit { opacity: 0; transform: translateY(-100%); pointer-events: none; }
        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
        }
      `}</style>

      <section
        className={`fixed inset-0 z-[100] flex h-[100dvh] min-h-[100dvh] items-center justify-center overflow-hidden bg-white px-4 transition-all duration-1000 ease-in-out ${introVisible ? "opacity-100 translate-y-0" : "intro-exit"}`}
  aria-label="Pantalla de bienvenida con dedicatoria"
      >
        <FloatingHearts hearts={hearts} />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[2rem] bg-[#C17A8C] text-white shadow-2xl shadow-[#C17A8C]/30">
            <Icon name="heart" filled className="h-10 w-10" />
          </div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-[#8F5363]">Día de la Madre · Edición limitada</p>
          <h1 className="font-serif text-5xl font-bold leading-[0.95] tracking-tight text-[#2C2C2C] sm:text-7xl lg:text-8xl">
            Mariabakery
          </h1>
          <p className="mx-auto mt-8 max-w-2xl font-serif text-3xl leading-tight text-[#5E8B7E] sm:text-4xl">
            “{message}”
          </p>
          <div className="mx-auto mt-10 h-2 w-64 overflow-hidden rounded-full bg-[#F8E8EE] shadow-inner">
            <div className="intro-progress h-full w-full origin-left rounded-full bg-[#D4A574]" />
          </div>
          <p className="mt-5 text-sm font-medium text-[#2C2C2C]/55">Preparando una experiencia dulce para mamá…</p>
        </div>
      </section>

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-black/5 bg-[#FDF8F5]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Navegación principal">
          <a href="#inicio" className="flex items-center gap-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#D4A574] focus:ring-offset-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#C17A8C] text-white shadow-lg shadow-[#C17A8C]/30">
              <Icon name="heart" filled className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-xl font-bold tracking-tight text-[#2C2C2C]">Mariabakery</p>
              <p className="text-xs text-[#5E8B7E]">Día de la Madre</p>
            </div>
          </a>

          <div className="hidden items-center gap-1 rounded-full bg-white/70 p-1 shadow-sm lg:flex">
            {[
              ["Inicio", "#inicio"],
              ["Descuentos", "#descuentos"],
              ["Productos", "#productos"],
              ["Tarjeta", "#personalizar"],
              ["Pedido", "#pedido"],
            ].map(([item, href]) => (
              <a key={item} href={href} className="rounded-full px-4 py-2 text-sm font-medium text-[#2C2C2C]/80 transition hover:bg-[#F8E8EE] hover:text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#D4A574]">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a href="#pedido" aria-label={`Carrito con ${cartCount} productos`} className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#2C2C2C] text-white shadow-lg transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#D4A574] focus:ring-offset-2">
              <Icon name="bag" className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4A574] px-1 text-xs font-bold text-[#2C2C2C]">
                {cartCount}
              </span>
            </a>
            <button aria-label="Abrir menú" onClick={() => setMenuOpen(true)} className="h-11 w-11 rounded-full bg-white text-[#2C2C2C] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D4A574] lg:hidden">
              <Icon name="menu" className="mx-auto h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <aside className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm lg:hidden" aria-modal="true" role="dialog">
          <div className="animate-slide-in ml-auto h-full w-[86%] max-w-sm bg-[#FDF8F5] p-6 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <p className="font-serif text-2xl font-bold text-[#2C2C2C]">Mariabakery</p>
              <button aria-label="Cerrar menú" onClick={() => setMenuOpen(false)} className="rounded-full bg-white p-3 text-[#2C2C2C] shadow-sm">
                <Icon name="x" className="h-5 w-5" />
              </button>
            </div>
            <div className="grid gap-3">
              {[
                ["Inicio", "#inicio"],
                ["Descuentos", "#descuentos"],
                ["Productos", "#productos"],
                ["Tarjeta", "#personalizar"],
                ["Pedido", "#pedido"],
              ].map(([item, href]) => (
                <a key={item} href={href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 font-medium text-[#2C2C2C] shadow-sm">
                  {item}
                  <Icon name="chevron" className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      )}

      <section id="inicio" className="relative pt-28 sm:pt-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(193,122,140,.25),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(94,139,126,.22),transparent_24%),radial-gradient(circle_at_60%_80%,rgba(212,165,116,.20),transparent_28%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.02fr_.98fr] lg:px-8 lg:pb-24">
          <div className="animate-fade-up">
            <div className="mb-6 flex flex-wrap gap-3">
              <Pill><Icon name="shield" className="h-4 w-4 text-[#5E8B7E]" /> Compra por WhatsApp</Pill>
              <Pill><Icon name="truck" className="h-4 w-4 text-[#5E8B7E]" /> Entrega por campaña</Pill>
              <Pill><Icon name="card" className="h-4 w-4 text-[#C17A8C]" /> Tarjeta papel hilo</Pill>
            </div>

            <h2 className="max-w-3xl font-serif text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Tres boxes dulces, varios diseños y una dedicatoria para mamá.
            </h2>
            
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#productos" className="group inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#D4A574] px-6 py-3 font-semibold text-[#2C2C2C] shadow-xl shadow-[#D4A574]/25 transition hover:-translate-y-0.5 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-[#D4A574] focus:ring-offset-4">
                Ver productos
                <Icon name="chevron" className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a href="#personalizar" className="inline-flex min-h-12 items-center justify-center rounded-2xl border-2 border-[#C17A8C] bg-white/70 px-6 py-3 font-semibold text-[#8F5363] shadow-sm transition hover:bg-[#F8E8EE] focus:outline-none focus:ring-2 focus:ring-[#D4A574] focus:ring-offset-4">
                Diseñar tarjeta
              </a>
            </div>
          </div>

          <div className="animate-fade-up relative [animation-delay:.12s]">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 p-3 shadow-2xl backdrop-blur-xl">
              <img src="/images/box3-1.png" alt="Box premium de Mariabakery para Día de la Madre" className="aspect-[4/3] w-full rounded-[1.5rem] object-cover" />
              <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-white/85 p-5 shadow-xl backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#8F5363]">Oferta destacada</p>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-3xl font-bold">Box 3</h3>
                    <p className="text-sm text-[#2C2C2C]/65">4 diseños de caja disponibles</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#2C2C2C]/45 line-through">S/ 90</p>
                    <p className="text-3xl font-bold text-[#B9844D]">S/ 65</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="descuentos" className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-[#2C2C2C] p-6 text-white shadow-2xl lg:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-3 inline-flex rounded-full bg-[#D4A574] px-4 py-2 text-sm font-bold text-[#2C2C2C]">Descuentos exclusivos</p>
              <h2 className="font-serif text-3xl font-bold sm:text-5xl">Precios de oferta solo por el Día de la Madre.</h2>
            </div>
            <a href="#productos" className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-white px-6 py-3 font-bold text-[#2C2C2C] shadow-lg transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#D4A574]">
              Elegir diseño
            </a>
          </div>
        </div>
      </section>

      <section id="productos" className="bg-white/55 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionLabel>Apartado exclusivo de productos</SectionLabel>
            <h2 className="font-serif text-4xl font-bold tracking-tight text-[#2C2C2C] sm:text-5xl">Solo 3 boxes. Cada diseño cuenta.</h2>
            
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {products.map((product) => {
              const activeIndex = selectedDesignIndex[product.id] || 0;
              const activeDesign = product.designs[activeIndex];
              const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

              return (
                <article key={product.id} className="group overflow-hidden rounded-[2rem] border border-black/5 bg-white p-4 shadow-md shadow-[#2C2C2C]/5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#C17A8C]/20">
                  <div className="relative overflow-hidden rounded-[1.5rem] bg-[#F8E8EE]">
                    <img src={activeDesign.image} alt={activeDesign.label} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
                    <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#8F5363] shadow-sm">-{discount}%</div>
                    <div className="absolute right-4 top-4 rounded-full bg-[#2C2C2C] px-3 py-1 text-xs font-bold text-white shadow-sm">Oferta</div>
                    <button
                      onClick={() => selectDesign(product.id, activeIndex - 1)}
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#2C2C2C] shadow-lg transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#D4A574]"
                      aria-label={`Ver diseño anterior de ${product.name}`}
                    >
                      ‹
                    </button>
                    <button
                      onClick={() => selectDesign(product.id, activeIndex + 1)}
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#2C2C2C] shadow-lg transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#D4A574]"
                      aria-label={`Ver siguiente diseño de ${product.name}`}
                    >
                      ›
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-2">
                    {product.designs.map((design, index) => (
                      <button
                        key={design.label}
                        onClick={() => selectDesign(product.id, index)}
                        className={`h-2.5 rounded-full transition-all ${index === activeIndex ? "w-8 bg-[#C17A8C]" : "w-2.5 bg-[#E9C7D0] hover:bg-[#C17A8C]/60"}`}
                        aria-label={`Seleccionar ${design.short}`}
                      />
                    ))}
                  </div>

                  <div className="p-2 pt-5">
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-3xl font-bold leading-tight text-[#2C2C2C]">{product.name}</h3>
                        <p className="text-sm font-semibold text-[#5E8B7E]">{product.subtitle}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-[#2C2C2C]/40 line-through">{formatPrice(product.oldPrice)}</p>
                        <p className="text-3xl font-bold text-[#B9844D]">{formatPrice(product.price)}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#2C2C2C]/65">{product.description}</p>
                    <p className="mt-3 rounded-2xl bg-[#FDF8F5] p-3 text-xs font-medium leading-5 text-[#2C2C2C]/65">Incluye: {product.includes}</p>

                    <div className="mt-4 rounded-2xl border border-[#C17A8C]/20 bg-[#F8E8EE]/60 p-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#8F5363]">Diseño elegido</p>
                      <p className="mt-1 text-sm font-bold text-[#2C2C2C]">{activeDesign.label}</p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {product.designs.map((design, index) => (
                        <button
                          key={design.label}
                          onClick={() => selectDesign(product.id, index)}
                          className={`rounded-full px-3 py-2 text-xs font-bold transition focus:outline-none focus:ring-2 focus:ring-[#D4A574] ${index === activeIndex ? "bg-[#2C2C2C] text-white" : "bg-[#F8E8EE] text-[#8F5363] hover:bg-[#EFD5DE]"}`}
                        >
                          {design.short}
                        </button>
                      ))}
                    </div>

                    <button onClick={() => addToCart(product)} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-[#C17A8C] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[#C17A8C]/20 transition hover:scale-[1.02] hover:bg-[#AD6879] focus:outline-none focus:ring-2 focus:ring-[#D4A574] focus:ring-offset-2">
                      Añadir este diseño
                      <Icon name="bag" className="ml-2 h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="personalizar" className="relative py-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_15%,rgba(216,191,216,.35),transparent_24%),radial-gradient(circle_at_20%_85%,rgba(94,139,126,.18),transparent_26%)]" />
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.95fr_1.05fr] lg:px-8">
          <div className="rounded-[2rem] bg-white/75 p-6 shadow-xl backdrop-blur lg:p-8">
            <SectionLabel>Personalización de tarjeta</SectionLabel>
            <h2 className="font-serif text-4xl font-bold text-[#2C2C2C] sm:text-5xl">El modelo ahora cambia la vista previa.</h2>
            <p className="mt-4 text-lg leading-8 text-[#2C2C2C]/65">
              La tarjeta se imprimirá en formato horizontal de 8.5 × 5.5 cm sobre papel tipo hilo. Elige un modelo y mira cómo cambia el diseño.
            </p>

            <form className="mt-8 grid gap-5" onSubmit={(event) => event.preventDefault()}>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
                  Para
                  <input value={recipientName} onChange={(event) => setRecipientName(event.target.value)} className="h-12 rounded-2xl border border-black/10 bg-[#FDF8F5] px-4 outline-none focus:border-[#D4A574] focus:ring-4 focus:ring-[#D4A574]/20" placeholder="Mamá" />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
                  De
                  <input value={senderName} onChange={(event) => setSenderName(event.target.value)} className="h-12 rounded-2xl border border-black/10 bg-[#FDF8F5] px-4 outline-none focus:border-[#D4A574] focus:ring-4 focus:ring-[#D4A574]/20" placeholder="Con amor" />
                </label>
              </div>

              <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
                Dedicatoria
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  maxLength={150}
                  rows={4}
                  className="min-h-28 rounded-2xl border border-black/10 bg-[#FDF8F5] px-4 py-3 font-normal leading-6 outline-none transition focus:border-[#D4A574] focus:ring-4 focus:ring-[#D4A574]/20"
                  placeholder="Escribe un mensaje cálido y personal"
                />
                <span className="text-xs font-medium text-[#5E8B7E]">{message.length}/150 caracteres. Esta dedicatoria se enviará por WhatsApp junto al pedido.</span>
              </label>

              <div>
                <p className="mb-3 text-sm font-semibold text-[#2C2C2C]">Modelo de tarjeta</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {cardModels.map((model) => (
                    <button
                      type="button"
                      key={model.id}
                      onClick={() => setSelectedCardModelId(model.id)}
                      className={`rounded-2xl border p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-[#D4A574] ${selectedCardModelId === model.id ? "border-[#C17A8C] bg-[#F8E8EE] shadow-md" : "border-black/10 bg-white hover:bg-[#FDF8F5]"}`}
                    >
                      <span className="text-lg">{model.corner}</span>
                      <span className="ml-2 text-sm font-bold text-[#2C2C2C]">{model.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
                Fecha u ocasión
                <input value={deliveryDate} onChange={(event) => setDeliveryDate(event.target.value)} className="h-12 rounded-2xl border border-black/10 bg-[#FDF8F5] px-4 outline-none focus:border-[#D4A574] focus:ring-4 focus:ring-[#D4A574]/20" placeholder="Día de la Madre" />
              </label>
            </form>
          </div>

          <div className="rounded-[2rem] bg-[#2C2C2C] p-4 text-white shadow-2xl lg:p-6">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-[#F8E8EE] via-[#FDF8F5] to-[#EAF3EF] p-5 text-[#2C2C2C]">
              <div className="mb-5 flex items-center justify-between gap-3">
                <Pill className="bg-white">Preview: {selectedCardModel.name}</Pill>
                <Pill className="bg-white">8.5 × 5.5 cm</Pill>
              </div>
              <div className="mx-auto max-w-xl rounded-[1.75rem] bg-white/70 p-5 shadow-inner">
                <div
                  className="paper-thread relative overflow-hidden rounded-[1.25rem] p-6 shadow-xl transition-all duration-300"
                  style={{
                    aspectRatio: "8.5 / 5.5",
                    backgroundColor: selectedCardModel.bg,
                    backgroundImage: selectedCardModel.pattern,
                    border: `2px solid ${selectedCardModel.border}`,
                  }}
                >
                  <div className="absolute left-4 top-3 text-4xl opacity-30" style={{ color: selectedCardModel.accent }}>{selectedCardModel.corner}</div>
                  <div className="absolute bottom-3 right-4 text-4xl opacity-30" style={{ color: selectedCardModel.accent }}>{selectedCardModel.corner}</div>
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.28em]" style={{ color: selectedCardModel.accent }}>Mariabakery</p>
                        <h3 className="mt-2 font-serif text-2xl font-bold text-[#2C2C2C]">Para {recipientName || "Mamá"}</h3>
                      </div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg" style={{ backgroundColor: selectedCardModel.accent }}>
                        <Icon name="heart" filled className="h-6 w-6" />
                      </div>
                    </div>
                    <p className="my-4 font-serif text-2xl leading-tight text-[#2C2C2C]">“{message || "Tu dedicatoria aparecerá aquí"}”</p>
                    <div className="flex items-end justify-between gap-3">
                      <p className="text-sm font-semibold text-[#5E8B7E]">{deliveryDate || "Día de la Madre"}</p>
                      <p className="text-right font-serif text-lg font-bold" style={{ color: selectedCardModel.accent }}>{senderName || "Con amor"}</p>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-center text-xs font-semibold text-[#2C2C2C]/55">Simulación proporcional · Papel tipo hilo · 8.5 × 5.5 cm</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="delivery" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-[#C17A8C]/15 bg-gradient-to-br from-white via-[#FDF8F5] to-[#F8E8EE] p-6 shadow-xl lg:p-10">
          <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#D4A574]/20 blur-2xl" />
          <div className="absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-[#C17A8C]/20 blur-2xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_.75fr]">
            <div>
              <SectionLabel>Delivery</SectionLabel>
              <h2 className="font-serif text-4xl font-bold text-[#2C2C2C] sm:text-5xl">Consulta el precio de envío antes de confirmar.</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[#2C2C2C]/65">
                El costo del delivery no está incluido en el total de los boxes, porque varía según distrito, dirección y horario de entrega. Al enviar tu pedido por WhatsApp, Mariabakery confirmará la disponibilidad y el monto exacto del envío.
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-white/85 p-5 shadow-lg backdrop-blur">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8E8EE] text-[#C17A8C]">
                  <Icon name="truck" className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#2C2C2C]">Delivery a consultar</p>
                  <p className="text-sm text-[#2C2C2C]/55">Se calcula por zona y horario.</p>
                </div>
              </div>
              <div className="mt-5 rounded-2xl border border-dashed border-[#D4A574]/50 bg-[#FFF9ED] p-4 text-sm leading-6 text-[#2C2C2C]/70">
                Tip: incluye tu residencia de referencia al escribir por WhatsApp para recibir una cotización más rápida.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pedido" className="bg-[#2C2C2C] py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_.85fr] lg:px-8">
          <div>
            <SectionLabel>Pedido por WhatsApp</SectionLabel>
            <h2 className="font-serif text-4xl font-bold sm:text-5xl">Mira tu pedido.</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/65">
              Al comprar, se abrirá WhatsApp con tus productos y total a pagar.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-white/50">Productos</p>
                <p className="mt-1 text-3xl font-bold">{cartCount}</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-white/50">Ahorras</p>
                <p className="mt-1 text-3xl font-bold text-[#D4A574]">{formatPrice(savings)}</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-white/50">Total</p>
                <p className="mt-1 text-3xl font-bold">{formatPrice(total)}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-white p-5 text-[#2C2C2C] shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <p className="font-serif text-2xl font-bold">Resumen del pedido</p>
              <Pill className="bg-[#F8E8EE]">WhatsApp</Pill>
            </div>

            {cart.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#C17A8C]/40 bg-[#FDF8F5] p-6 text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#F8E8EE] text-[#C17A8C]"><Icon name="bag" className="h-7 w-7" /></div>
                <p className="font-bold">Tu carrito está vacío</p>
                <p className="mt-2 text-sm text-[#2C2C2C]/60">Elige un box y un diseño para generar el mensaje automático de WhatsApp.</p>
              </div>
            ) : (
              <div className="max-h-[420px] space-y-3 overflow-auto pr-1">
                {cart.map((item) => (
                  <div key={item.key} className="rounded-2xl bg-[#FDF8F5] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold">{item.name}</p>
                        <p className="text-sm text-[#2C2C2C]/55">{item.design}</p>
                        <p className="mt-1 text-sm"><span className="text-[#2C2C2C]/40 line-through">{formatPrice(item.oldPrice)}</span> <span className="font-bold text-[#B9844D]">{formatPrice(item.price)}</span></p>
                      </div>
                      <div className="flex items-center gap-2 rounded-full bg-white p-1 shadow-sm">
                        <button onClick={() => updateQuantity(item.key, -1)} aria-label={`Disminuir ${item.name}`} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8E8EE] text-[#8F5363]"><Icon name="minus" className="h-4 w-4" /></button>
                        <span className="min-w-6 text-center text-sm font-bold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.key, 1)} aria-label={`Aumentar ${item.name}`} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2C2C2C] text-white"><Icon name="plus" className="h-4 w-4" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5 space-y-2 rounded-2xl bg-[#FDF8F5] p-4 text-sm">
              <div className="flex justify-between"><span>Subtotal sin descuento</span><span className="line-through text-[#2C2C2C]/50">{formatPrice(subtotalBeforeDiscount)}</span></div>
              <div className="flex justify-between"><span>Descuento Día de la Madre</span><span className="font-bold text-[#5E8B7E]">-{formatPrice(savings)}</span></div>
              <div className="flex justify-between border-t border-black/10 pt-2 text-lg font-bold"><span>Total</span><span>{formatPrice(total)}</span></div>
            </div>

            <button
              onClick={openWhatsAppCheckout}
              disabled={!cart.length}
              className="mt-5 inline-flex w-full min-h-14 items-center justify-center rounded-2xl bg-[#25D366] px-6 py-4 font-bold text-white shadow-lg transition hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-[#D4A574] focus:ring-offset-4 disabled:cursor-not-allowed disabled:bg-[#A7A7A7] disabled:hover:scale-100"
            >
              Comprar por WhatsApp
              <Icon name="whatsapp" className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <div className="fixed bottom-4 left-1/2 z-50 grid w-[calc(100%-2rem)] max-w-md -translate-x-1/2 grid-cols-3 gap-2 rounded-[1.5rem] bg-[#2C2C2C]/92 p-2 text-white shadow-2xl backdrop-blur lg:hidden" aria-label="Navegación móvil rápida">
        {[["sparkle", "Productos", "#productos"], ["card", "Tarjeta", "#personalizar"], ["bag", `Pedido ${cartCount}`, "#pedido"]].map(([icon, label, href]) => (
          <a key={label} href={href} className="flex min-h-14 flex-col items-center justify-center rounded-2xl text-xs font-semibold transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#D4A574]">
            <Icon name={icon} className="mb-1 h-5 w-5" />
            {label}
          </a>
        ))}
      </div>

      {toast && (
        <div className="animate-toast-in fixed right-4 top-24 z-[90] rounded-2xl bg-[#2C2C2C] px-5 py-4 text-white shadow-2xl" role="status">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5E8B7E]"><Icon name="check" className="h-5 w-5" /></span>
            <div>
              <p className="font-bold">Diseño añadido</p>
              <p className="text-sm text-white/65">Se guardó el box con su diseño elegido.</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
