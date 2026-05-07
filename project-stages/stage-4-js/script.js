// ============================================
// FlowSpace — Stage 4: JavaScript Data Layer
// CAT Station Frontend Track
// ============================================

// === FLOWSPACE DATA ===

const features = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description: "Built for speed. Every action feels instant with our optimized engine."
  },
  {
    icon: "🔒",
    title: "Secure by Default",
    description: "Enterprise-grade security with end-to-end encryption on all your data."
  },
  {
    icon: "📊",
    title: "Smart Analytics",
    description: "Real-time insights and dashboards to track your team's performance."
  }
];

const pricing = [
  {
    name: "Starter",
    price: 0,
    features: ["Up to 3 projects", "Basic analytics", "Community support"],
    popular: false
  },
  {
    name: "Pro",
    price: 19,
    features: ["Unlimited projects", "Advanced analytics", "Priority support", "Custom integrations"],
    popular: true
  },
  {
    name: "Enterprise",
    price: 49,
    features: ["Everything in Pro", "Dedicated manager", "SLA guarantee", "Custom branding"],
    popular: false
  }
];

const testimonials = [
  {
    text: "FlowSpace transformed how our team collaborates. We shipped 3x faster.",
    author: "Sarah Chen",
    role: "Product Designer at TechCo"
  },
  {
    text: "The best productivity tool I've ever used. Simple yet incredibly powerful.",
    author: "Ahmed Hassan",
    role: "Engineering Lead at StartupX"
  },
  {
    text: "We replaced 5 tools with FlowSpace. Our team saves 10 hours per week.",
    author: "Maria Garcia",
    role: "CEO at DesignStudio"
  }
];

const faqData = [
  {
    question: "What is FlowSpace?",
    answer: "FlowSpace is an all-in-one productivity platform designed for modern teams to plan, build, and ship products faster."
  },
  {
    question: "Is there a free plan?",
    answer: "Yes! Our Starter plan is completely free and includes up to 3 projects with basic analytics."
  },
  {
    question: "Can I cancel anytime?",
    answer: "Absolutely. No contracts, no hidden fees. Cancel your subscription at any time with one click."
  },
  {
    question: "Do you offer team discounts?",
    answer: "Yes, teams of 10+ get 20% off. Contact our sales team for custom enterprise pricing."
  }
];

// === HELPER FUNCTIONS ===

function formatPrice(price) {
  return price === 0 ? "Free" : `$${price}/month`;
}

function getPopularPlan() {
  return pricing.find(plan => plan.popular);
}

function getAffordablePlans(budget) {
  return pricing.filter(plan => plan.price <= budget);
}

function searchFeatures(query) {
  return features.filter(f =>
    f.title.toLowerCase().includes(query.toLowerCase())
  );
}

// === LOG DATA TO CONSOLE ===

console.log("🚀 FlowSpace Data Loaded!");
console.log("--- Features ---");
features.forEach(f => console.log(`${f.icon} ${f.title}: ${f.description}`));

console.log("\n--- Pricing ---");
pricing.forEach(p => console.log(`${p.name}: ${formatPrice(p.price)} ${p.popular ? "⭐ POPULAR" : ""}`));

console.log("\n--- Testimonials ---");
testimonials.forEach(t => console.log(`"${t.text}" — ${t.author}, ${t.role}`));

console.log("\n--- Popular Plan ---");
console.log(getPopularPlan());

console.log("\n--- Affordable Plans (under $20) ---");
console.log(getAffordablePlans(20));
