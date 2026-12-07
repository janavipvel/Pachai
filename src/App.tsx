import { useState } from "react";
import heroImage from "./assets/tamil-cafe-hero.png";

type MenuItem = {
  name: string;
  tamil?: string;
  description: string;
  price: number;
  tag?: string;
  veg?: boolean;
};

const menu: Record<string, MenuItem[]> = {
  "காலை உணவு · Breakfast": [
    { name: "Mallipoo Idli", tamil: "மல்லிப்பூ இட்லி", description: "Cloud-soft idlis, stone-ground batter, sambar & three chutneys", price: 95, tag: "House favourite", veg: true },
    { name: "Ghee Podi Idli", tamil: "நெய் பொடி இட்லி", description: "Mini idlis tossed in sesame podi and A2 cow ghee", price: 145, veg: true },
    { name: "Ven Pongal", tamil: "வெண் பொங்கல்", description: "Pepper, cumin, cashew, ghee; served with kathirikkai gothsu", price: 135, tag: "Comfort bowl", veg: true },
    { name: "Poori Masala", tamil: "பூரி மசாலா", description: "Three puffed pooris with Kongu-style potato masala", price: 125, veg: true },
    { name: "Idiyappam & Coconut Milk", tamil: "இடியாப்பம்", description: "Five rice hoppers, lightly sweetened coconut milk & kurma", price: 155, veg: true },
    { name: "Kuzhi Paniyaram", tamil: "குழிப் பணியாரம்", description: "Crisp-edged fermented rice dumplings, kara chutney", price: 145, veg: true },
  ],
  "தோசை · Dosa": [
    { name: "Kal Dosa", tamil: "கல் தோசை", description: "Two pillowy griddle dosas with vegetable kurma", price: 135, veg: true },
    { name: "Ghee Roast", tamil: "நெய் ரோஸ்ட்", description: "Paper-thin, golden and finished with aromatic ghee", price: 165, tag: "Bestseller", veg: true },
    { name: "Podi Masala Dosa", tamil: "பொடி மசால் தோசை", description: "Gunpowder, spiced potato, sambar & chutney trio", price: 185, veg: true },
    { name: "Karuveppilai Dosa", tamil: "கறிவேப்பிலை தோசை", description: "Curry-leaf podi, shallots and sesame oil", price: 175, tag: "Only here", veg: true },
    { name: "Ragi Dosa", tamil: "கேழ்வரகு தோசை", description: "Finger millet, onion, chilli and coriander", price: 155, veg: true },
    { name: "Mutton Kari Dosa", tamil: "மட்டன் கறி தோசை", description: "Madurai-style thick dosa, peppery minced mutton and egg", price: 295, tag: "Madurai classic" },
  ],
  "சாதம் · Rice & Meals": [
    { name: "Tamil Nadu Mini Meals", tamil: "சிற்றுண்டி சாப்பாடு", description: "Rice, sambar, kara kuzhambu, kootu, poriyal, rasam, curd & appalam", price: 245, tag: "Lunch till 3 pm", veg: true },
    { name: "Full Banana Leaf Meals", tamil: "வாழை இலை சாப்பாடு", description: "Unlimited rice with 12 changing accompaniments and payasam", price: 345, tag: "Weekend ritual", veg: true },
    { name: "Puliyodarai", tamil: "புளியோதரை", description: "Temple-style tamarind rice, peanuts and roasted spice", price: 135, veg: true },
    { name: "Thengai Sadam", tamil: "தேங்காய் சாதம்", description: "Fresh coconut rice, mor milagai and vadagam", price: 135, veg: true },
    { name: "Nattu Kozhi Kuzhambu Rice", tamil: "நாட்டுக்கோழி குழம்பு", description: "Country chicken curry, seeraga samba rice and onion raita", price: 325 },
    { name: "Meen Kuzhambu Rice", tamil: "மீன் குழம்பு சாதம்", description: "Tangy coastal fish curry, steamed rice and cabbage poriyal", price: 345 },
  ],
  "மாலை · Tiffin & Snacks": [
    { name: "Milagai Bajji", tamil: "மிளகாய் பஜ்ஜி", description: "Three chilli fritters, onion filling and coconut chutney", price: 105, veg: true },
    { name: "Medhu Vadai", tamil: "மெது வடை", description: "Two crisp urad dal vadai with sambar and chutney", price: 95, veg: true },
    { name: "Vazhaipoo Vadai", tamil: "வாழைப்பூ வடை", description: "Banana blossom and lentil patties, mint chutney", price: 125, veg: true },
    { name: "Kara Sevai", tamil: "கார சேவை", description: "Rice noodles tossed with lemon, chilli and peanuts", price: 135, veg: true },
    { name: "Kothu Parotta", tamil: "கொத்து பரோட்டா", description: "Flaky parotta, salna, egg and street-style masala", price: 195 },
    { name: "Mushroom Kothu Parotta", tamil: "காளான் கொத்து பரோட்டா", description: "Pepper mushroom, parotta and vegetable salna", price: 185, veg: true },
  ],
  "காபி · Drinks & Sweets": [
    { name: "Degree Filter Coffee", tamil: "டிகிரி காபி", description: "Dark roast peaberry, chicory and farm-fresh milk", price: 75, tag: "Bottomless before 9 am", veg: true },
    { name: "Sukku Malli Coffee", tamil: "சுக்கு மல்லி காபி", description: "Dry ginger, coriander seed, palm jaggery; caffeine-free", price: 65, veg: true },
    { name: "Nannari Sarbath", tamil: "நன்னாரி சர்பத்", description: "House sarsaparilla syrup, lime and soda", price: 95, veg: true },
    { name: "Neer Mor", tamil: "நீர் மோர்", description: "Spiced buttermilk, ginger and curry leaf", price: 65, veg: true },
    { name: "Elaneer Payasam", tamil: "இளநீர் பாயசம்", description: "Tender coconut, reduced milk and cardamom", price: 135, tag: "Must try", veg: true },
    { name: "Karupatti Halwa", tamil: "கருப்பட்டி அல்வா", description: "Palm jaggery, wheat milk, roasted cashew and ghee", price: 145, veg: true },
  ],
};

