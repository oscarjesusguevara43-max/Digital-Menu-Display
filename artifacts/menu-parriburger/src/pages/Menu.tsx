import { QRCodeSVG } from "qrcode.react";

const BASE = import.meta.env.BASE_URL;

const items = {
  burgers: [
    {
      name: "Dark House",
      price: "2.5$",
      desc: "Pan artesanal, doble carne de res a la parrilla, doble queso cheddar, cebolla caramelizada, lechuga, tomate, tostón y salsas de la casa",
      image: null,
      highlight: true,
    },
    {
      name: "Goti Burger",
      price: "2.5$",
      desc: "Pan artesanal, 100gr de milanesa de pollo a la parrilla, aros de cebolla, lechuga, tómate, tostón y salsas de la casa",
      image: null,
      highlight: false,
    },
    {
      name: "Americana",
      price: "3.5$",
      desc: "Pan artesanal, 150gr de carne de res a la parrilla, queso amarillo, tocineta, cebolla caramelizada, lechuga, tómate, tostón y salsas de la casa",
      image: null,
      highlight: true,
    },
    {
      name: "Choriqueso",
      price: "3.5$",
      desc: "Pan artesanal, 150gr de carne de res a la parrilla, chorizo, queso mozzarella, cebolla caramelizada, lechuga, tómate, tostón y salsas de la casa",
      image: null,
      highlight: false,
    },
    {
      name: "Carbonara",
      price: "4$",
      desc: "Pan artesanal, 150gr de pollo a la parrilla, queso amarillo, queso mozzarella, tocineta, lechuga, tómate, tostón y salsas de la casa",
      image: null,
      highlight: true,
    },
    {
      name: "Cheese Bacon",
      price: "4$",
      desc: "Pan artesanal, 200gr de carne rellena de queso cheddar, triple tocineta, pepinillos, aros de cebolla, lechuga, tómate y salsa tibia",
      image: null,
      highlight: false,
    },
    {
      name: "Salchipapas",
      price: "4$",
      desc: "Papas fritas con salchicha, pollo a la parrilla, maíz, queso mozzarella, salsa mostaza y salsas de la casa",
      image: `${BASE}images/salchipapas.jpg`,
      highlight: true,
      wide: true,
    },
    {
      name: "Doble Cronch Chicken",
      price: "6$",
      desc: "Pan artesanal, 300gr de pollo crispy, triple queso americano, doble tocineta, aros de cebolla, lechuga y salsas de la casa",
      image: `${BASE}images/doble-cronch.jpg`,
      highlight: false,
      wide: true,
    },
  ],
  sides: [
    { name: "Papas Rústicas", price: "3$" },
    { name: "Refresco 1.5lt", price: "2.5$" },
    { name: "Tequeños", price: "3$" },
  ],
  extras: ["Cerveza", "Sangría", "Postres"],
  combos: [
    {
      name: "Combo Familiar",
      price: "10$",
      desc: "4 Perros Americanos + 1 Pepsi de 1.5lt",
      image: `${BASE}images/combo-familiar.jpg`,
    },
  ],
  drinks: [
    {
      name: "Sangría Especial",
      price: "Ver con el bartender",
      image: `${BASE}images/sangria.jpg`,
    },
  ],
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex items-center justify-center my-6">
      <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
      <span className="relative bg-[#1a0f00] px-6 py-1 font-black uppercase tracking-widest text-white text-sm border border-amber-500 rounded-sm shadow-[0_0_12px_rgba(245,158,11,0.4)]">
        {children}
      </span>
    </div>
  );
}

