import React, { useMemo, useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft } from "lucide-react";
// In App.js or Navigation.js
import NutritionTracker from './components/NutritionTracker/NutritionTracker';

<Route path="/nutrition-tracker" element={<NutritionTracker />} />


export default function PrototypeApp() {
  const [step, setStep] = useState("basic");
  const [profile, setProfile] = useState({
    name: "",
    age: "",
    sex: "Male",
    city: "",
    state: "",
    religion: "Hindu",
    language: "English",
    dietType: "Vegetarian",
    income: "Middle income",
    weight: "",
    height: "",
    activityLevel: "moderate",
    goal: "maintain",
  });

  const bmi = useMemo(() => {
    const w = parseFloat(profile.weight || "0");
    const h = parseFloat(profile.height || "0") / 100;
    if (!w || !h) return null;
    return +(w / (h * h)).toFixed(1);
  }, [profile.weight, profile.height]);

  const bmiCategory = useMemo(() => {
    if (bmi == null) return "";
    if (bmi < 18.5) return "Underweight";
    if (bmi < 23) return "Normal";
    if (bmi < 27.5) return "Overweight";
    return "Obese";
  }, [bmi]);

  const handleRegister = () => setStep("registered");

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {step === "basic" ? (
          <BasicCard profile={profile} setProfile={setProfile} bmi={bmi} bmiCategory={bmiCategory} onRegister={handleRegister} />
        ) : (
          <RegisteredView profile={profile} bmi={bmi} bmiCategory={bmiCategory} onBack={() => setStep("basic")} />
        )}
      </div>
    </div>
  );
}

