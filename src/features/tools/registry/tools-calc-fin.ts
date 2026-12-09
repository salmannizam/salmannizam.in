import type { ToolDefinition } from "@/features/tools/types";

const UPDATED = "2026-12-09";

export const CALCULATOR_AND_FINANCE_TOOLS: ToolDefinition[] = [
  // =========================================================================
  // CALCULATORS (10)
  // =========================================================================
  {
    id: "age-calculator",
    slug: "age-calculator",
    title: "Age Calculator — Exact Years, Months & Days",
    shortTitle: "Age Calculator",
    shortDescription:
      "Calculate your exact age in years, months, and days with leap-year accuracy and next birthday countdown.",
    description:
      "Determine exact chronological age from date of birth to today or any target date, including total months, weeks, days, and hours lived, birth weekday, and exact days remaining until your next birthday.",
    category: "calculators",
    engineGroup: "calculators",
    icon: "Calendar",
    keywords: [
      "age calculator",
      "calculate age online",
      "how old am i",
      "age in years months days",
      "date of birth calculator",
    ],
    synonyms: ["birthday age finder", "exact age on specific date", "dob to age"],
    relatedTools: [
      "date-difference-calculator",
      "countdown-calculator",
      "week-number-leap-year",
      "bmi-calculator",
    ],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Age Calculator Online — Exact Age in Years, Months, Days & Next Birthday",
    seoDescription:
      "Calculate your exact age in years, months, days, weeks, and total days lived from your date of birth. Handles leap years accurately and shows your next birthday countdown.",
    introduction:
      "Whether filling out official application forms, verifying eligibility cutoffs, or checking how many days until a milestone birthday, calendar month lengths (28–31 days) and leap years make mental age math error-prone. This calculator computes exact calendar-aware age instantly.",
    howToUse: [
      "Select your Date of Birth using the date input.",
      "Keep 'Calculate Age As Of' set to today, or pick any past or future reference date.",
      "Review your exact Years / Months / Days breakdown, total days lived, birth weekday, and next birthday countdown.",
    ],
    features: [
      "True calendar-month & leap-year handling (including Feb 29 birthdays)",
      "Total months, weeks, days, and hours lived summary",
      "Custom 'As Of' reference date for age-cutoff verification",
    ],
    formulaOrDetails:
      "Age subtracts calendar years, then adjusts months and days by borrowing the exact number of days in the preceding calendar month of the reference date.",
    limitations: "Follows the standard Gregorian calendar.",
    faq: [
      {
        question: "How does the calculator handle leap years and February 29 birthdays?",
        answer:
          "Total days lived counts every February 29 across your lifespan accurately. For next-birthday countdowns in non-leap years, Feb 29 birthdays are aligned to Feb 28 / Mar 1 cleanly.",
      },
      {
        question: "Can I find my age on a future or past cutoff date?",
        answer: "Yes — change the 'Calculate Age As Of' field to any target date.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "percentage-calculator",
    slug: "percentage-calculator",
    title: "Percentage Calculator (All-in-One)",
    shortTitle: "Percentage Calculator",
    shortDescription:
      "Solve X% of Y, what % X is of Y, percentage increase/decrease, and percentage difference live.",
    description:
      "All four everyday percentage calculations in one clean workspace — with live formulas, step-by-step substitution, and instant copy.",
    category: "calculators",
    engineGroup: "calculators",
    icon: "Percent",
    keywords: [
      "percentage calculator",
      "percentage increase calculator",
      "percentage decrease calculator",
      "percentage difference calculator",
    ],
    synonyms: ["calculate percent change", "find % of number", "growth percentage"],
    relatedTools: ["discount-calculator", "profit-margin-calculator", "gst-calculator", "average-calculator"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Percentage Calculator Online — % of Number, Increase, Decrease & Difference",
    seoDescription:
      "Calculate X% of Y, what percent X is of Y, percentage increase/decrease, and percentage difference instantly with clear formulas.",
    introduction:
      "From analyzing SaaS growth rates and exam scores to comparing price drops, percentage questions usually fall into four patterns. Every mode runs simultaneously on one clean screen with transparent step-by-step math.",
    howToUse: [
      "Choose any of the four calculator cards: `X% of Y`, `X is what % of Y`, `% Increase / Decrease`, or `% Difference`.",
      "Type your numbers — results and substituted formulas update in real time.",
    ],
    features: [
      "All 4 percentage modes accessible side-by-side without switching pages",
      "Shows the exact formula and directional badge (increase vs. decrease)",
      "Graceful divide-by-zero handling",
    ],
    formulaOrDetails:
      "Percentage Change = `((New - Old) / |Old|) × 100`. Percentage Difference = `(|A - B| / ((A + B) / 2)) × 100`.",
    faq: [
      {
        question: "What is the difference between percentage change and percentage difference?",
        answer:
          "Percentage change measures directional growth or drop from an original baseline value. Percentage difference compares two values symmetrically relative to their average when neither is the baseline.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "bmi-calculator",
    slug: "bmi-calculator",
    title: "BMI & Healthy Weight Calculator",
    shortTitle: "BMI Calculator",
    shortDescription:
      "Calculate Body Mass Index in Metric (kg/cm) or Imperial (lb/ft) with WHO category scale & healthy weight range.",
    description:
      "Compute BMI accurately using Metric or Imperial measurements, visualize where your score falls on the WHO reference scale, and see the healthy weight range corresponding to your height.",
    category: "calculators",
    engineGroup: "calculators",
    icon: "HeartPulse",
    keywords: ["bmi calculator", "body mass index calculator", "healthy weight calculator"],
    synonyms: ["check my bmi", "height weight ratio", "ideal weight range"],
    relatedTools: ["age-calculator", "unit-converter", "percentage-calculator"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "BMI Calculator Online — Metric & Imperial Body Mass Index + Healthy Range",
    seoDescription:
      "Calculate your Body Mass Index (BMI) in kg/cm or lbs/ft-in with a visual WHO scale and healthy weight range for your height. Private browser-side calculation.",
    introduction:
      "Body Mass Index (BMI) is a widely used screening ratio comparing weight to height squared. Enter Metric or Imperial units to compute your BMI alongside the standard WHO classification range and corresponding healthy weight band.",
    howToUse: [
      "Select Metric (`kg` & `cm`) or Imperial (`lbs` & `ft / in`).",
      "Enter your height and weight — your BMI score, scale position, and healthy weight range update instantly.",
    ],
    features: [
      "Metric and Imperial unit support with instant recalculation",
      "Visual WHO BMI scale bar with clear category marker",
      "Computes healthy weight range (BMI 18.5–24.9) for your exact height",
    ],
    formulaOrDetails: "Metric: `BMI = weight(kg) / height(m)²`. Imperial: `BMI = 703 × weight(lb) / height(in)²`.",
    limitations:
      "BMI is a general adult screening metric and does not distinguish lean muscle mass from body fat, bone density, or age/ethnic cutoffs. Consult a qualified healthcare professional for medical advice.",
    faq: [
      {
        question: "What is considered a normal adult BMI range?",
        answer:
          "Under World Health Organization guidelines, an adult BMI between 18.5 and 24.9 is categorized as normal weight (some clinical guidelines for South Asian adults use a lower upper cutoff around 22.9–23.0).",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "ratio-calculator",
    slug: "ratio-calculator",
    title: "Ratio & Aspect Ratio Calculator",
    shortTitle: "Ratio Calculator",
    shortDescription:
      "Simplify ratios to lowest terms, solve missing proportions (`A:B = C:X`), and scale image/video aspect ratios.",
    description:
      "Reduce any ratio using the Greatest Common Divisor (GCD), solve unknown terms in proportional equations, and calculate pixel dimensions for 16:9, 4:3, 1:1, or custom aspect ratios.",
    category: "calculators",
    engineGroup: "calculators",
    icon: "Scale",
    keywords: ["ratio calculator", "aspect ratio calculator", "simplify ratio", "proportion solver"],
    synonyms: ["16:9 resolution calculator", "scale image dimensions proportionally"],
    relatedTools: ["image-resizer", "fraction-calculator", "percentage-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Ratio & Aspect Ratio Calculator Online — Simplify & Scale Proportions",
    seoDescription:
      "Simplify ratios using GCD, solve `A:B = C:X` proportions, and calculate exact pixel widths and heights for 16:9, 4:3, 21:9, and custom aspect ratios.",
    introduction:
      "Useful for designers resizing banners without distortion, developers computing responsive container aspect ratios, and students solving proportional math problems.",
    howToUse: [
      "Enter two values in the Ratio Simplifier to reduce them to lowest whole terms.",
      "Or use the Proportion Solver (`A : B = C : X`) and Aspect Ratio Presets to compute exact target dimensions.",
    ],
    features: [
      "Exact Euclidean GCD ratio reduction",
      "Proportional unknown solver (`X = (B × C) / A`)",
      "One-click design presets (16:9, 16:10, 4:3, 1:1, 9:16, 1.91:1 Open Graph)",
    ],
    formulaOrDetails: "For `A : B = C : X`, `X = (B × C) / A`. Simplification divides both terms by `gcd(A, B)`.",
    faq: [
      {
        question: "What aspect ratio is standard for Open Graph social sharing images?",
        answer: "1200 × 630 pixels (roughly 1.91:1), which displays cleanly across LinkedIn, X/Twitter, and Facebook.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "average-calculator",
    slug: "average-calculator",
    title: "Average, Median, Mode & Statistics Calculator",
    shortTitle: "Average & Stats",
    shortDescription:
      "Compute arithmetic mean, median, mode, sum, min, max, range, variance & standard deviation.",
    description:
      "Paste any list of numbers (separated by commas, spaces, or newlines) to instantly calculate descriptive statistics including mean, median, mode, population & sample standard deviation.",
    category: "calculators",
    engineGroup: "calculators",
    icon: "BarChart3",
    keywords: [
      "average calculator",
      "mean median mode calculator",
      "standard deviation calculator",
      "statistics calculator",
    ],
    synonyms: ["calculate mean of numbers", "find median and variance"],
    relatedTools: ["percentage-calculator", "ratio-calculator", "fraction-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Average, Median, Mode & Standard Deviation Calculator Online",
    seoDescription:
      "Paste any dataset to compute arithmetic mean, median, mode, sum, min, max, range, variance, and population/sample standard deviation instantaneously.",
    introduction:
      "Go beyond a simple average by seeing whether outliers skew your mean compared to the median, along with spread metrics like variance and standard deviation.",
    howToUse: [
      "Enter numbers separated by commas, spaces, or line breaks.",
      "Inspect Count, Sum, Mean, Median, Mode, Min/Max, Range, and Standard Deviation immediately.",
    ],
    features: [
      "Parses comma, space, tab, or newline-delimited numeric lists",
      "Shows both Population (`σ`) and Sample (`s`, N-1) standard deviation",
      "Displays sorted data preview and detects multi-modal distributions",
    ],
    formulaOrDetails:
      "Mean = `Σx / n`. Sample Standard Deviation `s = √(Σ(x - x̄)² / (n - 1))`. Population Standard Deviation `σ = √(Σ(x - μ)² / n)`.",
    faq: [
      {
        question: "When should I look at Median instead of Mean?",
        answer:
          "Use Median whenever extreme outliers exist (such as salaries, housing prices, or API p50 latency) because one very large number pulls the arithmetic mean upward.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "fraction-calculator",
    slug: "fraction-calculator",
    title: "Fraction Calculator & Simplifier",
    shortTitle: "Fraction Calculator",
    shortDescription:
      "Add, subtract, multiply, divide, and simplify fractions with decimal and mixed-number results.",
    description:
      "Perform exact fraction arithmetic with automatic GCD reduction, LCD step-by-step display, mixed-number conversion, and decimal equivalents.",
    category: "calculators",
    engineGroup: "calculators",
    icon: "Divide",
    keywords: ["fraction calculator", "simplify fractions", "add fractions online", "fraction to decimal"],
    synonyms: ["multiply fractions", "mixed number converter"],
    relatedTools: ["ratio-calculator", "percentage-calculator", "average-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Fraction Calculator Online — Add, Subtract, Multiply, Divide & Simplify",
    seoDescription:
      "Add, subtract, multiply, and divide fractions with step-by-step GCD simplification, mixed-number form, and exact decimal equivalents.",
    introduction:
      "Solve exact rational math without rounding errors. Enter any two fractions and choose `+`, `−`, `×`, or `÷` to see the reduced fraction, mixed number, and decimal result.",
    howToUse: [
      "Enter numerator and denominator for both fractions.",
      "Choose the operation (`+`, `−`, `×`, `÷`).",
      "View the simplified fraction, mixed-number representation, decimal value, and reduction steps.",
    ],
    features: [
      "Exact integer arithmetic reduced automatically by Greatest Common Divisor",
      "Displays improper fraction, mixed number, and decimal equivalent simultaneously",
      "Clear denominator-zero validation",
    ],
    formulaOrDetails:
      "Addition: `a/b + c/d = (ad + bc) / bd`, then divide numerator and denominator by `gcd(|num|, |den|)`.",
    faq: [
      {
        question: "How is a fraction simplified to lowest terms?",
        answer:
          "Both the numerator and denominator are divided by their Greatest Common Divisor (GCD), computed using Euclid's algorithm.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "number-to-words",
    slug: "number-to-words",
    title: "Number to Words Converter (Indian & International)",
    shortTitle: "Number to Words",
    shortDescription:
      "Convert numbers into words in Indian (Lakh/Crore) or International (Million/Billion) systems + Currency.",
    description:
      "Spell out any number accurately in Indian numbering (Thousand, Lakh, Crore, Arab) or International numbering (Million, Billion, Trillion), with optional INR Rupees/Paise or USD Dollars/Cents cheque formatting.",
    category: "calculators",
    engineGroup: "calculators",
    icon: "SpellCheck",
    keywords: [
      "number to words converter",
      "rupees in words",
      "lakh crore converter",
      "amount in words for cheque",
    ],
    synonyms: ["convert digits to words", "inr cheque words", "million billion words"],
    relatedTools: ["invoice-calculator", "gst-calculator", "roman-numeral-converter"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Number to Words Converter — Indian (Lakh/Crore) & International + Currency",
    seoDescription:
      "Convert numbers to English words in both Indian (Lakh, Crore) and International (Million, Billion) systems, including Rupees/Paise and Dollars/Cents cheque format.",
    introduction:
      "Writing cheque amounts, legal agreements, and GST invoices accurately in Indian (Lakh/Crore) or International (Million/Billion) phrasing is instant with side-by-side comparison and decimal/currency handling.",
    howToUse: [
      "Type any number (with optional decimal paise/cents).",
      "Select Indian Numbering (Lakh/Crore) or International (Million/Billion), and Plain Words, INR (Rupees), or USD (Dollars).",
      "Click Copy to paste directly into invoices or documents.",
    ],
    features: [
      "Native Indian system (`Thousand`, `Lakh`, `Crore`, `Arab`) and International system (`Million`, `Billion`, `Trillion`)",
      "Cheque-ready currency formatting (`Rupees ... and ... Paise Only` / `Dollars ... and ... Cents Only`)",
      "Side-by-side Indian vs International comma formatting",
    ],
    limitations: "Supports integers up to 15 digits cleanly (standard IEEE-754 safe integer precision).",
    faq: [
      {
        question: "How many lakhs equal one million?",
        answer: "1 Million (1,000,000) equals 10 Lakhs (10,00,000). 1 Crore (1,00,00,000) equals 10 Million.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "roman-numeral-converter",
    slug: "roman-numeral-converter",
    title: "Roman Numeral Converter",
    shortTitle: "Roman Numerals",
    shortDescription:
      "Convert integers (1–3999) to Roman numerals and validate/decode Roman numerals back to numbers.",
    description:
      "Bidirectional standard Roman numeral converter supporting 1 to 3,999 with strict subtractive notation validation (`IV`, `IX`, `XL`, `XC`, `CD`, `CM`) and symbol-by-symbol breakdown.",
    category: "calculators",
    engineGroup: "calculators",
    icon: "Type",
    keywords: ["roman numeral converter", "number to roman numerals", "roman to number"],
    synonyms: ["convert year to roman numerals", "what is MMXXVI"],
    relatedTools: ["number-to-words", "number-system-converter", "fraction-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Roman Numeral Converter Online — Bidirectional Number ↔ Roman (1–3999)",
    seoDescription:
      "Convert numbers (1–3999) to Roman numerals and decode Roman numerals back to integers with strict canonical validation and breakdown.",
    introduction:
      "Quickly convert copyright years, outline headings, or historical dates between Arabic integers and canonical Roman numerals with automatic validation of malformed forms like `IIII` or `VX`.",
    howToUse: [
      "Enter any integer between 1 and 3,999 to convert to Roman numerals.",
      "Or enter a Roman numeral string (e.g. `MMXXVI`) to validate and decode its integer value.",
    ],
    features: [
      "Strict canonical Roman numeral validation rejecting invalid sequences",
      "Shows additive/subtractive token breakdown (e.g. `MM + XX + VI`)",
      "Quick year presets",
    ],
    limitations: "Standard Roman numeral notation covers integers 1 through 3,999.",
    faq: [
      {
        question: "Why is 3,999 (MMMCMXCIX) the standard upper limit?",
        answer:
          "Traditional Roman notation avoids repeating a symbol more than three times (`MMM` = 3,000); larger numbers historically required vinculum overbars.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "tip-split-bill-calculator",
    slug: "tip-split-bill-calculator",
    title: "Tip & Split Bill Calculator",
    shortTitle: "Tip & Split Bill",
    shortDescription:
      "Calculate tip, optional tax, total bill, and exact per-person share in seconds.",
    description:
      "Split restaurant bills, group outings, or team dinners cleanly with preset tip buttons (0%–25%), optional pre-tip tax calculation, rounding toggle, and per-person summary copy.",
    category: "calculators",
    engineGroup: "calculators",
    icon: "Receipt",
    keywords: ["tip calculator", "split bill calculator", "payment split calculator", "restaurant tip"],
    synonyms: ["divide restaurant bill", "bill per person calculator"],
    relatedTools: ["discount-calculator", "percentage-calculator", "gst-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Tip & Split Bill Calculator Online — Per-Person Total & Tip Breakdown",
    seoDescription:
      "Calculate restaurant tips, tax, and exact per-person bill splits instantly. Supports custom tip percentages, group size, and clean copyable summaries.",
    introduction:
      "Take the friction out of splitting dinner or team outing bills. Enter the subtotal, pick a tip percentage and number of people, and immediately see each person's tip and final share.",
    howToUse: [
      "Enter the bill subtotal and optional tax percentage.",
      "Select a tip preset (0%, 5%, 10%, 15%, 18%, 20%) or enter a custom rate, and set the number of people.",
      "Review the exact Total, Tip Amount, and Per-Person Share.",
    ],
    features: [
      "Instant preset tip buttons plus custom percentage support",
      "Optional round-up-per-person mode for easier cash or UPI splitting",
      "One-click copyable summary text for WhatsApp/group chats",
    ],
    faq: [
      {
        question: "Is tip calculated on the pre-tax subtotal?",
        answer:
          "Yes — by default tip is applied to the pre-tax subtotal so you don't tip on top of sales tax or GST.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "discount-calculator",
    slug: "discount-calculator",
    title: "Discount & Double-Discount Calculator",
    shortTitle: "Discount Calculator",
    shortDescription:
      "Calculate sale price, stacked extra discounts, optional tax, and exact savings.",
    description:
      "Compute final checkout prices after percentage discounts — including stacked promo codes (e.g. 30% off + extra 10% coupon) and optional GST/sales tax.",
    category: "calculators",
    engineGroup: "calculators",
    icon: "Tag",
    keywords: [
      "discount calculator",
      "sale price calculator",
      "double discount calculator",
      "percentage off calculator",
    ],
    synonyms: ["how much is 25% off", "stacked coupon price calculator"],
    relatedTools: ["percentage-calculator", "gst-calculator", "profit-margin-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Discount Calculator Online — Final Price, Stacked Coupons & Tax",
    seoDescription:
      "Calculate sale price, exact amount saved, stacked double discounts (e.g. 30% + extra 10%), and final taxed checkout totals instantly.",
    introduction:
      "Stacked discounts like '30% off + extra 10% coupon' do not equal 40% off — the second discount applies to the already-reduced price (effectively 37% off). Compute the exact final price and total effective discount percentage instantly.",
    howToUse: [
      "Enter the original price and primary discount percentage.",
      "Optionally enter a second stacked discount percentage and tax/GST rate.",
      "Review Final Price, Total Savings, and Effective Combined Discount %.",
    ],
    features: [
      "Handles single and stacked double discounts accurately",
      "Shows exact Effective Discount % so stacked sales are transparent",
      "Optional post-discount tax/GST calculation",
    ],
    formulaOrDetails:
      "Double discount price = `Original × (1 - d1/100) × (1 - d2/100)`. Effective discount = `(1 - (1 - d1/100)(1 - d2/100)) × 100%`.",
    faq: [
      {
        question: "Why isn't 20% off plus an extra 10% off equal to 30% off?",
        answer:
          "The second 10% applies to the 80% remaining price (8% of the original), resulting in a total effective discount of 28%.",
      },
    ],
    lastUpdated: UPDATED,
  },

  // =========================================================================
  // FINANCE & BUSINESS TOOLS (8)
  // =========================================================================
  {
    id: "emi-calculator",
    slug: "emi-calculator",
    title: "EMI & Loan Amortization Calculator",
    shortTitle: "EMI Calculator",
    shortDescription:
      "Calculate monthly loan EMI, total interest, visual principal/interest split & exportable amortization schedule.",
    description:
      "Plan home loans, car loans, or personal loans with exact monthly EMI, total interest payable, visual principal-vs-interest breakdown, and an interactive yearly/monthly amortization schedule exportable to CSV.",
    category: "finance-tools",
    engineGroup: "finance",
    icon: "Landmark",
    keywords: [
      "emi calculator",
      "loan calculator",
      "home loan emi calculator",
      "amortization schedule calculator",
    ],
    synonyms: ["monthly loan installment", "car loan emi", "calculate loan repayment"],
    relatedTools: ["interest-calculator", "salary-calculator", "gst-calculator", "profit-margin-calculator"],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "EMI Calculator Online — Monthly Loan Payment & Amortization Schedule",
    seoDescription:
      "Calculate monthly loan EMI, total interest, total repayment, and view a complete year-by-year or month-by-month amortization schedule with CSV export.",
    introduction:
      "Before committing to a home, auto, or business loan, understanding how much of every installment pays interest versus principal can save lakhs over the tenure. Adjust loan amount, interest rate, and tenure to inspect your full amortization table locally.",
    howToUse: [
      "Enter Principal Loan Amount, Annual Interest Rate (%), and Loan Tenure (in Years or Months).",
      "Inspect Monthly EMI, Total Interest Payable, Total Repayment, and the principal-vs-interest visual bar.",
      "Toggle between Yearly and Monthly amortization schedules and export the schedule to CSV if needed.",
    ],
    features: [
      "Standard reducing-balance EMI formula matching Indian and international banks",
      "Visual Principal vs. Interest share bar and currency selector (INR `₹` / USD `$` / EUR `€`)",
      "Complete Yearly and Monthly amortization tables with CSV export",
    ],
    formulaOrDetails:
      "`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`, where `P` = principal, `r` = monthly rate (`annualRate / 12 / 100`), and `n` = total monthly installments.",
    limitations:
      "Assumes a fixed interest rate over the loan tenure and excludes bank processing fees, prepayment charges, or insurance.",
    faq: [
      {
        question: "Why is interest higher during the early years of an EMI schedule?",
        answer:
          "Under reducing-balance amortization, each month's interest is computed on the remaining principal balance, which is largest at the beginning and drops steadily as principal is repaid.",
      },
      {
        question: "How does tenure affect total interest paid?",
        answer:
          "Extending loan tenure lowers the monthly EMI, but because interest accrues over more months, total interest paid increases substantially.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "gst-calculator",
    slug: "gst-calculator",
    title: "GST Calculator (Exclusive & Inclusive) + GSTIN Validator",
    shortTitle: "GST Calculator",
    shortDescription:
      "Add or remove Indian GST (5%, 12%, 18%, 28%), split CGST/SGST vs IGST & validate 15-char GSTIN format.",
    description:
      "Calculate GST-exclusive and GST-inclusive invoice amounts with automatic CGST + SGST (intra-state) or IGST (inter-state) splits — plus a built-in Indian 15-character GSTIN format & checksum validator.",
    category: "finance-tools",
    engineGroup: "finance",
    icon: "IndianRupee",
    keywords: [
      "gst calculator",
      "reverse gst calculator",
      "tax percentage calculator",
      "gstin validator",
      "cgst sgst calculator",
    ],
    synonyms: ["remove gst from total", "add 18% gst", "verify gst number format"],
    relatedTools: ["invoice-calculator", "profit-margin-calculator", "number-to-words", "discount-calculator"],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "GST Calculator India — Exclusive/Inclusive, CGST/SGST Split & GSTIN Validator",
    seoDescription:
      "Calculate GST exclusive (add GST) and inclusive (remove GST) amounts for 5%, 12%, 18%, 28% or custom slabs with CGST/SGST/IGST breakdown and GSTIN checksum validator.",
    introduction:
      "Built for Indian founders, freelancers, agencies, and accountants issuing tax invoices. Instantly add GST to a base quote or reverse-calculate the pre-tax amount from a GST-inclusive payment, and validate client GSTIN syntax before raising invoices.",
    howToUse: [
      "Choose Add GST (Exclusive) or Remove GST (Inclusive), enter the amount, and select a slab (5%, 12%, 18%, 28%, or custom).",
      "Review Base Amount, CGST (half), SGST (half), IGST (full), and Final Invoice Total.",
      "Use the GSTIN Format Validator panel to check a 15-character GSTIN's state code, PAN structure, and mod-36 check digit.",
    ],
    features: [
      "Add GST (exclusive) and Reverse GST (inclusive) modes with all Indian slabs + custom %",
      "Automatic CGST / SGST (50/50 intra-state) and IGST (inter-state) breakdown",
      "Built-in 15-character GSTIN syntax, state-code, and checksum verifier",
    ],
    formulaOrDetails:
      "Exclusive: `GST = Base × Rate / 100`. Inclusive (Reverse): `Base = Total / (1 + Rate / 100)` and `GST = Total − Base`.",
    limitations:
      "GSTIN check validates the 15-character structure, state code, and mod-36 check character offline; it does not query the live government GST portal for active/cancelled registration status.",
    faq: [
      {
        question: "How do I reverse-calculate 18% GST from a ₹1,180 inclusive total?",
        answer:
          "Divide by `1.18`: `₹1,180 / 1.18 = ₹1,000` base amount and `₹180` GST (`₹90` CGST + `₹90` SGST). Subtracting 18% directly from ₹1,180 would be incorrect.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "interest-calculator",
    slug: "interest-calculator",
    title: "Simple & Compound Interest Calculator",
    shortTitle: "Interest Calculator",
    shortDescription:
      "Compare Simple vs. Compound Interest with monthly contributions and year-by-year growth schedule.",
    description:
      "Project savings, fixed deposits, or investment growth with side-by-side Simple Interest vs. Compound Interest comparison, configurable compounding frequency (Daily, Monthly, Quarterly, Annually), optional monthly SIP contributions, and an annual growth table.",
    category: "finance-tools",
    engineGroup: "finance",
    icon: "TrendingUp",
    keywords: [
      "interest calculator",
      "simple interest calculator",
      "compound interest calculator",
      "sip growth calculator",
    ],
    synonyms: ["fd compound interest", "calculate ci vs si", "investment growth projection"],
    relatedTools: ["emi-calculator", "salary-calculator", "percentage-calculator", "profit-margin-calculator"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Simple & Compound Interest Calculator Online — Year-by-Year Schedule",
    seoDescription:
      "Calculate Simple and Compound Interest side by side with daily, monthly, quarterly, or annual compounding, optional monthly contributions, and a yearly growth schedule.",
    introduction:
      "Visualize the compounding gap between Simple Interest and Compound Interest over time — with optional recurring monthly contributions so you can model both lump-sum deposits and SIP-style savings.",
    howToUse: [
      "Enter Initial Principal, Annual Interest Rate (%), Duration in years, and Compounding Frequency.",
      "Optionally add a recurring Monthly Contribution.",
      "Compare Compound Final Value vs. Simple Interest and review the year-by-year growth schedule.",
    ],
    features: [
      "Side-by-side Simple Interest vs. Compound Interest comparison",
      "Supports Annual, Semi-Annual, Quarterly, Monthly, and Daily compounding",
      "Optional recurring monthly contribution modeling with annual breakdown table",
    ],
    formulaOrDetails:
      "Simple Interest: `A = P(1 + rt)`. Compound Interest: `A = P(1 + r/n)^(nt)` (plus monthly contribution compounding when enabled).",
    faq: [
      {
        question: "How much difference does quarterly vs. annual compounding make?",
        answer:
          "More frequent compounding earns interest on accrued interest sooner, raising the Effective Annual Rate (EAR) — for example, 10% nominal compounded quarterly equals ~10.38% effective annual yield.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "salary-calculator",
    slug: "salary-calculator",
    title: "Salary, Hourly Rate & Hike Calculator",
    shortTitle: "Salary & Hike Calculator",
    shortDescription:
      "Convert hourly, daily, monthly, and annual salaries or calculate your new package after a salary hike.",
    description:
      "Switch smoothly between Hourly, Weekly, Monthly, and Annual compensation based on your actual working hours and days — plus calculate new CTC and monthly jump from any salary hike percentage.",
    category: "finance-tools",
    engineGroup: "finance",
    icon: "Wallet",
    keywords: [
      "salary calculator",
      "hourly to monthly salary converter",
      "monthly to annual salary converter",
      "salary hike calculator",
    ],
    synonyms: ["ctc to monthly", "calculate appraisal hike %", "annual to hourly pay"],
    relatedTools: ["commission-calculator", "emi-calculator", "percentage-calculator", "project-cost-calculator"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Salary Calculator — Hourly/Monthly/Annual Converter & Appraisal Hike %",
    seoDescription:
      "Convert hourly, daily, monthly, and annual salaries with configurable workweeks, or compute your new package and hike percentage during job offers and appraisals.",
    introduction:
      "Evaluating a freelance hourly contract against a full-time annual offer, or checking what a 22% appraisal adds to your monthly pay? Convert across every pay cadence and compute offer hike percentages instantaneously.",
    howToUse: [
      "In the Salary Converter tab, enter any amount, choose its period (Hourly/Daily/Monthly/Annual), and set hours per week.",
      "Switch to the Salary Hike Calculator tab to compute new salary from a hike % — or find the exact hike % between current and offered CTC.",
    ],
    features: [
      "Instant Hourly ↔ Daily ↔ Weekly ↔ Bi-weekly ↔ Monthly ↔ Annual breakdown",
      "Bidirectional Hike Calculator (find new salary OR find exact % hike between two offers)",
      "Currency selector (`₹`, `$`, `€`, `£`)",
    ],
    limitations: "Calculates gross compensation before income tax, PF, or employer-specific deductions.",
    faq: [
      {
        question: "How many working hours are assumed in a full-time year?",
        answer:
          "At 40 hours/week across 52 weeks, a standard full-time year equals 2,080 hours (editable if your schedule is 45 hours/week or includes unpaid leave).",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "profit-margin-calculator",
    slug: "profit-margin-calculator",
    title: "Profit Margin, Markup & Break-Even Calculator",
    shortTitle: "Profit Margin & Break-Even",
    shortDescription:
      "Calculate gross profit, profit margin %, markup % from cost/revenue, and unit break-even point.",
    description:
      "Model product and service profitability cleanly — compute gross margin vs. markup percentages side-by-side and determine exact break-even sales units & revenue from fixed and variable costs.",
    category: "finance-tools",
    engineGroup: "finance",
    icon: "TrendingUp",
    keywords: [
      "profit margin calculator",
      "markup calculator",
      "break even calculator",
      "profit calculator",
    ],
    synonyms: ["margin vs markup", "gross margin formula", "break even units"],
    relatedTools: ["gst-calculator", "discount-calculator", "invoice-calculator", "commission-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Profit Margin, Markup & Break-Even Calculator Online",
    seoDescription:
      "Calculate gross profit, profit margin %, markup %, and break-even sales volume & revenue from fixed and variable costs. Built for founders and e-commerce sellers.",
    introduction:
      "Confusing markup with margin is one of the most common pricing mistakes in commerce and SaaS agencies: a 50% markup produces only a 33.3% gross margin. Compute both metrics simultaneously and find your exact break-even threshold.",
    howToUse: [
      "Enter Cost Price and Selling Price (or enter Cost + Target Margin % to solve required Selling Price).",
      "Switch to the Break-Even tab and enter Fixed Costs, Variable Cost per Unit, and Unit Selling Price.",
    ],
    features: [
      "Solves Profit, Gross Margin %, and Markup % side by side",
      "Target-Margin Reverse Pricing mode (enter desired margin % → get exact selling price)",
      "Dedicated Break-Even Units, Contribution Margin, and Break-Even Revenue calculator",
    ],
    formulaOrDetails:
      "Margin % = `((Revenue − Cost) / Revenue) × 100`. Markup % = `((Revenue − Cost) / Cost) × 100`. Break-Even Units = `Fixed Costs / (Price − Variable Cost)`.",
    faq: [
      {
        question: "What is the difference between Profit Margin and Markup?",
        answer:
          "Margin expresses profit as a percentage of Selling Price (`Revenue`), whereas Markup expresses profit as a percentage of `Cost`. Margin is always lower than Markup for any profitable sale.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "invoice-calculator",
    slug: "invoice-calculator",
    title: "Invoice & Tax Subtotal Calculator",
    shortTitle: "Invoice Calculator",
    shortDescription:
      "Build multi-line invoice totals with quantities, rates, discounts, tax/GST, and printable summary.",
    description:
      "Add unlimited line items with quantity and unit rate, apply invoice-level discount and GST/VAT percentage, spell out the grand total in words, and copy or print a clean invoice calculation sheet.",
    category: "finance-tools",
    engineGroup: "finance",
    icon: "Receipt",
    keywords: ["invoice calculator", "bill total calculator", "gst invoice subtotal"],
    synonyms: ["calculate invoice line items", "freelance invoice totals"],
    relatedTools: ["gst-calculator", "number-to-words", "project-cost-calculator", "commission-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Online Invoice Calculator — Multi-Line Items, Discount, GST & Totals",
    seoDescription:
      "Calculate multi-line invoice subtotals, discounts, GST/tax, and grand totals directly in your browser with copyable summary and print support.",
    introduction:
      "Verify multi-line client invoices before sending them out. Add or remove deliverable line items, apply percentage discounts and tax rates, and copy a clean text summary or print directly.",
    howToUse: [
      "Add line items with description, quantity, and unit price.",
      "Set optional invoice discount % and GST / VAT tax %.",
      "Copy the formatted breakdown or print the clean summary.",
    ],
    features: [
      "Dynamic multi-line item rows with instant line & grand total calculation",
      "Supports currency selection (`₹`, `$`, `€`, `£`), discounts, and tax percentage",
      "One-click copyable plain-text invoice breakdown",
    ],
    faq: [
      {
        question: "Is invoice tax applied before or after the discount?",
        answer: "Tax is calculated on the discounted taxable subtotal (`Subtotal − Discount`), matching standard GST and VAT accounting rules.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "commission-calculator",
    slug: "commission-calculator",
    title: "Commission & Freelance Hourly Rate Calculator",
    shortTitle: "Commission & Freelance Rate",
    shortDescription:
      "Calculate sales commissions or determine your ideal freelance hourly & daily consulting rate.",
    description:
      "Two practical revenue planners in one tool: calculate flat or base+commission sales payouts, and compute the exact freelance hourly/day rate required to hit your target annual income after overhead and non-billable time.",
    category: "finance-tools",
    engineGroup: "finance",
    icon: "Briefcase",
    keywords: [
      "commission calculator",
      "freelance hourly rate calculator",
      "consulting rate calculator",
      "sales commission",
    ],
    synonyms: ["what should i charge per hour freelance", "calculate agency commission"],
    relatedTools: ["salary-calculator", "project-cost-calculator", "profit-margin-calculator", "invoice-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Sales Commission & Freelance Hourly Rate Calculator Online",
    seoDescription:
      "Calculate sales commission payouts or compute your sustainable freelance hourly and day rates factoring in billable utilization, vacations, and business expenses.",
    introduction:
      "Many freelancers underprice themselves by dividing a desired annual salary by 2,080 hours — forgetting vacations, business overhead, and non-billable sales/admin time. Calculate sustainable hourly & day rates alongside a dedicated sales commission payout tab.",
    howToUse: [
      "Use the Freelance Rate tab to enter Target Annual Net Income, Annual Overhead Expenses, Vacation Weeks, and Billable Utilization % (typically 60–75%).",
      "Or use the Sales Commission tab to compute commission payouts and net seller take-home.",
    ],
    features: [
      "Accounts for non-billable admin/marketing hours, paid leave, and software/office overhead",
      "Outputs Hourly Rate, Day Rate (8h), Weekly Retainer, and Monthly Retainer",
      "Dedicated Sales Commission calculator with optional base salary + commission split",
    ],
    formulaOrDetails:
      "Billable Hours/Year = `(52 − VacationWeeks) × HoursPerWeek × (Utilization% / 100)`. Hourly Rate = `(TargetIncome + Overhead) / BillableHours`.",
    faq: [
      {
        question: "What is a realistic billable utilization rate for an independent consultant?",
        answer:
          "Most solo engineers and consultants achieve 60%–75% billable utilization once client discovery, proposals, invoicing, and learning are factored in.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "project-cost-calculator",
    slug: "project-cost-calculator",
    title: "Software Project Cost & Sprint Estimator",
    shortTitle: "Project Cost Estimator",
    shortDescription:
      "Estimate software build budgets across engineering roles, hours, cloud buffer, and contingency %.",
    description:
      "Plan realistic web app, SaaS, or API engineering budgets by adding role allocations (Architect, Full-Stack, UI/UX, QA, DevOps), hourly/day rates, and risk contingency buffer.",
    category: "finance-tools",
    engineGroup: "finance",
    icon: "Briefcase",
    keywords: [
      "project cost calculator",
      "software project estimator",
      "app development budget calculator",
      "sprint cost calculator",
    ],
    synonyms: ["estimate website build cost", "saas mvp budget planner"],
    relatedTools: ["commission-calculator", "invoice-calculator", "profit-margin-calculator", "date-difference-calculator"],
    isNew: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Software Project Cost & Sprint Budget Estimator Online",
    seoDescription:
      "Estimate software development budgets across roles, sprint hours, fixed infrastructure costs, and contingency buffers. Built for technical founders and agencies.",
    introduction:
      "Software budgets rarely fail on base coding hours — they fail when architecture, QA, DevOps deployment, and scope contingency are omitted. Model role-based hours and contingency buffers clearly before proposing a timeline or fixed-price quote.",
    howToUse: [
      "Customize team roles, estimated hours, and hourly rates (or use SaaS MVP / Marketing Site presets).",
      "Add fixed tooling/cloud costs and choose a Contingency Buffer % (10%–25% recommended).",
      "Inspect Subtotal, Contingency Reserve, Grand Total, and copy the structured proposal breakdown.",
    ],
    features: [
      "Role-by-role hour and rate breakdown with quick MVP & API project presets",
      "Configurable contingency buffer percentage and fixed infrastructure expenses",
      "Estimated calendar sprint weeks indicator + copyable proposal summary",
    ],
    faq: [
      {
        question: "How much contingency buffer should software estimates include?",
        answer:
          "For well-scoped projects, 10–15% is standard. For greenfield MVPs or third-party API integrations with unknown edge cases, 20–25% protects delivery quality.",
      },
    ],
    lastUpdated: UPDATED,
  },
];