const tactics = [
  { number: "01", title: "The 8:08 Ritual", copy: "First 25 coffees are ₹50 every weekday. A memorable time builds habit better than a forgettable discount.", metric: "Morning footfall" },
  { number: "02", title: "Banana Leaf Sundays", copy: "A finite, pre-booked communal lunch. Scarcity protects quality while weekly repetition builds a ritual.", metric: "Advance bookings" },
  { number: "03", title: "Neighbour’s Tiffin Club", copy: "Buy 8 breakfasts, the 9th is on us. A physical brass-token card keeps the reward tactile and local.", metric: "Repeat visits" },
  { number: "04", title: "Table-side Stories", copy: "One menu card each week explains an ingredient, farmer or family recipe—content guests naturally photograph.", metric: "Organic shares" },
  { number: "05", title: "The 4–6 Filter", copy: "Coffee plus any evening snack at ₹149 during the quietest hours. It shifts demand instead of discounting peak time.", metric: "Off-peak sales" },
  { number: "06", title: "Office Dabba Drop", copy: "Five rotating lunch plans, ordered by 10:30. Free delivery to one building when six colleagues bundle together.", metric: "Group orders" },
];

function LeafMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-9 w-9">
      <path d="M40 7C20 8 8 18 9 39c16 2 30-9 31-32Z" fill="currentColor" />
      <path d="M11 38c8-12 15-19 27-29M17 28c4 0 8 1 11 3M24 20c0-3 0-6-1-8" fill="none" stroke="#f3e9d3" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState(Object.keys(menu)[0]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f3ead7] text-[#1d3828]">
      <nav className="absolute left-0 right-0 top-0 z-20 mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 text-[#f7efdf] sm:px-10 lg:px-16">
        <a href="#" className="flex items-center gap-3" aria-label="Pachai Café home">
          <LeafMark />
          <div>
            <p className="font-display text-xl leading-none tracking-wide">PACHAI</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.28em] opacity-70">Tamil Café · சென்னை</p>
          </div>
        </a>
        <div className="hidden items-center gap-8 text-xs font-bold uppercase tracking-[0.18em] md:flex">
          <a href="#menu" className="transition-opacity hover:opacity-60">Menu</a>
          <a href="#story" className="transition-opacity hover:opacity-60">Our story</a>
          <a href="#playbook" className="transition-opacity hover:opacity-60">Playbook</a>
        </div>
        <a href="#visit" className="rounded-full border border-[#f7efdf]/50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors hover:bg-[#f7efdf] hover:text-[#1d3828]">
          Find a table
        </a>
      </nav>

      <header className="relative min-h-[760px] bg-[#183d2c] lg:h-[92vh] lg:min-h-[720px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(204,145,63,0.16),transparent_34%)]" />
        <div className="relative mx-auto grid h-full max-w-[1440px] lg:grid-cols-[1.08fr_.92fr]">
          <div className="z-10 flex min-h-[640px] flex-col justify-center px-6 pb-10 pt-32 text-[#f6edda] sm:px-10 lg:px-16 lg:pt-36">
            <p className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#e2a64b]">
              <span className="h-px w-9 bg-[#e2a64b]" /> Rooted in Tamil Nadu · Since 1987
            </p>
            <h1 className="font-display max-w-3xl text-[clamp(4rem,8vw,8.2rem)] leading-[0.78] tracking-[-0.055em]">
              Saapadu<br /><span className="italic text-[#e5b45e]">with soul.</span>
            </h1>
            <p className="mt-9 max-w-lg text-sm leading-7 text-[#e8dfcb]/72 sm:text-base">
              Slow-ground batter, recipes carried across generations, and filter coffee that arrives with a proper metre-high pour.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#menu" className="flex items-center gap-3 rounded-full bg-[#dc9439] px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#183d2c] transition-transform hover:-translate-y-0.5">
                Explore the menu <ArrowIcon />
              </a>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f6edda]/55">Breakfast from 7:00 · Lunch till 3:30</p>
            </div>
          </div>
          <div className="relative h-[420px] sm:h-[500px] lg:h-[550px] lg:self-center">
            <img src={heroImage} alt="Ghee dosa with sambar, chutneys and filter coffee on a banana leaf" className="h-full w-full object-cover object-[center_52%]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#183d2c]/50 via-transparent to-[#183d2c]/35 lg:bg-gradient-to-r lg:from-[#183d2c] lg:via-[#183d2c]/5 lg:to-transparent" />
            <div className="absolute bottom-7 right-7 max-w-[220px] border-l border-[#f7efdf]/50 pl-4 text-[#f7efdf]">
              <p className="font-display text-2xl italic">No shortcuts.</p>
              <p className="mt-1 text-[9px] uppercase leading-4 tracking-[0.17em] opacity-70">Batter rested 10 hours · Chutneys ground every morning</p>
            </div>
          </div>
        </div>
      </header>

      <section id="story" className="border-b border-[#1d3828]/15 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow">Our kitchen philosophy</p>
            <p className="mt-5 max-w-xs text-sm leading-6 text-[#1d3828]/65">Every plate begins close to home—from Thanjavur rice to Pollachi coconuts and Erode turmeric.</p>
          </div>
          <div>
            <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              Food that remembers<br />where it <em className="text-[#b7682c]">came from.</em>
            </h2>
            <div className="mt-10 grid gap-6 border-t border-[#1d3828]/20 pt-6 sm:grid-cols-3">
              {[["10 hr", "Batter fermentation"], ["12 km", "Average farm radius"], ["0", "Premixes in our kitchen"]].map(([big, small]) => (
                <div key={small}>
                  <p className="font-display text-4xl text-[#b7682c]">{big}</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em]">{small}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="bg-[#f7f0e2] px-4 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">All day, every day</p>
              <h2 className="mt-3 font-display text-6xl tracking-[-0.05em] sm:text-8xl">The Menu</h2>
            </div>
            <p className="max-w-xs text-xs leading-5 text-[#1d3828]/55">Prices include all taxes. Ask our team about allergens and today’s market specials.</p>
          </div>

          <div className="hide-scrollbar mt-12 flex gap-2 overflow-x-auto border-b border-[#1d3828]/20 pb-4">
            {Object.keys(menu).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.12em] transition-colors ${activeCategory === category ? "bg-[#1d3828] text-[#f7f0e2]" : "bg-[#eae0cb] hover:bg-[#dfd1b6]"}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-x-14 lg:grid-cols-2">
            {menu[activeCategory].map((item, index) => (
              <article key={item.name} className="group flex min-h-[145px] gap-4 border-b border-[#1d3828]/15 py-6">
                <div className="pt-1 font-display text-xs italic text-[#b7682c]/65">0{index + 1}</div>
                <div className="flex min-w-0 flex-1 justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-2xl tracking-[-0.02em] transition-colors group-hover:text-[#b7682c]">{item.name}</h3>
                      {item.veg && <span title="Vegetarian" className="grid h-3.5 w-3.5 place-items-center border border-[#39753e]"><span className="h-1.5 w-1.5 rounded-full bg-[#39753e]" /></span>}
                    </div>
                    {item.tamil && <p className="mt-0.5 text-[11px] font-semibold text-[#b7682c]">{item.tamil}</p>}
                    <p className="mt-3 max-w-md text-xs leading-5 text-[#1d3828]/58">{item.description}</p>
                    {item.tag && <span className="mt-3 inline-block rounded-sm bg-[#e6d2aa] px-2 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#8a4c22]">{item.tag}</span>}
                  </div>
                  <p className="shrink-0 font-display text-xl">₹{item.price}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 grid overflow-hidden rounded-sm bg-[#d68d36] lg:grid-cols-[1fr_auto]">
            <div className="p-8 sm:p-10">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em]">The Pachai pairing</p>
              <h3 className="mt-3 font-display text-4xl tracking-[-0.03em]">Ghee podi dosa + degree coffee</h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#1d3828]/70">Our two signatures, together. Available weekdays until 11 am.</p>
            </div>
            <div className="flex items-center justify-between border-t border-[#1d3828]/20 px-8 py-6 lg:w-72 lg:border-l lg:border-t-0">
              <div><p className="font-display text-4xl">₹219</p><p className="text-[9px] uppercase tracking-widest line-through opacity-50">₹260</p></div>
              <span className="grid h-12 w-12 place-items-center rounded-full border border-[#1d3828]/30"><ArrowIcon /></span>
            </div>
          </div>
        </div>
      </section>

      <section id="playbook" className="bg-[#1b392a] px-6 py-20 text-[#f1e7d4] sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-8 border-b border-[#f1e7d4]/20 pb-14 lg:grid-cols-2">
            <div>
              <p className="eyebrow text-[#e2a64b] before:bg-[#e2a64b]">Open-source hospitality</p>
              <h2 className="mt-4 font-display text-5xl leading-[.95] tracking-[-0.04em] sm:text-7xl">Our marketing<br /><em className="text-[#e2a64b]">notebook.</em></h2>
            </div>
            <div className="flex items-end">
              <p className="max-w-lg text-sm leading-7 text-[#f1e7d4]/65">
                Good marketing should make the experience better, not louder. Here’s the complete playbook behind our neighbourhood café—built on ritual, generosity and reasons to return.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3">
            {tactics.map((tactic) => (
              <article key={tactic.number} className="border-b border-[#f1e7d4]/15 py-9 md:px-7 md:first:pl-0 lg:border-r lg:[&:nth-child(3n)]:border-r-0">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm italic text-[#e2a64b]">{tactic.number}</span>
                  <span className="rounded-full border border-[#f1e7d4]/20 px-3 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-[#f1e7d4]/55">{tactic.metric}</span>
                </div>
                <h3 className="mt-8 font-display text-3xl">{tactic.title}</h3>
                <p className="mt-4 max-w-sm text-xs leading-6 text-[#f1e7d4]/58">{tactic.copy}</p>
              </article>
            ))}
          </div>
          <div className="mt-14 grid gap-6 bg-[#f1e7d4]/7 p-7 sm:grid-cols-3 sm:p-9">
            {[["01 · Discover", "Local SEO, apartment tastings, auto stand cards"], ["02 · Return", "Token loyalty, weekly rituals, remembered orders"], ["03 · Share", "Photogenic stories, guest recipes, referral coffee"]].map(([title, copy]) => (
              <div key={title}>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#e2a64b]">{title}</p>
                <p className="mt-2 text-xs leading-5 text-[#f1e7d4]/60">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="visit" className="bg-[#d68d36] px-6 py-16 text-[#1d3828] sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_.6fr]">
            <div>
              <p className="eyebrow before:bg-[#1d3828]">Come hungry</p>
              <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[.95] tracking-[-0.04em] sm:text-7xl">There’s always room<br />for one more leaf.</h2>
            </div>
            <div className="grid grid-cols-2 gap-6 text-xs leading-6 lg:pt-7">
              <div><p className="mb-2 font-extrabold uppercase tracking-widest">Find us</p><p>18, Luz Church Road<br />Mylapore, Chennai<br />Tamil Nadu 600004</p></div>
              <div><p className="mb-2 font-extrabold uppercase tracking-widest">Hours</p><p>Mon–Fri 7am–9pm<br />Sat–Sun 7am–10pm<br />+91 44 2811 1987</p></div>
            </div>
          </div>
          <div className="mt-16 flex flex-col gap-5 border-t border-[#1d3828]/25 pt-6 text-[9px] font-bold uppercase tracking-[0.16em] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3"><LeafMark /><span>Pachai Tamil Café<br />Namma ooru. Namma saapadu.</span></div>
            <div className="flex gap-6"><a href="#">Instagram</a><a href="#">WhatsApp</a><a href="#">Catering</a></div>
            <p className="opacity-55">© 2025 Pachai Café</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
