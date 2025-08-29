import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Cpu,
  Smartphone,
  Headphones,
  Monitor,
  Search,
  ChevronDown,
  Trash2,
  X,
  Plus,
  Minus,
  Filter,
  Star,
  Truck,
  ShieldCheck,
  CreditCard,
  Info,
} from "lucide-react";
import {
  Button,
  Input,
  Badge,
  Separator,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  Label,
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
  Slider,
  ScrollArea,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui";

// -- UTILITAS --
const formatIDR = (n) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

const CATEGORIES = [
  { id: "all", name: "Semua" },
  { id: "smartphone", name: "Smartphone", icon: Smartphone },
  { id: "laptop", name: "Laptop", icon: Cpu },
  { id: "audio", name: "Audio", icon: Headphones },
  { id: "monitor", name: "Monitor", icon: Monitor },
];

const MOCK_PRODUCTS = [
  {
    id: "p01",
    name: "Smartphone Andromeda X1 8/256GB",
    price: 3499000,
    category: "smartphone",
    rating: 4.7,
    sold: 1210,
    stock: 24,
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop",
    ],
    specs: ["AMOLED 120Hz", "Snap 7s Gen 2", "5000mAh", "NFC"],
    desc: "Performa kencang, layar halus, baterai tahan lama. Cocok untuk kerja & gaming.",
  },
  {
    id: "p02",
    name: "Laptop Orion Pro 14"",
    price: 11499000,
    category: "laptop",
    rating: 4.6,
    sold: 530,
    stock: 12,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
    ],
    specs: ["Intel i7 13th", "16GB RAM", "512GB SSD", "2.2K IPS"],
    desc: "Tipis dan ringan untuk produktivitas harian dengan daya tahan baterai seharian.",
  },
  {
    id: "p03",
    name: "Headset Nimbus ANC",
    price: 1299000,
    category: "audio",
    rating: 4.4,
    sold: 890,
    stock: 64,
    images: [
      "https://images.unsplash.com/photo-1518449073235-220f5f8e69d7?q=80&w=1200&auto=format&fit=crop",
    ],
    specs: ["Active Noise Cancelling", "40mm Driver", "Bluetooth 5.3", "35h"],
    desc: "Audio jernih dan bass mantap, nyaman dipakai lama.",
  },
  {
    id: "p04",
    name: "Monitor Pulsar 27" 165Hz",
    price: 2999000,
    category: "monitor",
    rating: 4.5,
    sold: 310,
    stock: 18,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
    ],
    specs: ["IPS 2K 165Hz", "99% sRGB", "HDR10", "Height Adjust"],
    desc: "Visual tajam dan mulus untuk gaming maupun desain.",
  },
  {
    id: "p05",
    name: "TWS Pixel Buds S",
    price: 799000,
    category: "audio",
    rating: 4.3,
    sold: 1450,
    stock: 100,
    images: [
      "https://images.unsplash.com/photo-1585386959984-a41552231683?q=80&w=1200&auto=format&fit=crop",
    ],
    specs: ["ANC", "Low Latency", "Qi Wireless", "IPX4"],
    desc: "Ringkas, ringan, dan baterai tahan hingga 28 jam.",
  },
];