function BurgerCard({
  name,
  price,
  desc,
  image,
  highlight,
}: (typeof items.burgers)[0]) {
  return (
    <div
      className={`relative rounded-lg overflow-hidden border ${highlight ? "border-red-700" : "border-amber-800/40"} bg-black/40 flex flex-col`}
    >
      {image && (
        <div className="relative h-44 w-full overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        </div>
      )}
      <div className="p-3 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-1">
          <span
            className={`font-black uppercase text-sm tracking-wide ${highlight ? "text-red-400" : "text-amber-400"}`}
          >
            {name}
          </span>
          <span className="font-black text-amber-300 text-base whitespace-nowrap">
            {price}
          </span>
        </div>
        <div className="flex-1 border-t border-dashed border-amber-800/30 pt-1">
          <p className="text-gray-300 text-xs leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function Menu() {
  return (
    <div
      className="min-h-screen w-full"
      style={{
        background:
          "radial-gradient(ellipse at top, #2a1000 0%, #0d0500 50%, #000 100%)",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      <div className="max-w-2xl mx-auto px-4 pb-12">
        {/* Header */}
        <div className="text-center pt-8 pb-2">
          <p className="text-amber-500 tracking-[0.4em] text-xs uppercase font-semibold mb-1">
            Fast Food
          </p>
          <h1
            className="text-white font-black tracking-widest"
            style={{
              fontSize: "clamp(2.8rem, 10vw, 4.5rem)",
              textShadow: "0 2px 20px rgba(245,158,11,0.3)",
              letterSpacing: "0.15em",
            }}
          >
            MENÚ
          </h1>
          <div className="relative flex items-center justify-center gap-3 my-1">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-500" />
            <p className="text-amber-400 tracking-[0.6em] text-base font-bold uppercase">
              ParriBurger
            </p>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-500" />
          </div>
          <div className="flex justify-center gap-1 mt-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <span key={s} className="text-amber-400 text-base">
                ★
              </span>
            ))}
          </div>
        </div>

        {/* Hero image */}
        <div className="relative mt-4 mb-2 rounded-xl overflow-hidden h-52 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
          <img
            src={`${BASE}images/cronch-chicken.jpg`}
            alt="ParriBurger"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
          <div className="absolute bottom-3 left-4">
            <span className="text-white font-black text-2xl tracking-wide drop-shadow-lg">
              Art Food!!
            </span>
          </div>
          <div className="absolute top-3 right-3 bg-amber-500 rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
            <div className="text-center">
              <p className="text-black font-black text-lg leading-none">25%</p>
              <p className="text-black font-bold text-xs">OFF</p>
            </div>
          </div>
        </div>

        {/* Burgers Section */}
        <SectionTitle>🍔 Hamburguesas</SectionTitle>

        <div className="grid grid-cols-2 gap-3">
          {items.burgers.slice(0, 6).map((b) => (
            <BurgerCard key={b.name} {...b} />
          ))}
        </div>

        {/* Wide items */}
        <div className="mt-3 grid grid-cols-1 gap-3">
          {items.burgers.slice(6).map((b) => (
            <div
              key={b.name}
              className={`relative rounded-lg overflow-hidden border ${b.highlight ? "border-red-700" : "border-amber-800/40"} bg-black/40 flex flex-row`}
            >
              {b.image && (
                <div className="relative w-36 min-w-[9rem] overflow-hidden">
                  <img
                    src={b.image}
                    alt={b.name}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/40" />
                </div>
              )}
              <div className="p-3 flex flex-col justify-center flex-1">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span
                    className={`font-black uppercase text-sm tracking-wide ${b.highlight ? "text-red-400" : "text-amber-400"}`}
                  >
                    {b.name}
                  </span>
                  <span className="font-black text-amber-300 text-base whitespace-nowrap">
                    {b.price}
                  </span>
                </div>
                <div className="border-t border-dashed border-amber-800/30 pt-1">
                  <p className="text-gray-300 text-xs leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sides */}
        <SectionTitle>🍟 Acompañantes</SectionTitle>
        <div className="grid grid-cols-3 gap-2 mb-2">
          {items.sides.map((s) => (
            <div
              key={s.name}
              className="rounded-lg border border-amber-800/40 bg-black/40 p-3 text-center"
            >
              <p className="text-amber-400 font-bold text-xs uppercase tracking-wide">
                {s.name}
              </p>
              <div className="border-t border-dashed border-amber-800/30 my-1" />
              <p className="text-amber-300 font-black text-base">{s.price}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-amber-800/30 bg-black/30 p-3">
          <span className="text-amber-500 font-bold text-sm">También:</span>
          {items.extras.map((e) => (
            <span
              key={e}
              className="text-amber-300 text-sm font-semibold tracking-wide"
            >
              {e}
            </span>
          ))}
        </div>

        {/* Drinks */}
        <SectionTitle>🥤 Bebidas</SectionTitle>
        <div className="relative rounded-xl overflow-hidden h-48 mb-3 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
          <img
            src={`${BASE}images/sangria.jpg`}
            alt="Sangría"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-3 left-4">
            <p className="text-white font-black text-xl tracking-wide">
              Sangría Especial
            </p>
            <p className="text-amber-300 text-sm">
              Cerveza • Sangría • Postres
            </p>
          </div>
        </div>

        {/* Combo Familiar */}
        <SectionTitle>🎉 Combo Familiar</SectionTitle>
        <div className="relative rounded-xl overflow-hidden shadow-[0_0_25px_rgba(245,158,11,0.2)]">
          <img
            src={`${BASE}images/combo-familiar.jpg`}
            alt="Combo Familiar"
            className="w-full h-56 object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-white font-black text-2xl tracking-wide">
              Combo Familiar
            </p>
            <p className="text-gray-300 text-sm">
              4 Perros Americanos + 1 Pepsi de 1.5lt
            </p>
          </div>
          <div className="absolute top-3 right-3 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.6)]" style={{width: 72, height: 72, background: 'radial-gradient(circle at 40% 35%, #fbbf24, #d97706)', borderRadius: '50%', border: '3px solid #fef3c7'}}>
            <div className="text-center leading-none">
              <p className="text-black font-black text-2xl">10$</p>
            </div>
          </div>
        </div>

        {/* QR Code */}
        <div className="mt-8 rounded-xl border border-amber-700/40 bg-black/50 p-6 flex flex-col items-center gap-4">
          <p className="text-amber-400 font-black uppercase tracking-widest text-sm">
            ¡Comparte nuestro menú!
          </p>
          <div className="p-3 bg-white rounded-xl shadow-[0_0_25px_rgba(245,158,11,0.4)]">
            <QRCodeSVG
              value={window.location.origin}
              size={160}
              bgColor="#ffffff"
              fgColor="#1a0a00"
              level="M"
            />
          </div>
          <p className="text-gray-400 text-xs text-center">
            Escanea el QR para ver el menú digital
          </p>
        </div>

        {/* Footer - Contact */}
        <div className="mt-4 rounded-xl border border-amber-800/30 bg-black/40 p-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-xl">📱</span>
              <div>
                <p className="text-white font-bold text-sm">0412-0214999</p>
                <p className="text-white font-bold text-sm">0412-0515070</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-pink-400 text-xl">📸</span>
              <p className="text-white font-bold text-sm">@ParriBurgerSF</p>
            </div>
            <div className="flex items-center gap-2 bg-amber-500 rounded-lg px-4 py-2">
              <span className="text-black text-xl">🛵</span>
              <p className="text-black font-black text-sm tracking-widest">
                DELIVERY
              </p>
            </div>
          </div>
        </div>

        <p className="text-center text-amber-900/60 text-xs mt-6 tracking-widest uppercase">
          ParriBurger · Art Food!!
        </p>
      </div>
    </div>
  );
}