function BasicCard({ profile, setProfile, bmi, bmiCategory, onRegister }) {
  const update = (k, v) => setProfile((p) => ({ ...p, [k]: v }));

  return (
    <Card className="shadow-xl border-neutral-200">
      <CardContent className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold">Basic Information</h1>
          <p className="text-sm text-neutral-600 mt-1">Fill in your details. We personalize guidance across language, culture, religion and budget.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <Input value={profile.name} onChange={(e) => update("name", e.target.value)} placeholder="Name" />
          <Input type="number" value={profile.age} onChange={(e) => update("age", e.target.value)} placeholder="Age" />
          <Select value={profile.sex} onValueChange={(v) => update("sex", v)}>
            <SelectTrigger><SelectValue placeholder="Sex" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
            </SelectContent>
          </Select>
          <Input value={profile.city} onChange={(e) => update("city", e.target.value)} placeholder="City" />
          <Input value={profile.state} onChange={(e) => update("state", e.target.value)} placeholder="State" />
          <Select value={profile.language} onValueChange={(v) => update("language", v)}>
            <SelectTrigger><SelectValue placeholder="Language" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="Hindi">Hindi</SelectItem>
              <SelectItem value="Tamil">Tamil</SelectItem>
              <SelectItem value="Telugu">Telugu</SelectItem>
              <SelectItem value="Bengali">Bengali</SelectItem>
              <SelectItem value="Marathi">Marathi</SelectItem>
              <SelectItem value="Gujarati">Gujarati</SelectItem>
              <SelectItem value="Kannada">Kannada</SelectItem>
              <SelectItem value="Malayalam">Malayalam</SelectItem>
              <SelectItem value="Punjabi">Punjabi</SelectItem>
              <SelectItem value="Urdu">Urdu</SelectItem>
            </SelectContent>
          </Select>
          <Select value={profile.religion} onValueChange={(v) => update("religion", v)}>
            <SelectTrigger><SelectValue placeholder="Religion" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Hindu">Hindu</SelectItem>
              <SelectItem value="Muslim">Muslim</SelectItem>
              <SelectItem value="Christian">Christian</SelectItem>
              <SelectItem value="Sikh">Sikh</SelectItem>
              <SelectItem value="Jain">Jain</SelectItem>
              <SelectItem value="Buddhist">Buddhist</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
          <Select value={profile.dietType} onValueChange={(v) => update("dietType", v)}>
            <SelectTrigger><SelectValue placeholder="Diet Type" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Vegetarian">Vegetarian</SelectItem>
              <SelectItem value="Vegan">Vegan</SelectItem>
              <SelectItem value="Eggetarian">Eggetarian</SelectItem>
              <SelectItem value="Non-Veg">Non-Veg</SelectItem>
            </SelectContent>
          </Select>
          <Select value={profile.income} onValueChange={(v) => update("income", v)}>
            <SelectTrigger><SelectValue placeholder="Income" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Low income">Low income</SelectItem>
              <SelectItem value="Middle income">Middle income</SelectItem>
              <SelectItem value="High income">High income</SelectItem>
            </SelectContent>
          </Select>
          <Input type="number" value={profile.weight} onChange={(e) => update("weight", e.target.value)} placeholder="Weight (kg)" />
          <Input type="number" value={profile.height} onChange={(e) => update("height", e.target.value)} placeholder="Height (cm)" />
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div className="text-sm text-neutral-700">BMI: <span className="font-medium">{bmi ?? "—"}</span> {bmi && (<Badge className="ml-2" variant={bmiCategory === "Obese" ? "destructive" : "secondary"}>{bmiCategory}</Badge>)}</div>
          <div className="ml-auto">
            <Button onClick={onRegister} disabled={!profile.name || !bmi}>Register</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function RegisteredView({ profile, bmi, bmiCategory, onBack }) {
  const rules = useMemo(() => buildDietRules(profile, bmiCategory), [profile, bmiCategory]);
  const plan = useMemo(() => generate7DayPlan(profile, rules), [profile, rules]);

  const showDiagnosis = bmiCategory === "Obese";

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <Button variant="ghost" onClick={onBack} className="gap-2"><ChevronLeft className="w-4 h-4"/> Edit Basic</Button>
        <div className="text-sm text-neutral-600">Registered as <span className="font-medium">{profile.name}</span> • BMI {bmi} (<span className="font-medium">{bmiCategory}</span>)</div>
      </div>

      {/**
       * TABS: Added 5 new nav items alongside existing ones.
       * You can enable features one by one by filling the marked regions in each component below.
       */}
      <Tabs defaultValue="meal" className="w-full">
        <TabsList className="flex flex-wrap">
          <TabsTrigger value="meal">7-Day Meal Plan</TabsTrigger>
          {showDiagnosis && <TabsTrigger value="dx">Diagnosis</TabsTrigger>}
          {/* NEW NAV ITEMS */}
          <TabsTrigger value="nutrition">Nutrition Tracker</TabsTrigger>
          <TabsTrigger value="insights10">10 Days Insights</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="expert">Connect with Expert</TabsTrigger>
          <TabsTrigger value="sunpharma">Sun Pharma</TabsTrigger>
        </TabsList>

        {/* EXISTING CONTENT */}
        <TabsContent value="meal" className="mt-4">
          <MealPlanView plan={plan} profile={profile} rules={rules} />
        </TabsContent>
        {showDiagnosis && (
          <TabsContent value="dx" className="mt-4">
            <DiagnosisView profile={profile} bmi={bmi} />
          </TabsContent>
        )}

        {/* NEW CONTENT STUBS – Fill these incrementally */}
        <TabsContent value="nutrition" className="mt-4">
          <NutritionTrackerView profile={profile} />
        </TabsContent>

        <TabsContent value="insights10" className="mt-4">
          <TenDayInsightsView profile={profile} />
        </TabsContent>

        <TabsContent value="analytics" className="mt-4">
          <AnalyticsView profile={profile} />
        </TabsContent>

        <TabsContent value="expert" className="mt-4">
          <ConnectExpertView profile={profile} />
        </TabsContent>

        <TabsContent value="sunpharma" className="mt-4">
          <SunPharmaView profile={profile} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MealPlanView({ plan, profile, rules }) {
  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {plan.map((day, i) => (
        <Card key={i} className="border-neutral-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Day {i + 1}</h3>
              <div className="text-xs text-neutral-500">{profile.state || profile.region || "India"}</div>
            </div>
            <ul className="text-sm space-y-1">
              <li><span className="font-medium">Breakfast:</span> {day.breakfast}</li>
              <li><span className="font-medium">Lunch:</span> {day.lunch}</li>
              <li><span className="font-medium">Snack:</span> {day.snack}</li>
              <li><span className="font-medium">Dinner:</span> {day.dinner}</li>
            </ul>
          </CardContent>
        </Card>
      ))}

      <Card className="lg:col-span-2 border-dashed">
        <CardContent className="p-4 text-sm text-neutral-700">
          <div className="font-semibold mb-2">Plan Settings</div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{profile.dietType}</Badge>
            <Badge variant="secondary">{profile.religion}</Badge>
            <Badge variant="secondary">{profile.state || profile.city || "Region"}</Badge>
            <Badge variant="secondary">{profile.income}</Badge>
            <Badge variant="secondary">{rules.calorie_adjustment} kcal adj</Badge>
            <Badge variant="secondary">Protein {rules.protein_g_per_kg} g/kg</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function DiagnosisView({ profile, bmi }) {
  const causes = useMemo(() => personalizedCauses(profile), [profile]);
  const facts = useMemo(() => rotatingFacts(profile), [profile]);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % facts.length), 5000);
    return () => clearInterval(t);
  }, [facts.length]);

  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-2 border-neutral-200">
        <CardContent className="p-5">
          <h3 className="text-lg font-semibold">Why you may have gained weight (evidence-based)</h3>
          <p className="text-sm text-neutral-600 mt-1">This analysis is tailored to your context using our <span className="font-medium">Global Causes</span> and <span className="font-medium">Indian Causes</span> research databases.</p>

          <div className="mt-4 space-y-3">
            {causes.map((c, i) => (
              <div key={i} className="flex items-start gap-3">
                <Badge variant="secondary" className="shrink-0 mt-0.5">{c.tag}</Badge>
                <div>
                  <div className="font-medium">{c.title}</div>
                  <div className="text-sm text-neutral-700">{c.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-neutral-200">
        <CardContent className="p-5">
          <div className="text-xs uppercase tracking-wide text-neutral-500">Awareness</div>
          <div className="mt-2 text-sm leading-relaxed min-h-[96px]">{facts[idx]}</div>
          <div className="mt-3 text-[11px] text-neutral-500">(Rotates every 5 seconds)</div>
        </CardContent>
      </Card>
    </div>
  );
}

// =============================
// FEATURE STUBS (Add one by one)
// Each block below contains clear START/END markers and TODOs.
// =============================

// == FEATURE: NUTRITION TRACKER ==
// START: NutritionTrackerView component (Paste logic/state/API inside the marked regions)
function NutritionTrackerView({ profile }) {
  // TODO[NT-STATE]: Declare tracker state (e.g., entries, date, macros)
// ===== STATE =====

// date-scoped key (per user per day)
const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10)); // YYYY-MM-DD
const storageKey = useMemo(() => `nt:${(profile.name || "anon").trim()}:${date}`, [profile.name, date]);

// targets from profile (BMR/TDEE + macros + micros)
const targets = useMemo(() => computeTargets(profile), [profile]);

// meal sections (Diary)
const MEAL_TYPES = ["Breakfast", "Lunch", "Snacks", "Dinner"] as const;

// each entry contains macro + key micro nutrients
type Entry = {
  id: string;
  mealType: typeof MEAL_TYPES[number];
  time: string; // HH:mm
  name: string;
  // macros (kcal auto-computed if you prefer, but we accept direct too)
  cals: number;
  protein: number; carbs: number; fat: number; fiber?: number;
  // micros (minimal starter set; extend later)
  micros?: Partial<{
    vitaminA_ug: number; vitaminC_mg: number; vitaminD_ug: number; vitaminE_mg: number; vitaminK_ug: number;
    thiamin_mg: number; riboflavin_mg: number; niacin_mg: number; vitaminB6_mg: number; folate_ug: number; vitaminB12_ug: number;
    calcium_mg: number; iron_mg: number; magnesium_mg: number; zinc_mg: number; selenium_ug: number;
    potassium_mg: number; sodium_mg: number; phosphorus_mg: number;
  }>;
  source?: { kind: "manual" | "photo" | "db"; note?: string };
};

// form for quick add (manual nutrients mode)
const [form, setForm] = useState({
  mealType: "Breakfast",
  time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }),
  name: "",
  cals: "", protein: "", carbs: "", fat: "", fiber: "",
});