export default function KiosElektronikApp() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("popular");
  const [range, setRange] = useState([0, 15000000]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [cart, setCart] = useState({}); // { id: {qty, product} }

  const products = useMemo(() => {
    let list = [...MOCK_PRODUCTS];
    if (cat !== "all") list = list.filter((p) => p.category === cat);
    if (query) list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    list = list.filter((p) => p.price >= range[0] && p.price <= range[1]);
    if (sort === "popular") list.sort((a, b) => b.sold - a.sold);
    if (sort === "priceAsc") list.sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [query, cat, sort, range]);

  const cartItems = Object.values(cart);
  const cartCount = cartItems.reduce((s, it) => s + it.qty, 0);
  const cartTotal = cartItems.reduce((s, it) => s + it.qty * it.product.price, 0);

  const addToCart = (p, qty = 1) => {
    setCart((c) => {
      const ex = c[p.id];
      const nqty = Math.min((ex?.qty || 0) + qty, p.stock);
      return { ...c, [p.id]: { qty: nqty, product: p } };
    });
  };
  const updateQty = (id, qty) => setCart((c) => ({ ...c, [id]: { ...c[id], qty: Math.max(1, Math.min(qty, c[id].product.stock)) } }));
  const removeItem = (id) => setCart((c) => { const n = { ...c }; delete n[id]; return n; });
  const clearCart = () => setCart({});

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="max-w-7xl mx-auto px-4 md:px-8 pb-28">
        <Hero />

        <section className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="lg:col-span-1">
            <FilterPanel
              cat={cat}
              setCat={setCat}
              range={range}
              setRange={setRange}
              sort={sort}
              setSort={setSort}
              query={query}
              setQuery={setQuery}
            />
          </aside>
          <div className="lg:col-span-3">
            <ProductGrid products={products} onOpenDetail={setDetail} onAddToCart={addToCart} />
          </div>
        </section>

        <Benefits />
      </main>

      {/* KERANJANG */}
      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent side="right" className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>Keranjang Belanja ({cartCount})</SheetTitle>
          </SheetHeader>
          <div className="mt-4 flex flex-col gap-4 h-[80vh]">
            <ScrollArea className="flex-1 pr-2">
              {cartItems.length === 0 ? (
                <EmptyState icon={ShoppingCart} title="Keranjang kosong" subtitle="Yuk belanja dulu!" />
              ) : (
                <div className="space-y-4">
                  {cartItems.map(({ product, qty }) => (
                    <CartRow key={product.id} product={product} qty={qty} onQty={(q) => updateQty(product.id, q)} onRemove={() => removeItem(product.id)} />
                  ))}
                </div>
              )}
            </ScrollArea>
            <Separator />
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Total</span>
                <span className="font-semibold">{formatIDR(cartTotal)}</span>
              </div>
              <Button className="w-full h-12 text-base" disabled={cartItems.length===0}>
                <CreditCard className="w-4 h-4 mr-2" /> Checkout Sekarang
              </Button>
              <Button variant="secondary" className="w-full" onClick={clearCart} disabled={cartItems.length===0}>
                Bersihkan Keranjang
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* DETAIL PRODUK */}
      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="max-w-3xl">
          {detail && (
            <>
              <DialogHeader>
                <DialogTitle>{detail.name}</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="aspect-square overflow-hidden rounded-2xl">
                  <img src={detail.images[0]} alt={detail.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{CATEGORIES.find(c=>c.id===detail.category)?.name}</Badge>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm">{detail.rating}</span>
                    </div>
                    <span className="text-sm text-slate-500">{detail.sold} terjual</span>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{formatIDR(detail.price)}</div>
                    <div className="text-sm text-slate-500">Stok: {detail.stock}</div>
                  </div>
                  <p className="text-sm leading-relaxed">{detail.desc}</p>
                  <ul className="text-sm grid grid-cols-2 gap-2">
                    {detail.specs.map((s, i) => (
                      <li key={i} className="bg-slate-50 rounded-xl px-3 py-2 border">• {s}</li>
                    ))}
                  </ul>
                  <div className="flex gap-3 pt-2">
                    <Button className="flex-1" onClick={() => addToCart(detail)}>
                      <ShoppingCart className="w-4 h-4 mr-2" /> Tambah ke Keranjang
                    </Button>
                    <Button variant="secondary" className="flex-1" onClick={() => { addToCart(detail); setCartOpen(true); }}>
                      Beli Sekarang
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}

function Header({ cartCount, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold">KE</div>
          <div>
            <div className="font-semibold leading-tight">Kios Elektronik</div>
            <div className="text-[11px] text-slate-500 -mt-0.5">Elektronik • Gadget • Aksesoris</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <Input placeholder="Cari produk…" className="w-[360px]" onChange={()=>{}} />
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" className="relative" onClick={onOpenCart}>
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] bg-rose-600 text-white rounded-full px-1.5 py-0.5">
                {cartCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="mt-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-slate-900 to-slate-700 text-white rounded-3xl overflow-hidden"
      >
        <div className="grid md:grid-cols-2">
          <div className="p-8 md:p-12">
            <Badge className="mb-3 w-fit" variant="secondary">
              Diskon Musim Kemerdekaan 🇮🇩
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              Belanja Elektronik Original, Garansi Resmi, Harga Bersahabat.
            </h1>
            <p className="mt-3 text-white/80">
              Nikmati gratis ongkir, tukar tambah, dan layanan 7-hari retur tanpa ribet.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg">Belanja Sekarang</Button>
              <Button variant="secondary" size="lg">Lihat Promo</Button>
            </div>
            <div className="mt-6 flex items-center gap-6 text-white/80 text-sm">
              <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> Garansi Resmi</div>
              <div className="flex items-center gap-2"><Truck className="w-4 h-4"/> Pengiriman Cepat</div>
              <div className="flex items-center gap-2"><CreditCard className="w-4 h-4"/> Cicilan 0%</div>
            </div>
          </div>
          <div className="relative min-h-[260px]">
            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400&auto=format&fit=crop" alt="Gadget" className="absolute inset-0 w-full h-full object-cover opacity-90"/>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function FilterPanel({ cat, setCat, range, setRange, sort, setSort, query, setQuery }) {
  return (
    <Card className="sticky top-20 rounded-3xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Filter className="w-4 h-4"/> Filter</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Cari</Label>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Cari produk…" className="pl-9"/>
          </div>
        </div>
        <div className="space-y-3">
          <Label>Kategori</Label>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((c) => (
              <Button key={c.id} variant={cat===c.id?"default":"outline"} className="justify-start" onClick={()=>setCat(c.id)}>
                {c.icon && <c.icon className="w-4 h-4 mr-2"/>}
                {c.name}
              </Button>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <Label>Rentang Harga</Label>
          <div className="px-1">
            <Slider value={range} onValueChange={setRange} min={0} max={15000000} step={100000} />
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>{formatIDR(range[0])}</span>
              <span>{formatIDR(range[1])}</span>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <Label>Urutkan</Label>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Paling Laris</SelectItem>
              <SelectItem value="rating">Rating Tertinggi</SelectItem>
              <SelectItem value="priceAsc">Harga Termurah</SelectItem>
              <SelectItem value="priceDesc">Harga Termahal</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}

function ProductGrid({ products, onOpenDetail, onAddToCart }) {
  if (products.length === 0) return (
    <Card className="rounded-3xl">
      <CardContent className="p-10">
        <EmptyState title="Tidak ada produk" subtitle="Coba ganti filter atau kata kunci." />
      </CardContent>
    </Card>
  );

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {products.map((p) => (
        <ProductCard key={p.id} p={p} onOpenDetail={()=>onOpenDetail(p)} onAddToCart={()=>onAddToCart(p)} />
      ))}
    </div>
  );
}

function ProductCard({ p, onOpenDetail, onAddToCart }) {
  return (
    <motion.div layout initial={{opacity:0, y:8}} animate={{opacity:1, y:0}}>
      <Card className="rounded-3xl overflow-hidden hover:shadow-lg transition">
        <div className="aspect-square overflow-hidden">
          <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
        </div>
        <CardContent className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm text-slate-500">{CATEGORIES.find(c=>c.id===p.category)?.name}</div>
              <h3 className="font-semibold leading-snug line-clamp-2">{p.name}</h3>
            </div>
            <Badge variant="secondary" className="shrink-0">{p.rating}★</Badge>
          </div>
          <div className="font-bold text-lg">{formatIDR(p.price)}</div>
          <div className="flex gap-2">
            <Button className="flex-1" onClick={onAddToCart}><ShoppingCart className="w-4 h-4 mr-2"/>Tambah</Button>
            <Button variant="secondary" onClick={onOpenDetail}>Detail</Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function CartRow({ product, qty, onQty, onRemove }) {
  return (
    <div className="flex gap-3 items-center">
      <div className="w-20 h-20 rounded-xl overflow-hidden">
        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium truncate">{product.name}</div>
        <div className="text-sm text-slate-500">{formatIDR(product.price)}</div>
        <div className="mt-2 flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={()=>onQty(Math.max(1, qty-1))}><Minus className="w-4 h-4"/></Button>
          <div className="w-10 text-center">{qty}</div>
          <Button variant="outline" size="icon" onClick={()=>onQty(qty+1)}><Plus className="w-4 h-4"/></Button>
        </div>
      </div>
      <div className="text-right">
        <div className="font-semibold">{formatIDR(product.price * qty)}</div>
        <Button variant="ghost" size="icon" onClick={onRemove}><Trash2 className="w-4 h-4"/></Button>
      </div>
    </div>
  );
}

function Benefits() {
  return (
    <section className="mt-12 grid md:grid-cols-3 gap-4">
      <Card className="rounded-3xl">
        <CardContent className="p-6 flex items-start gap-4">
          <ShieldCheck className="w-6 h-6"/>
          <div>
            <div className="font-semibold">Garansi Resmi Indonesia</div>
            <p className="text-sm text-slate-500">Semua produk bergaransi & 100% original.</p>
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl">
        <CardContent className="p-6 flex items-start gap-4">
          <Truck className="w-6 h-6"/>
          <div>
            <div className="font-semibold">Pengiriman Kilat</div>
            <p className="text-sm text-slate-500">Same-day untuk area tertentu, reguler seluruh Indonesia.</p>
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl">
        <CardContent className="p-6 flex items-start gap-4">
          <CreditCard className="w-6 h-6"/>
          <div>
            <div className="font-semibold">Cicilan 0% & COD</div>
            <p className="text-sm text-slate-500">Beragam metode pembayaran: VA, e-wallet, kartu, COD.</p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 text-sm text-slate-600">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="font-semibold text-slate-800">Kios Elektronik</div>
            <div className="text-xs">© {new Date().getFullYear()} Kios Elektronik. All rights reserved.</div>
          </div>
          <div className="flex gap-6">
            <a className="hover:underline" href="#">Kebijakan Privasi</a>
            <a className="hover:underline" href="#">Syarat & Ketentuan</a>
            <a className="hover:underline" href="#">Bantuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function EmptyState({ icon: Icon = Info, title = "Tidak ada data", subtitle = "", action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10">
      <Icon className="w-10 h-10 mb-3" />
      <div className="font-semibold">{title}</div>
      {subtitle && <div className="text-sm text-slate-500 mt-1">{subtitle}</div>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
