// Full learning content for every topic:
// formulas, concept overview, freq-asked types, solved examples
// This file is READ-ONLY reference — never write test scores here

export const TOPIC_CONTENT = {

  /* ─────────────────────────── QUANTITATIVE ─────────────────────── */

  number_system: {
    title: 'Number System',
    why: 'Every TCS NQT, Infosys, Wipro, and Amrita paper has 4–6 questions from this topic. It is the foundation of all arithmetic.',
    concepts: [
      {
        name: 'Types of Numbers',
        body: `Natural Numbers: 1, 2, 3 … (positive integers)
Whole Numbers: 0, 1, 2, 3 …
Integers: … −3, −2, −1, 0, 1, 2, 3 …
Rational Numbers: can be written as p/q where q ≠ 0
Irrational Numbers: √2, π — cannot be expressed as p/q
Prime Numbers: divisible only by 1 and itself (2, 3, 5, 7, 11 …)
Composite Numbers: more than two factors (4, 6, 8, 9 …)
Co-prime Numbers: pairs with HCF = 1 (e.g., 8 & 9)`,
      },
      {
        name: 'Divisibility Rules',
        body: `÷ 2  → last digit is 0, 2, 4, 6, or 8
÷ 3  → sum of digits divisible by 3
÷ 4  → last 2 digits divisible by 4
÷ 5  → last digit is 0 or 5
÷ 6  → divisible by both 2 and 3
÷ 7  → double last digit, subtract from rest; repeat
÷ 8  → last 3 digits divisible by 8
÷ 9  → sum of digits divisible by 9
÷ 11 → (sum of odd-position digits) − (sum of even-position digits) divisible by 11`,
      },
    ],
    formulas: [
      { label: 'Sum of first n natural numbers', formula: 'n(n+1)/2' },
      { label: 'Sum of squares of first n natural numbers', formula: 'n(n+1)(2n+1)/6' },
      { label: 'Sum of cubes of first n natural numbers', formula: '[n(n+1)/2]²' },
      { label: 'Count of factors of N = a^p × b^q × c^r', formula: '(p+1)(q+1)(r+1)' },
      { label: 'Sum of all factors of N = a^p', formula: '(a^(p+1) − 1)/(a − 1)' },
      { label: 'Count of co-prime numbers to N (Euler\'s totient)', formula: 'N × Π(1 − 1/p) for each prime factor p' },
      { label: 'Units digit of a^n cycles with period', formula: 'Find units digit of base, pattern repeats every 4 powers' },
    ],
    freqTypes: [
      {
        type: 'Find units digit of large powers',
        approach: 'Identify units digit of base → find its cyclicity (usually 4) → compute exponent mod 4 → pick matching power.',
        example: {
          q: 'Find the units digit of 7^95.',
          steps: ['Units digit of 7 has cycle: 7¹→7, 7²→9, 7³→3, 7⁴→1 (cycle of 4)', '95 mod 4 = 3', 'So units digit = units digit of 7³ = 3'],
          answer: '3',
        },
      },
      {
        type: 'Remainder problems',
        approach: 'Use (a × b) mod m = ((a mod m) × (b mod m)) mod m. For large powers use Fermat\'s little theorem or pattern.',
        example: {
          q: 'What is the remainder when 2^100 is divided by 3?',
          steps: ['2^1 mod 3 = 2', '2^2 mod 3 = 1', 'Pattern repeats every 2', '100 is even → remainder = 1'],
          answer: '1',
        },
      },
      {
        type: 'Count of trailing zeros in n!',
        approach: 'Trailing zeros come from factors of 10 = 2×5. Count of 5s is the bottleneck.',
        example: {
          q: 'How many trailing zeros in 100!?',
          steps: ['⌊100/5⌋ = 20', '⌊100/25⌋ = 4', '⌊100/125⌋ = 0', 'Total = 24'],
          answer: '24',
        },
      },
      {
        type: 'Factors and co-prime count',
        approach: 'Factorize into primes, apply (p+1)(q+1)… formula for factor count.',
        example: {
          q: 'How many factors does 360 have?',
          steps: ['360 = 2³ × 3² × 5¹', '(3+1)(2+1)(1+1) = 4×3×2 = 24'],
          answer: '24',
        },
      },
    ],
  },

  hcf_lcm: {
    title: 'HCF & LCM',
    why: 'HCF/LCM appears in TCS NQT Numerical Ability, Infosys Pseudocode rounds, and Wipro NLET. Direct formula application — easy marks.',
    concepts: [
      {
        name: 'Definitions',
        body: `HCF (GCD): Largest number that divides all given numbers exactly.
LCM: Smallest number divisible by all given numbers.
Key relation: HCF × LCM = Product of two numbers (for exactly two numbers only).`,
      },
      {
        name: 'Methods to find HCF',
        body: `1. Factor method: Factorize each number, take common prime factors with lowest powers.
2. Division method: Divide larger by smaller, then divisor by remainder — repeat until remainder is 0.
3. For fractions: HCF = HCF(numerators) / LCM(denominators)`,
      },
    ],
    formulas: [
      { label: 'HCF × LCM', formula: '= Product of two numbers (N₁ × N₂)' },
      { label: 'HCF of fractions', formula: 'HCF(numerators) / LCM(denominators)' },
      { label: 'LCM of fractions', formula: 'LCM(numerators) / HCF(denominators)' },
      { label: 'Largest number dividing a, b, c leaving same remainder r', formula: 'HCF(a−b, b−c, a−c)' },
      { label: 'Largest number dividing a, b, c leaving remainders p, q, r', formula: 'HCF(a−p, b−q, c−r)' },
      { label: 'Smallest number divisible by a, b, c leaving remainder r', formula: 'LCM(a, b, c) + r' },
    ],
    freqTypes: [
      {
        type: 'Find the largest number dividing with same remainder',
        approach: 'Find differences between pairs, then HCF of those differences.',
        example: {
          q: 'Find the largest number which divides 245, 1025, and 605 leaving the same remainder.',
          steps: ['1025 − 245 = 780', '605 − 245 = 360', '1025 − 605 = 420', 'HCF(780, 360, 420) = HCF(780,360) = 60, then HCF(60,420) = 60'],
          answer: '60',
        },
      },
      {
        type: 'LCM word problem (bells/signals)',
        approach: 'Find LCM of all intervals to get when they coincide again.',
        example: {
          q: 'Three bells ring at intervals of 6, 8, and 12 minutes. When will they next ring together if they rang at 12:00?',
          steps: ['LCM(6, 8, 12)', '= 24 minutes', '12:00 + 24 min = 12:24'],
          answer: '12:24',
        },
      },
    ],
  },

  percentage: {
    title: 'Percentage',
    why: 'Percentage is used in Profit/Loss, SI/CI, and Data Interpretation. TCS and Infosys both test this directly and as part of mixed problems.',
    concepts: [
      {
        name: 'Core Concept',
        body: `Percentage = (Part / Whole) × 100
To convert fraction to %: multiply by 100
To convert % to fraction: divide by 100
x% of y = y% of x  ← very useful shortcut`,
      },
      {
        name: 'Percentage Change',
        body: `% Increase = (Increase / Original) × 100
% Decrease = (Decrease / Original) × 100
Net change when A increases by x% then decreases by x%: net = −x²/100 (always a decrease)`,
      },
    ],
    formulas: [
      { label: 'Percentage', formula: '(Value / Total) × 100' },
      { label: 'Value from percentage', formula: '(Percentage / 100) × Total' },
      { label: '% change', formula: '[(New − Old) / Old] × 100' },
      { label: 'Successive % changes of a% then b%', formula: 'Net = a + b + ab/100' },
      { label: 'To make % calculation: x% of y', formula: '= y% of x (symmetry trick)' },
      { label: 'If price rises by r%, consumption must fall by', formula: '[r/(100+r)] × 100 to keep expenditure constant' },
      { label: 'Population after n years at r% growth', formula: 'P × (1 + r/100)^n' },
    ],
    freqTypes: [
      {
        type: 'Successive percentage changes',
        approach: 'Apply formula a + b + ab/100. Negative for decrease.',
        example: {
          q: 'A price increased by 20% then decreased by 20%. Net change?',
          steps: ['a = +20, b = −20', 'Net = 20 + (−20) + (20 × −20)/100', '= 0 − 4 = −4%'],
          answer: '4% decrease',
        },
      },
      {
        type: '% of one number is % of another',
        approach: 'Set up equation and solve. Use symmetry: x% of y = y% of x.',
        example: {
          q: 'What percent of 64 is 48?',
          steps: ['(48/64) × 100 = 75%'],
          answer: '75%',
        },
      },
      {
        type: 'Expenditure constant problems',
        approach: 'Use [r/(100+r)]×100 formula for price rise; [r/(100−r)]×100 for price fall.',
        example: {
          q: 'If the price of sugar rises by 25%, by what % must a housewife reduce consumption to keep expenditure unchanged?',
          steps: ['[25/(100+25)] × 100', '= 25/125 × 100 = 20%'],
          answer: '20%',
        },
      },
    ],
  },

  profit_loss: {
    title: 'Profit & Loss',
    why: 'Direct questions in TCS NQT and Infosys. Marked as easy-to-medium but students lose marks due to wrong CP/SP identification.',
    concepts: [
      {
        name: 'Core Terms',
        body: `Cost Price (CP): Price at which item is bought (includes overhead if mentioned)
Selling Price (SP): Price at which item is sold
Profit = SP − CP (when SP > CP)
Loss = CP − SP (when CP > SP)
Marked Price (MP): Label price before discount
Discount = MP − SP`,
      },
    ],
    formulas: [
      { label: 'Profit %', formula: '[(SP − CP) / CP] × 100' },
      { label: 'Loss %', formula: '[(CP − SP) / CP] × 100' },
      { label: 'SP when profit% known', formula: 'CP × (100 + Profit%) / 100' },
      { label: 'SP when loss% known', formula: 'CP × (100 − Loss%) / 100' },
      { label: 'CP when SP and profit% known', formula: 'SP × 100 / (100 + Profit%)' },
      { label: 'CP when SP and loss% known', formula: 'SP × 100 / (100 − Loss%)' },
      { label: 'Discount %', formula: '[(MP − SP) / MP] × 100' },
      { label: 'SP after discount', formula: 'MP × (100 − Discount%) / 100' },
      { label: 'Successive discounts d1% then d2%', formula: 'Net = d1 + d2 − d1×d2/100' },
      { label: 'Profit on false weights', formula: '[(True weight − False weight) / False weight] × 100' },
      { label: 'Break-even when buying x% more and selling at y% profit', formula: 'No-loss: x = y' },
    ],
    freqTypes: [
      {
        type: 'Find CP or SP from given profit/loss %',
        approach: 'Identify what is known (CP or SP), apply the multiplier formula.',
        example: {
          q: 'An article is sold for ₹1404 at a profit of 8%. Find the CP.',
          steps: ['SP = CP × 108/100', 'CP = 1404 × 100/108 = 1300'],
          answer: '₹1300',
        },
      },
      {
        type: 'Dishonest dealer using false weights',
        approach: 'Profit = (True weight − False weight) / False weight × 100.',
        example: {
          q: 'A shopkeeper uses 900g instead of 1kg. What is his profit %?',
          steps: ['(1000 − 900) / 900 × 100', '= 100/900 × 100 = 11.11%'],
          answer: '11.11%',
        },
      },
    ],
  },

  simple_compound: {
    title: 'Simple & Compound Interest',
    why: 'Banking and finance questions. Infosys asks 2–3 CI questions. Key: know when to use SI vs CI and how to compute difference.',
    concepts: [
      {
        name: 'Simple Interest',
        body: `Interest calculated only on the principal every year.
SI = P × R × T / 100
Amount = P + SI`,
      },
      {
        name: 'Compound Interest',
        body: `Interest calculated on principal + accumulated interest.
Amount = P(1 + R/100)^T
CI = Amount − P
For half-yearly: A = P(1 + R/200)^(2T)
For quarterly: A = P(1 + R/400)^(4T)`,
      },
    ],
    formulas: [
      { label: 'Simple Interest', formula: 'SI = PRT/100' },
      { label: 'Amount (SI)', formula: 'A = P(1 + RT/100)' },
      { label: 'Compound Interest Amount', formula: 'A = P(1 + R/100)^T' },
      { label: 'CI (annual)', formula: 'CI = P[(1 + R/100)^T − 1]' },
      { label: 'Difference CI − SI for 2 years', formula: 'P(R/100)²' },
      { label: 'Difference CI − SI for 3 years', formula: 'P(R/100)²(3 + R/100)' },
      { label: 'Rule of 72 (doubling time)', formula: 'Years to double ≈ 72/R' },
      { label: 'Effective rate for half-yearly R%', formula: 'Effective annual = (1 + R/200)² − 1 × 100' },
    ],
    freqTypes: [
      {
        type: 'Find CI when rate and time given',
        approach: 'Compute A = P(1+R/100)^T, then CI = A − P.',
        example: {
          q: 'CI on ₹8000 at 5% per annum for 3 years?',
          steps: ['A = 8000 × (1.05)³ = 8000 × 1.157625 = 9261', 'CI = 9261 − 8000 = 1261'],
          answer: '₹1261',
        },
      },
      {
        type: 'Difference between CI and SI',
        approach: 'For 2 years use P(R/100)². For 3 years use P(R/100)²(3 + R/100).',
        example: {
          q: 'Difference between CI and SI on ₹5000 at 4% for 2 years?',
          steps: ['Diff = 5000 × (4/100)² = 5000 × 0.0016 = 8'],
          answer: '₹8',
        },
      },
    ],
  },

  time_work: {
    title: 'Time & Work',
    why: 'One of the most-asked topics in every service company (TCS, Wipro, Capgemini). Chain of workers, efficiency, partial work — all variants tested.',
    concepts: [
      {
        name: 'Core Idea',
        body: `If A completes a work in N days → A's 1-day work = 1/N
Combined work rate = sum of individual rates
Total work = 1 unit (use LCM method for cleaner numbers)`,
      },
      {
        name: 'LCM Method',
        body: `Assign total work = LCM of all given days.
Compute each person's work per day.
Add rates when working together.
This avoids fractions — highly recommended for exam.`,
      },
    ],
    formulas: [
      { label: 'A\'s 1-day work', formula: '1/A (if A completes in A days)' },
      { label: 'A+B together 1-day work', formula: '1/A + 1/B' },
      { label: 'Days for A+B together', formula: 'AB/(A+B)' },
      { label: 'If A is x times as fast as B, time taken by A', formula: 'T_B / x' },
      { label: 'A, B, C together then C leaves — remaining by A+B', formula: 'Find work done by A+B+C together first, subtract' },
      { label: 'Wages split (work done ratio)', formula: 'Wages ∝ Work done (or) ∝ 1/(days taken)' },
      { label: 'Efficiency ratio', formula: 'Eff ∝ 1/Time — inverse relationship' },
    ],
    freqTypes: [
      {
        type: 'Two people working together',
        approach: 'Use AB/(A+B) formula or LCM method.',
        example: {
          q: 'A does a work in 10 days, B in 15 days. Together?',
          steps: ['LCM(10,15) = 30 (total work)', 'A/day = 3, B/day = 2', 'Together = 5/day', 'Days = 30/5 = 6'],
          answer: '6 days',
        },
      },
      {
        type: 'Person leaves midway',
        approach: 'Compute work done by all together, then remaining work done by fewer people.',
        example: {
          q: 'A, B, C can do work in 6, 12, 8 days. A leaves after 2 days. B and C finish. How long total?',
          steps: ['LCM(6,12,8) = 24', 'A=4, B=2, C=3 units/day', 'In 2 days all three: 2×9 = 18', 'Remaining = 24−18 = 6 units', 'B+C per day = 5', 'Extra days = 6/5 = 1.2', 'Total = 2+1.2 = 3.2 days'],
          answer: '3.2 days',
        },
      },
      {
        type: 'Work and wages',
        approach: 'Wages proportional to work done. Use rate × time.',
        example: {
          q: 'A and B do work in 12 and 16 days. They work together for 4 days then B finishes. Total wages ₹960. Share of A?',
          steps: ['LCM=48, A/day=4, B/day=3', 'In 4 days together: A does 16, B does 12', 'Remaining=48−28=20, done by B alone', 'B total = 12+20=32, A total=16', 'Ratio 16:32 = 1:2', 'A\'s share = (1/3)×960 = 320'],
          answer: '₹320',
        },
      },
    ],
  },

  pipes_cisterns: {
    title: 'Pipes & Cisterns',
    why: 'Same logic as Time & Work. Filling = positive work, emptying = negative work. TCS NQT frequently pairs this with T&W.',
    concepts: [
      {
        name: 'Core Idea',
        body: `Inlet pipe fills a tank — treated as positive work.
Outlet pipe empties a tank — treated as negative work.
Net rate = sum of fill rates − sum of empty rates.`,
      },
    ],
    formulas: [
      { label: 'Pipe A fills in a hrs, B fills in b hrs — together', formula: 'ab/(a+b) hours' },
      { label: 'Pipe A fills in a hrs, Pipe B empties in b hrs — net fill', formula: '1/a − 1/b (only if a < b, otherwise tank empties)' },
      { label: 'Tank full, B empties — how long to empty with both open', formula: 'ab/(b−a) (b > a)' },
      { label: 'Part filled in t hours when both open', formula: 't × (1/a − 1/b)' },
    ],
    freqTypes: [
      {
        type: 'Inlet and outlet together',
        approach: 'Positive for inlets, negative for outlets. Sum the rates.',
        example: {
          q: 'Pipe A fills in 6h, pipe B empties in 10h. Both open — how long to fill empty tank?',
          steps: ['Net rate = 1/6 − 1/10 = 5/30 − 3/30 = 2/30 = 1/15', 'Time = 15 hours'],
          answer: '15 hours',
        },
      },
    ],
  },

  time_speed_distance: {
    title: 'Time, Speed & Distance',
    why: 'Trains, boats, relative speed — extremely common. TCS NQT has 2–3 problems. Understand relative speed thoroughly.',
    concepts: [
      {
        name: 'Core Relation',
        body: `Speed = Distance / Time
Distance = Speed × Time
Time = Distance / Speed
Always use consistent units: km/hr or m/s.
To convert km/hr → m/s: multiply by 5/18
To convert m/s → km/hr: multiply by 18/5`,
      },
      {
        name: 'Relative Speed',
        body: `Same direction: Relative speed = |S₁ − S₂|
Opposite direction: Relative speed = S₁ + S₂
Train crossing: distance = length of train (+ platform if crossing platform)`,
      },
    ],
    formulas: [
      { label: 'Speed', formula: 'Distance / Time' },
      { label: 'Average speed (two equal distances at u and v)', formula: '2uv/(u+v) — NOT (u+v)/2' },
      { label: 'Train crossing a pole/person', formula: 'Time = Length of Train / Speed of Train' },
      { label: 'Train crossing a platform', formula: 'Time = (Length of Train + Length of Platform) / Speed' },
      { label: 'Two trains (opposite direction) cross each other', formula: 'Time = (L₁+L₂) / (S₁+S₂)' },
      { label: 'Two trains (same direction) cross each other', formula: 'Time = (L₁+L₂) / |S₁−S₂|' },
      { label: 'Boat upstream speed', formula: 'u − v (u=boat speed, v=stream speed)' },
      { label: 'Boat downstream speed', formula: 'u + v' },
      { label: 'Speed of boat in still water', formula: '(downstream + upstream) / 2' },
      { label: 'Speed of current', formula: '(downstream − upstream) / 2' },
    ],
    freqTypes: [
      {
        type: 'Average speed trap',
        approach: 'Never average speeds for equal distances. Use 2uv/(u+v).',
        example: {
          q: 'A goes from A to B at 60 km/hr and returns at 40 km/hr. Average speed?',
          steps: ['2×60×40/(60+40)', '= 4800/100 = 48 km/hr'],
          answer: '48 km/hr',
        },
      },
      {
        type: 'Train crossing',
        approach: 'Identify what distance the train covers: just its own length (pole/person) or length + platform.',
        example: {
          q: 'A 200m train at 72 km/hr crosses a 300m platform. Time?',
          steps: ['Convert: 72 km/hr = 72×5/18 = 20 m/s', 'Distance = 200+300 = 500m', 'Time = 500/20 = 25 sec'],
          answer: '25 seconds',
        },
      },
      {
        type: 'Boats and streams',
        approach: 'Label upstream and downstream speeds. Use addition/subtraction formulas.',
        example: {
          q: 'Boat goes 36km downstream in 3h and 24km upstream in 4h. Speed of stream?',
          steps: ['Downstream speed = 36/3 = 12 km/hr', 'Upstream speed = 24/4 = 6 km/hr', 'Stream speed = (12−6)/2 = 3 km/hr'],
          answer: '3 km/hr',
        },
      },
    ],
  },

  averages: {
    title: 'Averages',
    why: 'Foundation for Data Interpretation. Quick marks in TCS NQT numerical section.',
    concepts: [
      { name: 'Core', body: `Average = Sum of all values / Number of values\nIf average of group A is a and group B is b, combined average lies between a and b (weighted average).` },
    ],
    formulas: [
      { label: 'Average', formula: 'Sum / Count' },
      { label: 'Sum from average', formula: 'Average × Count' },
      { label: 'Combined average of two groups', formula: '(n₁a₁ + n₂a₂)/(n₁+n₂)' },
      { label: 'If one value x replaced by y, new average change', formula: '(y−x)/n' },
      { label: 'Average of first n odd numbers', formula: 'n' },
      { label: 'Average of first n even numbers', formula: 'n+1' },
      { label: 'Average of consecutive integers from a to b', formula: '(a+b)/2' },
    ],
    freqTypes: [
      {
        type: 'Wrong entry correction',
        approach: 'New sum = old sum + (correct − wrong). New average = new sum / n.',
        example: {
          q: 'Average of 10 numbers is 40. One number was read as 52 instead of 25. Correct average?',
          steps: ['Old sum = 400', 'New sum = 400 − 52 + 25 = 373', 'Correct avg = 373/10 = 37.3'],
          answer: '37.3',
        },
      },
    ],
  },

  ratio_proportion: {
    title: 'Ratio & Proportion',
    why: 'Linked with mixtures, partnership, ages. Every campus paper has at least 2 questions.',
    concepts: [
      { name: 'Core', body: `Ratio a:b = a/b. Always reduce to simplest form.\nProportion: a:b = c:d → ad = bc (cross-multiplication)\nInvertendo, Alternendo, Componendo-Dividendo — three key transformations.` },
    ],
    formulas: [
      { label: 'Fourth proportional to a, b, c', formula: 'x = bc/a' },
      { label: 'Third proportional to a, b', formula: 'x = b²/a' },
      { label: 'Mean proportional of a and b', formula: '√(ab)' },
      { label: 'Componendo-Dividendo: if a/b = c/d', formula: '(a+b)/(a−b) = (c+d)/(c−d)' },
      { label: 'Divide X in ratio a:b', formula: 'Parts = Xa/(a+b) and Xb/(a+b)' },
      { label: 'If ratio changes from a:b to c:d after adding k to both', formula: 'Set up equation and solve for original value or k' },
    ],
    freqTypes: [
      {
        type: 'Dividing a sum in ratio',
        approach: 'Total parts = sum of ratio values. Each share = (ratio part / total) × sum.',
        example: {
          q: 'Divide ₹1200 in ratio 3:5.',
          steps: ['Total parts = 8', 'First share = (3/8)×1200 = 450', 'Second share = (5/8)×1200 = 750'],
          answer: '₹450 and ₹750',
        },
      },
    ],
  },

  mixtures: {
    title: 'Mixtures & Alligation',
    why: 'Alligation rule is a shortcut for mixture problems. TCS and Wipro love this topic.',
    concepts: [
      { name: 'Alligation Rule', body: `To mix two ingredients of cost C₁ and C₂ to get mean cost Cm:\nRatio = (C₂ − Cm) : (Cm − C₁)\nAlways: cheaper on left, dearer on right, mean in middle.` },
    ],
    formulas: [
      { label: 'Alligation ratio', formula: '(Dearer − Mean) : (Mean − Cheaper)' },
      { label: 'After replacing x litres from n-litre vessel with water, times k', formula: 'Remaining = n × (1 − x/n)^k' },
      { label: 'Concentration after k replacements', formula: '(1 − x/n)^k × original concentration' },
    ],
    freqTypes: [
      {
        type: 'Alligation for profit',
        approach: 'Use alligation to find mix ratio for target profit/price.',
        example: {
          q: 'In what ratio must rice at ₹7.20/kg be mixed with rice at ₹5.70/kg to give ₹6.30/kg?',
          steps: ['Dearer = 7.20, Cheaper = 5.70, Mean = 6.30', 'Ratio = (7.20−6.30) : (6.30−5.70) = 0.90 : 0.60 = 3:2'],
          answer: '3:2',
        },
      },
      {
        type: 'Repeated replacement (vessel problem)',
        approach: 'Apply (1 − x/n)^k formula.',
        example: {
          q: '40L vessel of milk. 8L removed and replaced with water 3 times. Final milk quantity?',
          steps: ['40 × (1 − 8/40)³ = 40 × (32/40)³ = 40 × (0.8)³ = 40 × 0.512 = 20.48 L'],
          answer: '20.48 L',
        },
      },
    ],
  },

  ages: {
    title: 'Problems on Ages',
    why: 'Consistent presence in TCS, Infosys, and Wipro easy-difficulty sections. Pure algebra.',
    concepts: [
      { name: 'Strategy', body: `Let present age = x. Frame equations from the given conditions.\nKey: "n years ago" means subtract n; "n years hence" means add n.` },
    ],
    formulas: [
      { label: 'Age n years ago', formula: 'Present age − n' },
      { label: 'Age n years from now', formula: 'Present age + n' },
      { label: 'Ratio of ages changes over time', formula: 'Set up two equations with two unknowns' },
    ],
    freqTypes: [
      {
        type: 'Standard age ratio problem',
        approach: 'Use two variables for present ages, form two equations, solve.',
        example: {
          q: 'Ratio of A and B\'s ages is 3:5. After 10 years ratio is 5:7. Find present ages.',
          steps: ['Let A=3x, B=5x', '(3x+10)/(5x+10) = 5/7', '21x+70 = 25x+50', '4x = 20, x = 5', 'A=15, B=25'],
          answer: 'A=15, B=25',
        },
      },
    ],
  },

  permutation_combo: {
    title: 'Permutation & Combination',
    why: 'High weightage in product-based companies and Accenture. Counting and arrangement problems are logic-heavy.',
    concepts: [
      {
        name: 'Core Definitions',
        body: `Permutation (nPr): Arrangement — order matters.
Combination (nCr): Selection — order does NOT matter.
nPr = n! / (n−r)!
nCr = n! / [r! × (n−r)!]
nCr = nC(n−r) — symmetry property`,
      },
    ],
    formulas: [
      { label: 'Permutation nPr', formula: 'n! / (n−r)!' },
      { label: 'Combination nCr', formula: 'n! / [r!(n−r)!]' },
      { label: 'Circular arrangement of n things', formula: '(n−1)!' },
      { label: 'Necklace / bracelet (flip allowed)', formula: '(n−1)!/2' },
      { label: 'Arrangements with identical items (p same, q same)', formula: 'n! / (p!q!)' },
      { label: 'Select and arrange r from n with repetition allowed', formula: 'n^r' },
      { label: 'Distribution of n distinct items into r groups', formula: 'r^n' },
    ],
    freqTypes: [
      {
        type: 'Word arrangement (letters of a word)',
        approach: 'Identify repeated letters. Use n!/product(repetitions!).',
        example: {
          q: 'How many arrangements of letters of MISSISSIPPI?',
          steps: ['Total = 11 letters', 'M×1, I×4, S×4, P×2', '11!/(1!4!4!2!) = 34650'],
          answer: '34650',
        },
      },
      {
        type: 'Selections from a group',
        approach: 'Use nCr. For "at least" use total − complement.',
        example: {
          q: 'A committee of 4 from 6 men and 5 women with at least 2 women. How many ways?',
          steps: ['2W+2M: C(5,2)×C(6,2) = 10×15 = 150', '3W+1M: C(5,3)×C(6,1) = 10×6 = 60', '4W: C(5,4) = 5', 'Total = 215'],
          answer: '215',
        },
      },
    ],
  },

  probability: {
    title: 'Probability',
    why: 'Product-based OAs and Accenture. Linked with P&C. Most errors come from not identifying sample space correctly.',
    concepts: [
      {
        name: 'Core',
        body: `P(E) = Favourable outcomes / Total outcomes
0 ≤ P(E) ≤ 1
P(not E) = 1 − P(E)
Independent events: P(A and B) = P(A) × P(B)
Mutually exclusive: P(A or B) = P(A) + P(B)`,
      },
    ],
    formulas: [
      { label: 'Basic probability', formula: 'P(E) = n(E) / n(S)' },
      { label: 'Complementary', formula: 'P(E\') = 1 − P(E)' },
      { label: 'Addition rule (not mutually exclusive)', formula: 'P(A∪B) = P(A)+P(B)−P(A∩B)' },
      { label: 'Multiplication rule (independent)', formula: 'P(A∩B) = P(A) × P(B)' },
      { label: 'Conditional probability', formula: 'P(A|B) = P(A∩B) / P(B)' },
      { label: 'Bayes theorem', formula: 'P(A|B) = P(B|A)P(A) / P(B)' },
    ],
    freqTypes: [
      {
        type: 'Cards and dice problems',
        approach: 'Identify total outcomes (52 cards, 36 for 2 dice). List favourable carefully.',
        example: {
          q: 'Probability of drawing a face card from a deck of 52.',
          steps: ['Face cards = 4 suits × 3 (J,Q,K) = 12', 'P = 12/52 = 3/13'],
          answer: '3/13',
        },
      },
    ],
  },

  series: {
    title: 'Number Series',
    why: 'TCS NQT has a dedicated section. Quick to solve with practice — do not skip.',
    concepts: [
      {
        name: 'Common Series Types',
        body: `1. Arithmetic Progression (AP): constant difference
2. Geometric Progression (GP): constant ratio
3. Squares/Cubes: 1,4,9,16 / 1,8,27,64
4. Prime numbers: 2,3,5,7,11,13...
5. Fibonacci: each term = sum of prev two
6. Difference series: look at 1st/2nd differences
7. Mixed pattern: alternating operations`,
      },
    ],
    formulas: [
      { label: 'nth term of AP', formula: 'a + (n−1)d' },
      { label: 'Sum of AP', formula: 'n/2 × [2a + (n−1)d]' },
      { label: 'nth term of GP', formula: 'a × r^(n−1)' },
      { label: 'Sum of GP (r≠1)', formula: 'a(r^n − 1)/(r − 1)' },
      { label: 'Sum of infinite GP (|r|<1)', formula: 'a/(1−r)' },
    ],
    freqTypes: [
      {
        type: 'Find the missing/wrong term',
        approach: 'Identify pattern: check differences, ratios, square/cube relationships.',
        example: {
          q: 'Find next: 2, 6, 12, 20, 30, __',
          steps: ['Differences: 4, 6, 8, 10 → next diff = 12', '30 + 12 = 42'],
          answer: '42',
        },
      },
      {
        type: 'Wrong number in series',
        approach: 'Find the outlier by tracking the pattern.',
        example: {
          q: '5, 10, 17, 26, 37, 50, 64 — find wrong term.',
          steps: ['Differences: 5,7,9,11,13,14 — should be 13', '50+13=63, not 64 — wait: 5,7,9,11,13,15 pattern', '50+13=63 not 64', 'Wrong term is 64, should be 63'],
          answer: '64 (should be 63)',
        },
      },
    ],
  },

  data_interpretation: {
    title: 'Data Interpretation',
    why: 'Infosys and Wipro include DI in almost every paper. Graphs + percentage + ratio — fast mental math is key.',
    concepts: [
      { name: 'Types of DI', body: `Bar Graphs, Line Graphs, Pie Charts, Tables, Mixed.
Always read axis labels and units first.
Calculate only what is asked — don't over-compute.` },
    ],
    formulas: [
      { label: 'Pie chart: value of sector', formula: '(Angle/360) × Total or (Percentage/100) × Total' },
      { label: '% change between two years', formula: '(New−Old)/Old × 100' },
      { label: 'Ratio comparison', formula: 'Cross-multiply to compare without division' },
    ],
    freqTypes: [
      {
        type: 'Read and compute from bar graph',
        approach: 'Read values accurately, apply the asked formula (%, ratio, difference).',
        example: {
          q: 'A company\'s sales in 2021 = ₹200cr, 2022 = ₹250cr. % growth?',
          steps: ['(250−200)/200 × 100 = 50/200 × 100 = 25%'],
          answer: '25%',
        },
      },
    ],
  },

  geometry: {
    title: 'Geometry & Mensuration',
    why: 'Direct formula application. Area, volume, surface area — 2–3 marks easy if formulas are memorised.',
    concepts: [
      { name: 'Key Shapes', body: `2D: Triangle, Rectangle, Square, Circle, Trapezium, Rhombus\n3D: Cube, Cuboid, Cylinder, Cone, Sphere, Hemisphere` },
    ],
    formulas: [
      { label: 'Triangle area', formula: '½ × base × height; also √[s(s-a)(s-b)(s-c)] (Heron\'s)' },
      { label: 'Circle area / circumference', formula: 'πr² / 2πr' },
      { label: 'Rectangle area / perimeter', formula: 'lb / 2(l+b)' },
      { label: 'Trapezium area', formula: '½(a+b)×h' },
      { label: 'Cube: volume / surface area', formula: 'a³ / 6a²' },
      { label: 'Cuboid: volume / surface area', formula: 'lbh / 2(lb+bh+hl)' },
      { label: 'Cylinder: volume / curved SA / total SA', formula: 'πr²h / 2πrh / 2πr(r+h)' },
      { label: 'Cone: volume / slant l / curved SA', formula: '⅓πr²h / √(r²+h²) / πrl' },
      { label: 'Sphere: volume / surface area', formula: '(4/3)πr³ / 4πr²' },
    ],
    freqTypes: [
      {
        type: 'Area after scaling',
        approach: 'If dimensions scaled by k, area scales by k², volume by k³.',
        example: {
          q: 'Radius of circle increased by 20%. % increase in area?',
          steps: ['New area = π(1.2r)² = 1.44πr²', '% increase = 44%'],
          answer: '44%',
        },
      },
    ],
  },

  algebra: {
    title: 'Algebra & Equations',
    why: 'Foundation for all word problems. Linear, quadratic, and simultaneous equations appear in every exam.',
    concepts: [
      { name: 'Key Identities', body: `(a+b)² = a²+2ab+b²\n(a−b)² = a²−2ab+b²\n(a+b)(a−b) = a²−b²\n(a+b)³ = a³+3a²b+3ab²+b³\na³+b³ = (a+b)(a²−ab+b²)\na³−b³ = (a−b)(a²+ab+b²)` },
    ],
    formulas: [
      { label: 'Quadratic formula', formula: 'x = [−b ± √(b²−4ac)] / 2a' },
      { label: 'Sum of roots', formula: '−b/a' },
      { label: 'Product of roots', formula: 'c/a' },
      { label: 'Discriminant', formula: 'D = b²−4ac (D>0: real roots, D=0: equal, D<0: complex)' },
    ],
    freqTypes: [
      {
        type: 'Find sum/product of roots without solving',
        approach: 'Use Vieta\'s formulas: sum = −b/a, product = c/a.',
        example: {
          q: 'For 2x²−7x+3=0, find sum and product of roots.',
          steps: ['Sum = 7/2 = 3.5', 'Product = 3/2 = 1.5'],
          answer: 'Sum=3.5, Product=1.5',
        },
      },
    ],
  },

  /* ─────────────────────────── LOGICAL ──────────────────────────── */

  series_pattern: {
    title: 'Series & Pattern (Logical)',
    why: 'Common in TCS NQT Logical section. Letters, numbers, symbols — systematic pattern detection.',
    concepts: [
      { name: 'Letter series positions', body: `A=1, B=2 ... Z=26. EJOTY trick: E=5, J=10, O=15, T=20, Y=25.\nAlternating series: odd terms follow one pattern, even terms another.\nTwo-tier series: find first-level differences, then second-level differences.` },
    ],
    formulas: [
      { label: 'Alphabet position (forward)', formula: 'A=1 to Z=26' },
      { label: 'Alphabet position (reverse)', formula: 'Z=1 to A=26; formula: 27 − forward position' },
      { label: 'EJOTY positions', formula: 'E=5, J=10, O=15, T=20, Y=25' },
    ],
    freqTypes: [
      {
        type: 'Letter series',
        approach: 'Write position numbers, find the numeric pattern, apply.',
        example: {
          q: 'B, E, H, K, __',
          steps: ['Positions: 2, 5, 8, 11', 'Difference = 3', 'Next = 14 → N'],
          answer: 'N',
        },
      },
    ],
  },

  coding_decoding: {
    title: 'Coding-Decoding',
    why: 'High frequency in TCS NQT and Infosys. Multiple types — letter, number, substitution, shift.',
    concepts: [
      { name: 'Types', body: `1. Letter shift (Caesar cipher type): A→D means +3 shift\n2. Reverse alphabet: A↔Z, B↔Y\n3. Word substitution: 'apple' is coded as 'ekkov'\n4. Number coding: letter position sum, product\n5. Mixed: shift + reverse` },
    ],
    formulas: [
      { label: 'Forward shift code', formula: 'Original position + shift = coded position (mod 26)' },
      { label: 'Reverse alphabet', formula: 'Coded letter position = 27 − original position' },
    ],
    freqTypes: [
      {
        type: 'Letter shift coding',
        approach: 'Find the shift by comparing one known pair, apply to all.',
        example: {
          q: 'If MANGO is coded as PDQJR, what is APPLE coded as?',
          steps: ['M(13)→P(16): shift = +3', 'A(1)→D(4), P(16)→S(19), P→S, L(12)→O(15), E(5)→H(8)', 'APPLE → DSSOR'],
          answer: 'DSSOR',
        },
      },
    ],
  },

  blood_relations: {
    title: 'Blood Relations',
    why: 'Easy marks in TCS NQT and Wipro. Draw a family tree — never try to solve in your head.',
    concepts: [
      { name: 'Key Relationships', body: `Son's wife = Daughter-in-law\nDaughter's husband = Son-in-law\nMother's brother = Maternal uncle\nFather's sister = Aunt\nBrother's daughter = Niece\nSister's son = Nephew\nSpouse's parent = Father/Mother-in-law` },
    ],
    formulas: [],
    freqTypes: [
      {
        type: 'Chain of relationships',
        approach: 'Draw a tree. Map each clue one at a time.',
        example: {
          q: 'A is the son of B. C is the daughter of B. D is married to C. What is A to D?',
          steps: ['B has children A (son) and C (daughter)', 'D married C → D is C\'s husband', 'A and C are siblings', 'A is brother-in-law of D'],
          answer: 'Brother-in-law',
        },
      },
    ],
  },

  direction_distance: {
    title: 'Direction & Distance',
    why: 'Simple geometry questions in Wipro NLET and Infosys. Draw a diagram always.',
    concepts: [
      { name: 'Directions', body: `N/S/E/W are cardinal. NE, NW, SE, SW are ordinal.\nLeft turn = anti-clockwise. Right turn = clockwise.\nAfter 2 right turns from North = facing South.\nDisplacement: use Pythagorean theorem for net distance.` },
    ],
    formulas: [
      { label: 'Net displacement (perpendicular path)', formula: '√(horizontal² + vertical²)' },
    ],
    freqTypes: [
      {
        type: 'Final direction + displacement',
        approach: 'Draw the path on paper, track x and y, compute Pythagoras for displacement.',
        example: {
          q: 'A walks 6km North, 4km East, 6km South. How far from start and in which direction?',
          steps: ['North 6, South 6 → cancel', 'Only 4km East remains', 'Distance = 4km, Direction = East'],
          answer: '4 km East',
        },
      },
    ],
  },

  seating_arrangement: {
    title: 'Seating Arrangement',
    why: 'Infosys, Wipro, and TCS all include seating puzzles. 3–5 marks per puzzle — high ROI with practice.',
    concepts: [
      { name: 'Types', body: `Linear: people sitting in a row (one-sided or two-sided facing)\nCircular: people sitting around a table\nKey: "immediate left/right", "between", "facing" — precise language matters.` },
    ],
    formulas: [],
    freqTypes: [
      {
        type: 'Linear arrangement puzzle',
        approach: 'Fix one definite clue first. Use process of elimination.',
        example: {
          q: 'A, B, C, D, E sit in a row. A is to the right of B. C is to the left of D. E is at the far left. D is second from right. Find order.',
          steps: ['E is 1st (far left)', 'D is 4th (second from right)', 'C is left of D → C is 3rd', 'A right of B → remaining 2nd and 5th; B in 2nd, A in 5th'],
          answer: 'E B C D A',
        },
      },
    ],
  },

  syllogism: {
    title: 'Syllogism',
    why: 'Appears in Infosys Reasoning and TCS NQT. Venn diagram approach is fastest and safest.',
    concepts: [
      { name: 'Statement Types', body: `Universal Positive: "All A are B"\nUniversal Negative: "No A is B"\nParticular Positive: "Some A are B"\nParticular Negative: "Some A are not B"\nDraw Venn diagrams for each statement combination.` },
    ],
    formulas: [
      { label: 'All A are B + All B are C', formula: '→ All A are C (valid)' },
      { label: 'All A are B + No B is C', formula: '→ No A is C (valid)' },
      { label: 'Some A are B + All B are C', formula: '→ Some A are C (valid)' },
      { label: 'Some A are B + Some B are C', formula: '→ No definite conclusion' },
    ],
    freqTypes: [
      {
        type: 'Two-statement conclusions',
        approach: 'Draw Venn diagram for given statements, check each conclusion visually.',
        example: {
          q: 'All cats are dogs. No dog is a bird. Conclusions: I) No cat is a bird II) Some dogs are cats.',
          steps: ['Cats ⊂ Dogs. Dogs ∩ Birds = ∅', 'I: Cats ⊂ Dogs, Dogs∩Birds=∅ → Cats∩Birds=∅ → TRUE', 'II: Cats ⊂ Dogs → Some dogs are cats → TRUE'],
          answer: 'Both I and II follow',
        },
      },
    ],
  },

  clocks: {
    title: 'Clocks',
    why: 'TCS NQT Quant/Logical section. Angle and coincidence problems — 2 key formulas cover all variants.',
    concepts: [
      { name: 'Speed of hands', body: `Minute hand: 360°/60min = 6° per minute\nHour hand: 360°/720min = 0.5° per minute\nRelative speed = 5.5° per minute\nIn 60 min, minute hand gains 55 min spaces over hour hand.` },
    ],
    formulas: [
      { label: 'Angle between hands at H hours M minutes', formula: '|30H − 5.5M|' },
      { label: 'Minute hand ahead of hour hand (min spaces)', formula: 'M − (60H)/12 = M − 5H' },
      { label: 'Hands coincide after 12:00', formula: 'Every 65.45 minutes (720/11 minutes)' },
      { label: 'Hands perpendicular', formula: 'Angle = 90°; solve |30H − 5.5M| = 90' },
      { label: 'Hands opposite (180°)', formula: '|30H − 5.5M| = 180' },
    ],
    freqTypes: [
      {
        type: 'Angle between hands',
        approach: 'Apply |30H − 5.5M| formula. If result > 180, use 360 − result.',
        example: {
          q: 'What is the angle between hands of a clock at 3:40?',
          steps: ['|30×3 − 5.5×40| = |90 − 220| = 130°'],
          answer: '130°',
        },
      },
    ],
  },

  calendars: {
    title: 'Calendars',
    why: 'Quick 1–2 questions in TCS and Wipro. Learn odd days table and century shortcuts.',
    concepts: [
      { name: 'Odd Days', body: `Ordinary year: 365 = 52 weeks + 1 odd day.\nLeap year: 366 = 52 weeks + 2 odd days.\nLeap year: divisible by 4; century leap: divisible by 400.\n100 years = 5 odd days, 200 = 3 odd, 300 = 1 odd, 400 = 0 odd.` },
    ],
    formulas: [
      { label: 'Day of week', formula: 'Calculate odd days from reference date (1 Jan 0001 = Monday)' },
      { label: 'Century odd days', formula: '100yr=5, 200yr=3, 300yr=1, 400yr=0' },
    ],
    freqTypes: [
      {
        type: 'What day will X date be?',
        approach: 'Find odd days from reference or use Zeller\'s rule.',
        example: {
          q: 'What day was 15 August 1947?',
          steps: ['This is a known fact question — 15 Aug 1947 = Friday', 'Use reference: 1 Jan 1900 was Monday; count odd days to 15 Aug 1947'],
          answer: 'Friday',
        },
      },
    ],
  },

  puzzles: {
    title: 'Puzzles & Brain Teasers',
    why: 'Infosys loves puzzles. They test structured thinking under time pressure.',
    concepts: [
      { name: 'Approach', body: `1. Read slowly — don't make assumptions.\n2. List all given constraints.\n3. Try to eliminate options systematically.\n4. Use table/matrix for complex puzzles.` },
    ],
    formulas: [],
    freqTypes: [
      {
        type: 'Logic grid puzzle',
        approach: 'Make a grid of people vs attributes, fill using elimination.',
        example: {
          q: '5 people: A,B,C,D,E in ranks 1–5. A is above C. B is above D. E is last. D is not 1st. Who is 1st?',
          steps: ['E=5', 'A>C, B>D, D≠1st', 'If D is 2nd, B must be 1st', 'Check: B>D(2)=true, A>C possible', 'B could be 1st'],
          answer: 'B',
        },
      },
    ],
  },

  /* ─────────────────────────── VERBAL ───────────────────────────── */

  reading_comprehension: {
    title: 'Reading Comprehension',
    why: 'Infosys devotes 15–20 minutes to RC. Read passage once for gist, then answer questions. Do not re-read fully.',
    concepts: [
      { name: 'Strategy', body: `1. Skim the passage in 1–2 minutes for main idea.\n2. Read the questions before detailed reading.\n3. For "author's tone" — look for adjectives and value judgements.\n4. Inference questions: answer must follow logically, not be your opinion.\n5. Eliminate answers that are extreme (always, never, all, none) unless clearly supported.` },
    ],
    formulas: [],
    freqTypes: [
      {
        type: 'Main idea question',
        approach: 'The correct answer summarises the whole passage — not just one paragraph.',
        example: { q: 'Not applicable — RC is passage-dependent', steps: ['Read passage', 'Identify recurring theme', 'Match to option that covers whole passage'], answer: 'Varies' },
      },
    ],
  },

  synonyms_antonyms: {
    title: 'Synonyms & Antonyms',
    why: 'Easy marks in every verbal section. Build vocabulary daily. Company papers reuse common word pairs.',
    concepts: [
      { name: 'High-Freq Words', body: `Abate = decrease (syn: diminish; ant: increase)\nArduous = difficult (syn: strenuous; ant: easy)\nBenevolent = kind (syn: generous; ant: malevolent)\nCapricious = unpredictable (syn: erratic; ant: consistent)\nDebilitate = weaken (syn: enfeeble; ant: strengthen)\nEphemeral = short-lived (syn: transient; ant: permanent)\nFrugal = economical (syn: thrifty; ant: lavish)\nGarrulous = talkative (syn: loquacious; ant: taciturn)` },
    ],
    formulas: [],
    freqTypes: [
      {
        type: 'Identify synonym in context',
        approach: 'Check word in context of sentence, not just definition.',
        example: {
          q: 'Synonym of AMELIORATE: (a) worsen (b) improve (c) maintain (d) ignore',
          steps: ['Ameliorate = to make better', 'Synonym = improve'],
          answer: '(b) improve',
        },
      },
    ],
  },

  fill_blanks: {
    title: 'Fill in the Blanks',
    why: 'Tests grammar + vocabulary. Choose the word that fits both grammatically and contextually.',
    concepts: [
      { name: 'Strategy', body: `1. Read the sentence without the blank — understand tone and direction.\n2. Check if blank needs noun, verb, adjective, or adverb.\n3. Check subject-verb agreement and tense.\n4. Eliminate options that change the sentence meaning.` },
    ],
    formulas: [],
    freqTypes: [
      {
        type: 'Vocabulary fill',
        approach: 'Understand context, eliminate mismatched options.',
        example: {
          q: 'His _____ attitude annoyed everyone. (a) amiable (b) obstinate (c) generous (d) polite',
          steps: ['Context: "annoyed everyone" → negative trait', 'Obstinate = stubborn → fits', 'Others are positive traits'],
          answer: '(b) obstinate',
        },
      },
    ],
  },

  sentence_correction: {
    title: 'Sentence Correction',
    why: 'Infosys and Wipro Verbal sections always have 3–5 sentence correction questions.',
    concepts: [
      { name: 'Common Error Types', body: `1. Subject-verb agreement: "The team are" → "The team is"\n2. Tense errors: inconsistent tense in same sentence\n3. Pronoun-antecedent: pronoun must match its noun in number\n4. Misplaced modifiers: modifier must be next to what it modifies\n5. Double negatives: "can't hardly" → "can hardly"\n6. Redundancy: "advance planning" → "planning"` },
    ],
    formulas: [],
    freqTypes: [
      {
        type: 'Subject-verb agreement',
        approach: 'Identify the subject (ignore prepositional phrases). Match verb to subject number.',
        example: {
          q: 'The list of items (are/is) on the table.',
          steps: ['Subject = "The list" (singular)', '"of items" is a prepositional phrase', 'Verb must be singular: "is"'],
          answer: 'is',
        },
      },
    ],
  },

  para_jumbles: {
    title: 'Para Jumbles',
    why: 'TCS NQT Verbal and Infosys reasoning sections. Logic of paragraph flow — introduction, support, conclusion.',
    concepts: [
      { name: 'Strategy', body: `1. Identify the opener: general statement, introduces topic, no pronoun reference to unknown noun.\n2. Identify the closer: conclusion, summary, consequence.\n3. Look for connectors: however, therefore, moreover, consequently.\n4. Pronouns (it, they, this) must follow their noun introduction.` },
    ],
    formulas: [],
    freqTypes: [
      {
        type: 'Arrange 4 sentences into paragraph',
        approach: 'Find opener, find closer, chain middle sentences by pronoun and connector references.',
        example: {
          q: 'Arrange: (A) It was found across all age groups. (B) A study showed sleep deprivation causes anxiety. (C) Doctors recommend 7–8 hours. (D) The problem is widespread.',
          steps: ['B introduces the topic → first', 'D+A expand on it (D then A — "it" refers to "problem")', 'C concludes with advice', 'Order: B D A C'],
          answer: 'B D A C',
        },
      },
    ],
  },
};