// day log
const [entries, setEntries] = useState<Entry[]>([]);

// aggregate totals (macros + fiber)
const totals = useMemo(() => {
  return entries.reduce((a, e) => ({
    cals: a.cals + (e.cals || 0),
    protein: a.protein + (e.protein || 0),
    carbs: a.carbs + (e.carbs || 0),
    fat: a.fat + (e.fat || 0),
    fiber: a.fiber + (e.fiber || 0),
  }), { cals: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });
}, [entries]);  
// const [entries, setEntries] = useState([]);

  // TODO[NT-API]: Wire up load/save with your backend here
// ===== PERSISTENCE (localStorage; swap to backend later) =====
useEffect(() => {
  try {
    const raw = localStorage.getItem(storageKey);
    setEntries(raw ? JSON.parse(raw) : []);
  } catch {
    setEntries([]);
  }
}, [storageKey]);

useEffect(() => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(entries));
  } catch {}
}, [storageKey, entries]);  
// useEffect(() => { /* fetch entries for user */ }, []);

  // TODO[NT-HANDLERS]: Add addEntry/deleteEntry/updateEntry handlers here
// ===== HANDLERS =====
const updateForm = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

const addEntry = () => {
  if (!form.name || !form.cals) return;
  const id = (crypto as any)?.randomUUID?.() ?? String(Date.now() + Math.random());
  const e: Entry = {
    id,
    mealType: form.mealType as Entry["mealType"],
    time: form.time,
    name: form.name.trim(),
    cals: Number(form.cals) || 0,
    protein: Number(form.protein) || 0,
    carbs: Number(form.carbs) || 0,
    fat: Number(form.fat) || 0,
    fiber: Number(form.fiber) || 0,
    source: { kind: "manual" },
  };
  setEntries((list) => [...list, e]);
  setForm({
    mealType: form.mealType,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }),
    name: "", cals: "", protein: "", carbs: "", fat: "", fiber: ""
  });
};

