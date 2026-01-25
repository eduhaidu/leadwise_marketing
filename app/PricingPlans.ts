const plans = [
  {
    title: "Basic Plan",
    price: 19.99,
    description: [
      "Access to basic features",
      "Email support",
      "Single user license",
    ],
    buttonText: "Choose Basic",
    buttonLink: "/signup?plan=basic",
  },
  {
    title: "Pro Plan",
    price: 49.99,
    description: [
      "Access to all features",
      "Priority email support",
      "Multi-user license",
      "Advanced analytics",
    ],
    buttonText: "Choose Pro",
    buttonLink: "/signup?plan=pro",
  },
  {
    title: "Enterprise Plan",
    price: 99.99,
    description: [
      "All Pro features",
      "Dedicated account manager",
      "Custom integrations",
      "24/7 phone support",
    ],
    buttonText: "Contact Sales",
    buttonLink: "/contact-sales",
  },
];

export function PricingPlans() {
  return plans;
}