const removeEntry = (id: string) => setEntries((list) => list.filter((e) => e.id !== id));

// % helper + color logic (gray <20%, yellow 20–99%, green ≥100%)
const pct = (num: number, den: number) => den ? Math.min(100, Math.round((num / den) * 100)) : 0;
const barColor = (p: number) => p < 20 ? "bg-neutral-300" : p < 100 ? "bg-yellow-400" : "bg-green-500";
  return (
    <Card className="border-neutral-200">
      <CardContent className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Nutrition Tracker</h3>
          {/* TODO[NT-UI]: Add date picker/filter here */}
{/* Date filter + quick targets summary */}
<div className="flex items-center gap-3">
  <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
</div>
        </div>
        <p className="text-sm text-neutral-600">Start logging your meals. This stub is safe to ship; fill TODOs to make it functional.</p>
        {/* TODO[NT-TABLE]: Render logged meals here */}
{/* Progress header like the reference UI */}
<div className="space-y-2">
  <ProgressRow label="Energy" left={`${totals.cals} / ${targets.calories} kcal`} percent={pct(totals.cals, targets.calories)} />
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
    <ProgressRow label="Protein" left={`${totals.protein} / ${targets.protein_g} g`} percent={pct(totals.protein, targets.protein_g)} small />
    <ProgressRow label="Carbs"   left={`${totals.carbs} / ${targets.carbs_g} g`}     percent={pct(totals.carbs, targets.carbs_g)} small />
    <ProgressRow label="Fat"     left={`${totals.fat} / ${targets.fat_g} g`}         percent={pct(totals.fat, targets.fat_g)} small />
    <ProgressRow label="Fiber"   left={`${totals.fiber} / 30 g`}                     percent={pct(totals.fiber, 30)} small />
  </div>
</div>

{/* Add form (manual entry) */}
<div className="mt-4 grid md:grid-cols-8 gap-2">
  <div className="md:col-span-2">
    <Select value={form.mealType} onValueChange={(v) => updateForm("mealType", v)}>
      <SelectTrigger><SelectValue placeholder="Meal" /></SelectTrigger>
      <SelectContent>
        {MEAL_TYPES.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
      </SelectContent>
    </Select>
  </div>
  <Input value={form.time} onChange={(e)=>updateForm("time", e.target.value)} placeholder="Time (HH:mm)" />
  <Input className="md:col-span-2" value={form.name} onChange={(e)=>updateForm("name", e.target.value)} placeholder="Food / Dish" />

  <Input type="number" value={form.cals} onChange={(e)=>updateForm("cals", e.target.value)} placeholder="kcal" />
  <Input type="number" value={form.protein} onChange={(e)=>updateForm("protein", e.target.value)} placeholder="Protein (g)" />
  <Input type="number" value={form.carbs} onChange={(e)=>updateForm("carbs", e.target.value)} placeholder="Carbs (g)" />
  <Input type="number" value={form.fat} onChange={(e)=>updateForm("fat", e.target.value)} placeholder="Fat (g)" />
  <Input type="number" value={form.fiber} onChange={(e)=>updateForm("fiber", e.target.value)} placeholder="Fiber (g)" />
</div>
<div className="flex justify-end mt-2"><Button onClick={addEntry}>Add</Button></div>

{/* Diary sections */}
<div className="mt-4 space-y-3">
  {MEAL_TYPES.map((section) => {
    const items = entries.filter(e => e.mealType === section).sort((a,b)=>a.time.localeCompare(b.time));
    const sectionKcal = items.reduce((s,e)=>s+e.cals,0);
    return (
      <Card key={section} className="border-neutral-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="font-semibold">{section}</div>
            <div className="text-sm text-neutral-600">{sectionKcal} kcal</div>
          </div>
          {items.length === 0 ? (
            <div className="text-sm text-neutral-500 mt-2">No items logged.</div>
          ) : (
            <ul className="mt-2 divide-y">
              {items.map(e => (
                <li key={e.id} className="py-2 flex items-center justify-between">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{e.name}</div>
                    <div className="text-xs text-neutral-500">{e.time} • {e.cals} kcal • P{e.protein} C{e.carbs} F{e.fat}{typeof e.fiber==='number' ? ` • Fib ${e.fiber}g` : ""}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" className="h-7 px-2 text-xs" onClick={() => removeEntry(e.id)}>Delete</Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    );
  })}
</div>

{/* Floating Add FAB for future: Photo scan / DB search / Direct nutrients */}
<div className="fixed bottom-6 right-6">
  <AddFab />
</div>        
<div className="text-xs text-neutral-500">// Paste UI for add meal, macro totals, and persistence here.</div>
      </CardContent>
    </Card>
  );
}
// END: NutritionTrackerView component
function ProgressRow({ label, left, percent, small = false }: { label:string; left:string; percent:number; small?:boolean }) {
  const color = percent < 20 ? "bg-neutral-300" : percent < 100 ? "bg-yellow-400" : "bg-green-500";
  return (
    <div className={small ? "" : "mt-1"}>
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <span className="font-medium">{label}</span>
          <span className="text-neutral-500">{left}</span>
        </div>
        <span className="text-neutral-500">{percent}%</span>
      </div>
      <div className="h-2.5 w-full bg-neutral-100 rounded-full mt-1 overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

function AddFab() {
  return (
    <Button className="rounded-full w-14 h-14 text-xl shadow-lg" title="Add">
      +
    </Button>
  );
}
// == FEATURE: 10 DAYS INSIGHTS ==
// START: TenDayInsightsView component
function TenDayInsightsView({ profile }) {
  // TODO[INS-STATE]: Keep 10-day window state and computed insights
  // const [window, setWindow] = useState(defaultWindow());

  // TODO[INS-COMPUTE]: Compute trends, adherence, calorie deltas, etc.

  return (
    <Card className="border-neutral-200">
      <CardContent className="p-5 space-y-3">
        <h3 className="text-lg font-semibold">10 Days Insights</h3>
        <p className="text-sm text-neutral-600">Trends for the last 10 days. Hook into tracker data when ready.</p>
        {/* TODO[INS-CHART]: Insert charts/summary tiles here */}
        <div className="text-xs text-neutral-500">// Paste trend/insight components here.</div>
      </CardContent>
    </Card>
  );
}
// END: TenDayInsightsView component

// == FEATURE: ANALYTICS ==
// START: AnalyticsView component
function AnalyticsView({ profile }) {
  // TODO[ANA-STATE]: Add filters (date range, meal types, regions)
  // TODO[ANA-API]: Query analytics API
  // TODO[ANA-VIZ]: Add charts/tables
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="border-neutral-200">
        <CardContent className="p-5">
          <h3 className="text-lg font-semibold">Analytics Overview</h3>
          <p className="text-sm text-neutral-600">When you add data, visualize macros, calories, and adherence.</p>
          <div className="text-xs text-neutral-500 mt-2">// Paste charts/table components here.</div>
        </CardContent>
      </Card>
      <Card className="border-neutral-200">
        <CardContent className="p-5">
          <div className="font-medium">Suggestions</div>
          <ul className="list-disc pl-5 text-sm text-neutral-700 mt-2 space-y-1">
            <li>Increase protein sources aligned with {profile.dietType} and {profile.religion} preferences.</li>
            <li>Swap UPFs with minimally processed local staples.</li>
            <li>Plan meals around your activity level: {profile.activityLevel}.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
// END: AnalyticsView component

// == FEATURE: CONNECT WITH EXPERT ==
// START: ConnectExpertView component
function ConnectExpertView({ profile }) {
  // TODO[EXP-STATE]: form state for contact method, timeslot, message
  // TODO[EXP-API]: submit to booking/messaging backend
  return (
    <Card className="border-neutral-200">
      <CardContent className="p-5 space-y-3">
        <h3 className="text-lg font-semibold">Connect with Expert</h3>
        <p className="text-sm text-neutral-600">Book a call or chat with a dietitian.</p>
        {/* TODO[EXP-FORM]: Add form fields and validation */}
        <div className="text-xs text-neutral-500">// Paste scheduling widget / chat launcher here.</div>
      </CardContent>
    </Card>
  );
}
// END: ConnectExpertView component

// == FEATURE: SUN PHARMA ==
// START: SunPharmaView component
function SunPharmaView({ profile }) {
  // TODO[SUNP-API]: Fetch partner programs, coupons, or clinical resources
  // TODO[SUNP-UI]: Display offerings/cards and CTA buttons
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="border-neutral-200">
        <CardContent className="p-5 space-y-2">
          <h3 className="text-lg font-semibold">Sun Pharma Programs</h3>
          <p className="text-sm text-neutral-600">Partner benefits and condition education tailored for {profile.language} speakers.</p>
          <div className="text-xs text-neutral-500">// Paste integration tiles and deep-links here.</div>
        </CardContent>
      </Card>
      <Card className="border-neutral-200">
        <CardContent className="p-5 space-y-2">
          <div className="font-medium">Medication & Lifestyle</div>
          <p className="text-sm text-neutral-700">Combine physician guidance with your meal plan for best outcomes.</p>
          <div className="text-xs text-neutral-500">// Paste adherence tracker / voucher redemption UI here.</div>
        </CardContent>
      </Card>
    </div>
  );
}
// END: SunPharmaView component

function buildDietRules(profile, bmiCategory) {
  const rules = {};
  if (bmiCategory === "Underweight") { rules.calorie_adjustment = "+20%"; rules.protein_g_per_kg = 2.0; }
  else if (bmiCategory === "Obese") { rules.calorie_adjustment = "-25%"; rules.protein_g_per_kg = 2.2; }
  else if (bmiCategory === "Overweight") { rules.calorie_adjustment = "-15%"; rules.protein_g_per_kg = 1.8; }
  else { rules.calorie_adjustment = "0%"; rules.protein_g_per_kg = 1.5; }

  const restrictions = [];
  if (profile.religion === "Hindu") restrictions.push("No beef");
  if (profile.religion === "Muslim") restrictions.push("Halal meat only, no pork");
  if (profile.religion === "Jain") restrictions.push("No root vegetables, no eggs (strict veg)");

  if (profile.dietType === "Vegan") restrictions.push("No dairy or eggs");
  if (profile.dietType === "Vegetarian") restrictions.push("No meat or fish");
  if (profile.dietType === "Eggetarian") restrictions.push("No meat/fish");

  rules.restrictions = restrictions;

  const state = (profile.state || "").toLowerCase();
  const region = state.includes("tamil") || state.includes("andhra") || state.includes("karnataka") || state.includes("kerala") || state.includes("telangana") ? "South" :
                 state.includes("west bengal") || state.includes("assam") || state.includes("odisha") || state.includes("bihar") ? "East" :
                 state.includes("maharashtra") || state.includes("gujarat") || state.includes("goa") ? "West" :
                 state ? "North" : "Mixed";
  rules.region = region;

  if (profile.income === "Low income") rules.protein_source = ["lentils", "chana/peanuts", "eggs (if allowed)"];
  else if (profile.income === "Middle income") rules.protein_source = ["dairy/paneer", "tofu", "chicken/fish (if allowed)"];
  else rules.protein_source = ["lean meats", "fish", "nuts", "(optional) whey"];

  return rules;
}

function generate7DayPlan(profile, rules) {
  const veg = profile.dietType === "Vegetarian" || profile.dietType === "Vegan" || profile.religion === "Jain";
  const south = rules.region === "South";
  const east = rules.region === "East";
  const west = rules.region === "West";

  const b = () => south ? (veg ? "Idli/sambar + fruit" : "Egg dosa + sambar") : east ? (veg ? "Poha + curd" : "Egg parota + salad") : west ? (veg ? "Upma + peanuts" : "Omelette + chapati") : (veg ? "Paratha + curd" : "Egg bhurji + chapati");
  const l = () => south ? (veg ? "Brown rice + sambar + veg poriyal" : "Fish curry + rice + veg") : east ? (veg ? "Khichdi + curd + salad" : "Grilled fish + rice + veg") : west ? (veg ? "Bajra roti + dal + veg" : "Chicken curry + roti + salad") : (veg ? "Chapati + rajma + salad" : "Chicken/egg curry + chapati");
  const s = () => veg ? "Roasted chana/peanuts + fruit" : "Buttermilk + boiled eggs";
  const d = () => south ? (veg ? "Millet dosa + chutney + veg" : "Grilled fish/chicken + veg + rice") : east ? (veg ? "Rice + dal + seasonal veg" : "Egg curry + rice + veg") : west ? (veg ? "Thepla + curd + sabzi" : "Grilled chicken + roti + salad") : (veg ? "Chapati + paneer/tofu + veg" : "Lean meat + chapati + veg");

  return Array.from({ length: 7 }, (_, i) => ({ breakfast: b(), lunch: l(), snack: s(), dinner: d() }));
}

function personalizedCauses(profile) {
  const out = [];
  const urban = ["delhi","mumbai","bengaluru","bangalore","chennai","hyderabad","kolkata","pune","ahmedabad"].some(c => (profile.city||"").toLowerCase().includes(c));

  out.push({
    tag: "Commercial",
    title: "Ultra‑processed foods & sugary drinks dominate the food environment",
    detail: "Aggressive marketing and wide availability of ultra‑processed foods (UPFs) and sugar‑sweetened beverages increase calorie intake. This is a primary global driver of weight gain."
  });

  if (urban) {
    out.push({
      tag: "Urban Design",
      title: "Car‑centric, low‑walkability settings reduce daily movement",
      detail: "Rapid urbanization with unsafe/uneven pavements and long commutes lowers incidental activity, a pattern strongly linked to central adiposity in Indian metros."
    });
  } else {
    out.push({
      tag: "Transition",
      title: "Nutrition transition reaches smaller towns",
      detail: "Packaged snacks and sweetened drinks penetrate beyond metros, while activity drops with mechanization—raising risk even outside big cities."
    });
  }

  out.push({
    tag: "Biology",
    title: "South Asian 'thin‑fat' phenotype elevates risk at lower BMI",
    detail: "Indians accumulate more abdominal fat and metabolic risk even at modest BMI. That's why waist size and metabolic markers matter, not BMI alone."
  });

  out.push({
    tag: "Stress & Sleep",
    title: "Chronic stress and short sleep disrupt appetite hormones",
    detail: "Urban work stress and poor sleep can raise cravings for refined carbs and increase visceral fat via HPA‑axis changes."
  });

  if (profile.income === "Low income") {
    out.push({
      tag: "Affordability",
      title: "Cheap calories crowd out protein",
      detail: "Cheaper refined grains and fried snacks are more accessible than quality protein, making calorie surplus with low satiety more likely."
    });
  } else if (profile.income === "High income") {
    out.push({
      tag: "Lifestyle",
      title: "High dining‑out and convenience foods",
      detail: "Frequent restaurant/ordering‑in and energy‑dense snacks increase calories despite gym usage—net balance still favors weight gain."
    });
  }

  if (profile.religion === "Jain") {
    out.push({
      tag: "Diet Pattern",
      title: "High‑carb vegetarian staples without protein planning",
      detail: "Strict vegetarian patterns need deliberate protein (dal, soy, dairy if allowed) to avoid excess refined carbs."
    });
  }

  return out;
}

function rotatingFacts() {
  return [
    "Marketing to children for unhealthy foods meets epidemiologic criteria for causation in weight gain.",
    "Warning labels and school sales bans (Chile model) cut high‑sugar purchases more than taxes alone—changing the environment matters.",
    "In India, ~50% of adults are insufficiently active; among women the rate is even higher—built and cultural factors drive the gap.",
    "South Asians carry higher visceral fat at lower BMI; waist size is a stronger metabolic clue than weight alone.",
    "Ultra‑processed foods are engineered for hyper‑palatability and low cost, displacing traditional diets and increasing calories.",
    "Extreme heat and unsafe streets reduce outdoor activity; climate‑resilient public facilities are public‑health tools.",
    "Socioeconomic deprivation amplifies exposure to cheap UPFs and limits greenspace—inequality widens obesity risk.",
  ];
}
