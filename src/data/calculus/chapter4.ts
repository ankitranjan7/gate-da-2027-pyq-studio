import type { ChapterData } from '../../types/curriculum'

export const chapter4: ChapterData = {
  id: 'calc-ch4',
  number: 4,
  title: 'Differentiability — Smoothness, Kinks, ReLU/Sigmoid & Squeeze Tricks',
  shortTitle: 'Differentiability & Neural Slopes',
  estimatedHours: 4.5,
  dayLabel: 'Week 1 · Day 2 (Part B)',
  tagline:
    'Welcome to the highest-yield single-variable chapter in GATE DA! Step by step, you will see why sharp corners like ReLU at $0$ break derivatives, how to weld piecewise curves smoothly ($C^1$), how Sigmoid and dead-ReLU backpropagation slopes take just 5 seconds, and how the Lipschitz zero-derivative trick forces a function to stay completely flat.',
  syllabusMapping: ['Differentiability of functions of a single variable'],
  whatIsImportant: [
    'Differentiable $\\implies$ Continuous, NOT vice versa ($|x|$ and $\\text{ReLU}(x)$ at $0$ — GATE 2025 Q.48)',
    'Algebra of differentiable functions & nonzero denominator check (GATE 2025 Q.24)',
    'Smooth piecewise $C^1$ gluing: match BOTH values AND derivatives (GATE 2024 Q.37)',
    'Sigmoid self-derivative $f\'(x) = f(x)(1-f(x))$ (GATE 2024 Q.33) & dead-ReLU Chain Rule gradient $= 0$ (GATE 2025 Q.42)',
    'Lipschitz / Squeeze zero-derivative constant trick $|f(x)-f(y)| \\le K|x-y|^p$ ($p > 1$) $\\implies f$ constant (GATE 2025 Q.59)',
  ],
  whatIsNotImportant: [
    'Implicit differentiation of messy 5-term trigonometric curves',
    'Parametric cycloid curvature / radius-of-curvature formulas — never in DA',
  ],
  inboundStream: 'Ch.2 Limits + Ch.3 Continuity',
  outboundStream: [
    'Ch.5 Taylor Series (higher derivatives $f^{(k)}(a)$)',
    'Ch.6 Maxima/Minima, Convexity & Gradient Descent',
    'Week 2 PDF $f_X(x) = F\'_X(x)$',
    'Week 7 Neural Network Backpropagation & Logistic Regression',
  ],
  glossary: [
    {
      term: 'Derivative (Instantaneous Slope)',
      symbol: '$f\'(c) = \\lim_{h\\to 0}\\frac{f(c+h)-f(c)}{h}$',
      category: 'Calculus',
      plainEnglish:
        'Think of the **derivative** $f\'(c)$ as the exact steepness of a curve right at $x = c$ — if you zoom in endlessly at $c$, a differentiable curve flattens into a straight line of slope $f\'(c)$.',
      whyItExists:
        'Measuring how fast a loss function rises or falls when you nudge a weight by a tiny amount is the engine behind Gradient Descent, optimization, and converting probability CDFs into PDFs.',
      howItWorks: [
        '**Symbol Decoding:** $h$ is a tiny horizontal step away from $c$; $\\frac{f(c+h) - f(c)}{h}$ is rise-over-run; $\\lim_{h\\to 0}$ shrinks the step to zero.',
        '**One-Way Street:** Differentiable at $c$ ALWAYS implies continuous at $c$, but continuous at $c$ does NOT guarantee differentiable (e.g., $|x|$ at $0$).',
      ],
      tinyExample: 'For $f(x) = x^2$, the slope at $x = 3$ is $f\'(3) = 2(3) = 6$.',
      howItConnects:
        'Core engine of Ch.4–6, PDF recovery $f_X(x) = F_X\'(x)$ in Probability, and every ML gradient update.',
      prerequisiteTerms: ['Derivative, Gradient & Gradient Descent'],
    },
    {
      term: 'Secant Line vs. Tangent Line',
      symbol: '$\\frac{\\Delta y}{\\Delta x} \\to f\'(c)$',
      category: 'Calculus',
      plainEnglish:
        'In plain words, a **secant line** connects two separate points on a curve (giving average slope), and as the second point slides into the first ($h \\to 0$), the secant rotates into the **tangent line**.',
      whyItExists:
        'You need two points to compute an ordinary slope $(y_2 - y_1)/(x_2 - x_1)$, yet instantaneous slope lives at a single point. Shrinking the gap between two secant points bridges algebra to calculus.',
      howItWorks: [
        '**Secant Slope:** $\\frac{\\Delta y}{\\Delta x} = \\frac{f(c+h) - f(c)}{h}$ measures average rate of change over an interval of width $h$.',
        '**Tangent Line Equation:** Once the limit $m = f\'(c)$ settles, the best local straight-line clone is $y = f(c) + f\'(c)(x - c)$.',
      ],
      tinyExample: 'On $x^2$, the secant from $x = 0$ to $x = 0.01$ has slope $0.01$, which settles to tangent slope $0$ as $h \\to 0$.',
      howItConnects:
        'Gives the geometric picture behind the Mean Value Theorem (parallel secant and tangent) and Degree-1 Taylor approximation in Ch.5.',
      prerequisiteTerms: ['Derivative (Instantaneous Slope)'],
    },
    {
      term: 'Left-Hand & Right-Hand Derivatives (LHD & RHD)',
      symbol: '$f\'_-(c),\\; f\'_+(c)$',
      category: 'Calculus',
      plainEnglish:
        '**LHD** measures the incoming slope arriving at $c$ from the left ($h \\to 0^-$), while **RHD** measures the outgoing slope leaving to the right ($h \\to 0^+$); both must be finite and equal for $f\'(c)$ to exist.',
      whyItExists:
        'Piecewise curves, $|x|$, and neural activations like ReLU switch formulas right at a seam $x = c$. Checking left and right slopes separately catches every sharp corner immediately.',
      howItWorks: [
        '**Left & Right Definitions:** $f\'_-(c) = \\lim_{h\\to 0^-}\\frac{f(c+h)-f(c)}{h}$ and $f\'_+(c) = \\lim_{h\\to 0^+}\\frac{f(c+h)-f(c)}{h}$.',
        '**Differentiability Gate:** $f\'(c)$ exists iff $f$ is continuous at $c$ AND $f\'_-(c) = f\'_+(c)$ is a finite real number.',
      ],
      tinyExample: 'For $\\text{ReLU}(x)$ at $0$, $f\'_-(0) = 0$ while $f\'_+(0) = 1$, so the derivative at $0$ fails to exist.',
      howItConnects:
        'Directly tested in **GATE DA 2025 Q.48** (ReLU differentiability) and **GATE DA 2024 Q.37** ($C^1$ piecewise gluing).',
      prerequisiteTerms: ['Derivative (Instantaneous Slope)'],
    },
    {
      term: 'Corner (Kink) vs. Vertical Tangent',
      symbol: '$f\'_-(c) \\neq f\'_+(c)$',
      category: 'Calculus',
      plainEnglish:
        'A **corner** happens when the left and right slopes clash at a sharp bend, while a **vertical tangent** happens when the slope blows up to $\\pm\\infty$ — both stay continuous yet break differentiability.',
      whyItExists:
        'Students often assume "unbroken graph means differentiable." Knowing the exact two geometric ways an unbroken curve breaks its derivative makes GATE MSQs effortless.',
      howItWorks: [
        '**Corner / Kink:** Both LHD and RHD are finite, yet unequal (e.g., $|x|$ jumps from slope $-1$ to $+1$ at $0$).',
        '**Vertical Tangent / Cusp:** The slope shoots to $+\\infty$ or $-\\infty$ (e.g., $(x^{1/3})\' = \\frac{1}{3}x^{-2/3} \\to +\\infty$ as $x \\to 0$).',
      ],
      tinyExample: '$|x|$ has a corner at $x = 0$, whereas $x^{1/3}$ has a vertical tangent at $x = 0$.',
      howItConnects:
        'Classic GATE DA MSQ trap separating continuous functions from differentiable ones (**GATE DA 2025 Q.48**), and explains why MAE $|w|$ loss is non-smooth at $0$ (Ch.6).',
      prerequisiteTerms: ['Left-Hand & Right-Hand Derivatives (LHD & RHD)'],
    },
    {
      term: 'Smoothness Classes $C^0, C^1, C^2$',
      symbol: '$C^0 \\supset C^1 \\supset C^2$',
      category: 'Calculus',
      plainEnglish:
        'Think of these as smoothness badges: $C^0$ means continuous (pieces touch), $C^1$ means the first derivative exists and is continuous (no corners), and $C^2$ means the curvature $f\'\'$ is continuous too.',
      whyItExists:
        'Different theorems demand different levels of smoothness: IVT needs $C^0$, Gradient Descent prefers $C^1$, and Newton’s method / the Second Derivative Test require $C^2$.',
      howItWorks: [
        '**Strict Nesting ($\\supset$ means "strictly larger set"):** Every $C^2$ function is $C^1$, and every $C^1$ function is $C^0$, but not backwards!',
        '**$C^1$ Gluing Recipe:** To make a piecewise curve $C^1$ at seam $c$, match BOTH heights ($g(c) = h(c)$) AND slopes ($g\'(c) = h\'(c)$).',
      ],
      tinyExample: '$x|x|$ is $C^1$ everywhere (derivative $2|x|$ is continuous), yet NOT $C^2$ at $0$.',
      howItConnects:
        'Directly tested in **GATE DA 2024 Q.37** ($C^1$ piecewise parameter matching) and Ch.5/Ch.6 Taylor and convexity theorems.',
      prerequisiteTerms: ['Left-Hand & Right-Hand Derivatives (LHD & RHD)'],
    },
    {
      term: 'Product & Quotient Rules',
      symbol: '$(fg)\',\\; (f/g)\'$',
      category: 'Calculus',
      plainEnglish:
        'When differentiating a product or ratio of two functions, you cannot just multiply or divide their derivatives — you must combine both slopes using the product or quotient rule, ensuring $g(c) \\neq 0$ for ratios.',
      whyItExists:
        'Most GATE functions are built by multiplying or dividing simpler pieces (like $x e^{-x}$ or $\\frac{f(x)}{g(x)}$). Knowing the exact algebra rules also tells you when differentiability is preserved automatically.',
      howItWorks: [
        '**Product Rule:** $(fg)\' = f\'g + fg\'$ — if both $f$ and $g$ are differentiable at $c$, their product $fg$ is automatically differentiable at $c$.',
        '**Quotient Rule:** $(f/g)\' = \\frac{f\'g - fg\'}{g^2}$ — preserves differentiability at $c$ **only when** $g(c) \\neq 0$!',
        '**Cancellation Caution:** Even if $f$ or $g$ is NOT differentiable individually, their product or sum *can* still be differentiable (e.g., $|x| + (-|x|) = 0$).',
      ],
      tinyExample: '$(x e^x)\' = 1 \\cdot e^x + x \\cdot e^x = (1 + x)e^x$.',
      howItConnects:
        'Directly tested in **GATE DA 2025 Q.24** (algebra of differentiable functions and nonzero-denominator check).',
      prerequisiteTerms: ['Derivative (Instantaneous Slope)'],
    },
    {
      term: 'Chain Rule',
      symbol: '$(f(g(x)))\' = f\'(g(x)) \\cdot g\'(x)$',
      category: 'Calculus',
      plainEnglish:
        'Think of the **Chain Rule** as linked gears: when $x$ nudges $g(x)$ and $g(x)$ nudges $f(g(x))$, the overall rate of change is the outer derivative evaluated at $g(x)$ multiplied by the inner derivative at $x$.',
      whyItExists:
        'Neural networks are deeply nested compositions of linear layers and activations like $\\text{ReLU}(w_2 \\cdot \\text{ReLU}(w_1 x))$. The Chain Rule (backpropagation!) lets us compute every weight’s gradient by multiplying local layer slopes.',
      howItWorks: [
        '**Outside-In Pattern:** Differentiate the outer shell $f(\\cdot)$ while keeping the inside $g(x)$ frozen, then multiply by the derivative of the inside $g\'(x)$.',
        '**Leibniz Notation:** $\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$ — multiply along every path from input to output (and sum across parallel branches).',
      ],
      tinyExample: 'For $y = e^{3x}$, $\\frac{dy}{dx} = e^{3x} \\cdot 3 = 3e^{3x}$.',
      howItConnects:
        'The mathematical heartbeat of Backpropagation (**GATE DA 2025 Q.42**) and Logistic/MLP training in Week 7.',
      prerequisiteTerms: ['Derivative (Instantaneous Slope)'],
    },
    {
      term: 'Partial Derivative',
      symbol: '$\\frac{\\partial y}{\\partial w}$',
      category: 'Calculus',
      plainEnglish:
        'In plain words, when an output $y$ depends on several weights at once, the **partial derivative** wrt $w$ simply treats every other variable as a frozen constant and differentiates wrt $w$ alone.',
      whyItExists:
        'Real Machine Learning models have thousands of weights $(w_1, w_2, \\dots, w_d)$. Partial derivatives isolate how tweaking one single knob affects the total loss while holding all other knobs still.',
      howItWorks: [
        '**Curly $\\partial$ Symbol:** Signals a multivariable function where every variable other than the denominator variable is held constant.',
        '**Building the Gradient:** Stacking all partial derivatives into one vector gives the gradient $\\nabla L(w) = \\left(\\frac{\\partial L}{\\partial w_1}, \\dots, \\frac{\\partial L}{\\partial w_d}\\right)^T$.',
      ],
      tinyExample: 'For $y = 4au + 4bv$, treating $u, b, v$ as constants gives $\\frac{\\partial y}{\\partial a} = 4u$.',
      howItConnects:
        'Directly used in **GATE DA 2025 Q.42** (computing $\\frac{\\partial y}{\\partial w}$ in a 2-neuron ReLU network) and multivariable SGD.',
      prerequisiteTerms: ['Derivative, Gradient & Gradient Descent', 'Chain Rule'],
    },
    {
      term: 'Pre-Activation & Dead ReLU',
      symbol: '$z < 0 \\implies \\text{ReLU}\'(z) = 0$',
      category: 'Calculus',
      plainEnglish:
        'Inside a neural network, the weighted sum $z = w^T x + b$ before applying ReLU is called the **pre-activation**; whenever $z < 0$, the ReLU outputs flat $0$ with slope $0$ (a "dead" neuron), blocking gradients along that path.',
      whyItExists:
        'Understanding dead neurons saves huge time during backprop calculations and explains why poorly initialized deep ReLU networks can stop learning completely.',
      howItWorks: [
        '**Forward Check First:** Always compute $z$ for each hidden neuron before taking derivatives!',
        '**Active vs. Dead Gate:** If $z > 0$, $\\text{ReLU}\'(z) = 1$ (gradient passes straight through); if $z < 0$, $\\text{ReLU}\'(z) = 0$ (multiplies the entire upstream Chain Rule product by $0$).',
      ],
      tinyExample: 'If $z_2 = -5 < 0$, then $h_2 = \\text{ReLU}(-5) = 0$ and every weight feeding only into $z_2$ gets gradient $0$.',
      howItConnects:
        'Directly unlocks **GATE DA 2025 Q.42** in seconds — checking $z < 0$ kills the dead branch before any heavy algebra.',
      prerequisiteTerms: ['Chain Rule', 'Partial Derivative'],
    },
    {
      term: 'Vanishing Gradient',
      symbol: '$\\sigma\'(z) \\le 0.25$',
      category: 'Calculus',
      plainEnglish:
        'Because Sigmoid’s slope never exceeds $0.25$, multiplying many Sigmoid slopes together across deep neural network layers shrinks the Chain Rule gradient exponentially toward zero.',
      whyItExists:
        'Explains a famous real-world Deep Learning failure: early layers in a deep Sigmoid network receive tiny near-zero gradients and barely update their weights — which motivated switching to ReLU.',
      howItWorks: [
        '**Sigmoid Peak Bound:** $\\sigma\'(z) = \\sigma(z)(1 - \\sigma(z))$; by AM-GM, $p(1-p) \\le 0.25$ with maximum right at $z = 0$ ($\\sigma(0) = 0.5$).',
        '**Exponential Shrinkage:** Across $L$ layers, multiplying local slopes $\\le 0.25$ scales the gradient by at most $(0.25)^L = 4^{-L}$.',
      ],
      tinyExample: 'Passing through $5$ Sigmoid layers multiplies the gradient by at most $(0.25)^5 \\approx 0.00098$.',
      howItConnects:
        'Connects **GATE DA 2024 Q.33** (Sigmoid self-derivative) directly to Week 7 Deep Learning architecture questions.',
      prerequisiteTerms: ['Chain Rule'],
    },
    {
      term: 'Hyperbolic Tangent',
      symbol: '$\\tanh(x) = \\frac{e^x - e^{-x}}{e^x + e^{-x}}$',
      category: 'Calculus',
      plainEnglish:
        'Think of **$\\tanh(x)$** as a zero-centered cousin of Sigmoid squashing real numbers into $(-1, 1)$; just like Sigmoid, its slope depends purely on its own output: $\\tanh\'(x) = 1 - \\tanh^2(x)$.',
      whyItExists:
        'Because $\\tanh$ is an odd function centered at $0$ (unlike Sigmoid’s $(0, 1)$), its outputs have zero mean and a steeper peak slope ($1.0$ vs. $0.25$), making optimization better conditioned than Sigmoid.',
      howItWorks: [
        '**Range & Symmetry:** Odd function ($\\tanh(-x) = -\\tanh(x)$) with $\\tanh(0) = 0$ and horizontal asymptotes at $\\pm 1$.',
        '**Self-Derivative Formula:** $\\tanh\'(x) = \\text{sech}^2(x) = 1 - \\tanh^2(x)$, peaking at $1$ when $x = 0$.',
        '**Link to Sigmoid:** $\\tanh(x) = 2\\sigma(2x) - 1$.',
      ],
      tinyExample: 'Whenever $\\tanh(x_0) = 0.6$, its derivative is instantly $1 - 0.6^2 = 0.64$.',
      howItConnects:
        'Frequently paired with Sigmoid in GATE DA activation-derivative and backpropagation questions.',
      prerequisiteTerms: ['Euler’s Number & Exponential Function', 'Chain Rule'],
    },
    {
      term: 'Lipschitz & Hölder Condition',
      symbol: '$|f(x) - f(y)| \\le K|x - y|^p$',
      category: 'Calculus',
      plainEnglish:
        'This inequality caps how fast $f$ can change between any two points $x$ and $y$: $p = 1$ (**Lipschitz**) merely limits the slope to $K$, whereas any $p > 1$ (super-linear **Hölder**) squeezes the derivative to $0$ everywhere.',
      whyItExists:
        'Dividing both sides by $|x - y|$ turns an abstract inequality directly into a bound on the difference quotient — letting you prove a function is flat (constant) without ever being told its formula!',
      howItWorks: [
        '**Divide by $|x - y|$ ($x \\neq y$):** Gives $0 \\le \\left|\\frac{f(x) - f(y)}{x - y}\\right| \\le K|x - y|^{p-1}$.',
        '**Case $p = 1$ (Lipschitz):** Bound becomes $K$ (slope is capped by $K$, e.g., $\\sin x$ with $K = 1$; $f$ need not be constant).',
        '**Case $p > 1$ (Constant Trap!):** As $x \\to y$, $|x - y|^{p-1} \\to 0$, squeezing $f\'(y) = 0$ for EVERY $y$, which forces $f$ to be a constant!',
      ],
      tinyExample: '$|f(x) - f(y)| \\le (x - y)^2$ for all $x, y$ forces $f\'(y) = 0$ everywhere, so $f$ must be constant.',
      howItConnects:
        'Directly solves **GATE DA 2025 Q.59** in 15 seconds — a flagship high-yield Calculus trick.',
      prerequisiteTerms: ['Derivative (Instantaneous Slope)', 'Mean Value Theorem (MVT)'],
    },
    {
      term: 'Mean Value Theorem (MVT)',
      symbol: '$f\'(c) = \\frac{f(b) - f(a)}{b - a}$',
      category: 'Calculus',
      plainEnglish:
        'In plain words, if a smooth car averages $60\\text{ km/h}$ on a trip, its speedometer must have hit $60\\text{ km/h}$ at some instant; in particular, if $f\'(x) = 0$ everywhere, then $f(b) - f(a) = 0$ so $f$ is constant.',
      whyItExists:
        'MVT is the bridge connecting local slopes $f\'(x)$ to global behavior $f(b) - f(a)$ — proving why $f\' > 0$ forces an increasing curve, why $f\' \\equiv 0$ forces a flat constant, and bounding $|f(b) - f(a)|$.',
      howItWorks: [
        '**Two Hypotheses:** $f$ must be continuous on closed $[a, b]$ and differentiable on open $(a, b)$.',
        '**Guaranteed Conclusion:** There exists at least one interior point $c \\in (a, b)$ whose tangent slope $f\'(c)$ equals the secant slope $\\frac{f(b) - f(a)}{b - a}$.',
        '**Rolle’s Special Case:** If $f(a) = f(b)$, then $f\'(c) = 0$ somewhere inside $(a, b)$ — guaranteeing a flat point between any two roots!',
      ],
      tinyExample: 'Once $f\'(x) \\equiv 0$ on $\\mathbb{R}$, MVT immediately guarantees $f(1) - f(0) = 0$.',
      howItConnects:
        'Completes the constant-function proof of **GATE DA 2025 Q.59** and underpins root-counting and monotonicity proofs in Ch.6.',
      prerequisiteTerms: ['Secant Line vs. Tangent Line', 'Derivative (Instantaneous Slope)'],
    },
  ],
  generatorId: 'sigmoid-sgd-gen',
  concepts: [
    {
      id: 'c4-1',
      title: 'Secant-to-Tangent Slope, LHD = RHD, and Why Kinks Break Derivatives (ReLU)',
      subtitle: 'Building the derivative from concrete numbers and testing $|x|$, $\\text{ReLU}(x)$, and $x|x|$',
      priority: 'core-pillar',
      buildsOn: 'Ch.2 Difference quotient limit & Ch.3 Continuity',
      sandboxId: 'relu-sigmoid-diff-lab',
      whyStudy:
        'Every time a Machine Learning model trains via Gradient Descent, it asks one question at its current weight $w$: *"If I nudge $w$ slightly to the right, how fast does the loss go up or down?"* That instantaneous rate of change is the **derivative** $f\'(c)$! It also turns a continuous CDF $F_X(x)$ into a Probability Density Function $f_X(x) = F\'_X(x)$ in Week 2, and explains why **ReLU** — the most famous activation function in Deep Learning — is continuous everywhere yet has a sharp non-differentiable corner right at $x = 0$ (**GATE DA 2025 Q.48**).',
      groundRules: [
        '**The Microscope (Local Linearity) Rule:** A function $f$ is differentiable at $x = c$ if and only if zooming in infinitely close around $(c, f(c))$ flattens the curve into a **single non-vertical straight line**. The slope of that line is the derivative $f\'(c) = \\lim_{h \\to 0} \\frac{f(c+h) - f(c)}{h}$ (where $h$ is the tiny horizontal step away from $c$).',
        '**Two-Sided Slope Agreement (LHD = RHD):** Because $h \\to 0$ approaches from both negative steps ($h \\to 0^-$, giving the **Left-Hand Derivative** $f\'_-(c)$) and positive steps ($h \\to 0^+$, giving the **Right-Hand Derivative** $f\'_+(c)$), the derivative $f\'(c)$ exists if and only if BOTH slopes exist as finite real numbers and **match** ($f\'_-(c) = f\'_+(c) \\in \\mathbb{R}$). A sharp corner (like $|x|$ or $\\text{ReLU}(x)$ at $0$) or a vertical cliff ($x^{1/3}$ at $0$, slope $+\\infty$) breaks differentiability!',
        '**Differentiable $\\implies$ Continuous (One-Way Street!):** If $f\'(c)$ exists as a finite number, then $f(c + h) - f(c) = \\frac{f(c+h)-f(c)}{h} \\cdot h \\to f\'(c) \\cdot 0 = 0$, which forces $\\lim_{h \\to 0} f(c + h) = f(c)$ — so $f$ MUST be continuous at $c$! Therefore, **discontinuous at $c$ immediately kills differentiability at $c$**, while the converse is FALSE ($|x|$ and $\\text{ReLU}(x)$ are continuous at $0$ yet NOT differentiable there!).',
        '**Multiplication by $(x - c)$ Heals a Corner at $c$:** Near $x = 0$, $|x|$ has a sharp $V$-corner (power $1$). Multiplying by $x$ (or any smooth $h(x)$ with $h(0) = 0$) squeezes the difference quotient $\\frac{h(x)|x|}{x} = h(x)\\frac{|x|}{x} \\to 0 \\cdot (\\pm 1) = 0$, turning a sharp corner into a smooth flat tangent ($x|x|$ is $C^1$ differentiable everywhere)!',
      ],
      toyExample: {
        title: 'Zooming In on Smooth $x^2$ vs. Sharp $\\text{ReLU}(x) = \\max(x, 0)$ at $x = 0$',
        scenario:
          'Remember that the average slope (secant slope) between $x = 0$ and a nearby point $x = h$ is $\\frac{f(0+h) - f(0)}{h}$. Let’s test a tiny step to the left ($h = -0.01$) and a tiny step to the right ($h = +0.01$) on smooth $f(x) = x^2$ versus sharp $\\text{ReLU}(x)$:',
        walkthroughSteps: [
          '1. **On $f(x) = x^2$ (Smooth Cup):** Left slope $= \\frac{(-0.01)^2 - 0}{-0.01} = \\frac{+0.0001}{-0.01} = -0.01 \\to 0$. Right slope $= \\frac{(0.01)^2 - 0}{0.01} = +0.01 \\to 0$. Both approach **$0$** — zooming in flattens the parabola into a horizontal line of slope $0$!',
          '2. **On $\\text{ReLU}(x) = \\max(x, 0)$ (Sharp Hinge):** For ANY negative step $h < 0$, $\\text{ReLU}(h) = 0$, so the left slope is $\\frac{0 - 0}{h} = \\mathbf{0}$ ($\\text{LHD} = 0$). For ANY positive step $h > 0$, $\\text{ReLU}(h) = h$, so the right slope is $\\frac{h - 0}{h} = \\mathbf{1}$ ($\\text{RHD} = 1$).',
          '3. **Compare both sides:** Zooming in $1{,}000{,}000\\times$ at $x = 0$ on $\\text{ReLU}$ NEVER flattens that $45^\\circ$ bend! Since $\\text{LHD }(0) \\neq \\text{RHD }(1)$, $\\text{ReLU}$ is **continuous everywhere, yet NOT differentiable at $x = 0$**!',
        ],
        ahaMoment:
          'Hold onto this crisp contrast: **continuity** only asks whether the two pieces *meet*, while **differentiability** asks whether they meet **smoothly without a sharp corner (LHD $=$ RHD)** and without shooting straight up into a vertical tangent!',
      },
      theoremAndFormula: {
        statement:
          '$f$ is differentiable at $c$ if and only if the Left-Hand Derivative ($f\'_-(c)$) and Right-Hand Derivative ($f\'_+(c)$) both exist as finite real numbers and are equal:',
        formulaLatex:
          'f\'(c) = \\lim_{h \\to 0} \\frac{f(c+h) - f(c)}{h} \\;\\text{ exists } \\iff f\'_-(c) = f\'_+(c) \\in \\mathbb{R} \\implies f \\text{ is continuous at } c',
        plainEnglishDecoding:
          'Read that chain of arrows from left to right: the derivative $f\'(c)$ exists **means the exact same thing as** ($\\iff$) the incoming left slope $f\'_-(c)$ and outgoing right slope $f\'_+(c)$ matching at a finite real number ($\\in \\mathbb{R}$), which automatically **forces** ($\\implies$) $f$ to be continuous at $c$. So here is a priceless exam shortcut: **if $f$ is NOT continuous at $c$, stop right there — it can NEVER be differentiable at $c$!**',
        workedMiniExamples: [
          {
            prompt: 'Is $g(x) = x|x|$ differentiable at $x = 0$? Does $g\'\'(0)$ exist?',
            solution:
              '**Step 1 (Split by sign of $x$):** For $x \\ge 0$, $|x| = x \\implies g(x) = x^2 \\implies g\'(x) = 2x$. For $x < 0$, $|x| = -x \\implies g(x) = -x^2 \\implies g\'(x) = -2x$.\n**Step 2 (Check LHD and RHD at $0$):** Both $g\'_-(0) = -2(0) = 0$ and $g\'_+(0) = 2(0) = 0$ agree (and $g$ is continuous at $0$), so $g$ **IS differentiable everywhere** ($C^1$), with formula $g\'(x) = 2|x|$!\n**Step 3 (Check 2nd derivative $g\'\'(0)$):** Because $g\'(x) = 2|x|$ itself has a sharp $V$-corner at $0$ (left slope $-2$, right slope $+2$), **$g\'\'(0)$ does NOT exist** (so $g$ is $C^1$, NOT $C^2$)!',
          },
          {
            prompt: 'Check differentiability of $f(x) = x^{1/3}$ at $x = 0$.',
            solution:
              '**Step 1 (Form the difference quotient at $c = 0$):** $\\frac{f(0 + h) - f(0)}{h} = \\frac{h^{1/3} - 0}{h} = h^{1/3 - 1} = h^{-2/3} = \\frac{1}{(h^2)^{1/3}}$.\n**Step 2 (Take $h \\to 0$):** As $h \\to 0$, $h^2 \\to 0^+$, so $\\frac{1}{(h^2)^{1/3}} \\to +\\infty$ (NOT a finite real number!).\n**Step 3 (Conclude):** Continuous at $0$, yet **NOT differentiable at $0$** because the tangent line stands straight up vertically!',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'Because $|x|$ is not differentiable at $0$, any product $h(x)\\cdot |x|$ with smooth $h$ is also not differentiable at $0$.',
          reality: 'If smooth $h(0) = 0$, the product $h(x)|x|$ IS differentiable at $0$ (with derivative $0$)! Why? $\\frac{h(x)|x| - 0}{x} = h(x)\\frac{|x|}{x} \\to 0 \\cdot (\\pm 1) = 0$!',
          counterExample: '$\\sin(x)\\cdot |x|$ and $(x-2)|x-2|$ are smoothly differentiable everywhere!',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 6',
          targetWeek: 7,
          topic: 'ReLU Activation Properties in Neural Nets',
          whyItMatters: 'GATE DA 2025 Q.48 was a 2-mark MSQ directly asking whether $\\text{ReLU}(x)$ is continuous everywhere and non-differentiable at $0$!',
          pyqProof: 'GATE DA 2025 · Q.48 (2M MSQ)',
        },
      ],
    },
    {
      id: 'c4-2',
      title: 'Algebra of Derivatives & Smooth Piecewise Gluing ($C^1$)',
      subtitle: 'Differentiability closure rules and solving $(a,b,c)$ smoothly via symmetry',
      priority: 'core-pillar',
      buildsOn: 'Step 4.1 LHD = RHD & Ch.3 Piecewise Continuity',
      whyStudy:
        'Complex models and loss functions (like Huber loss in Regression, spline curves, or composite neural layers $f(g(x))$) are built by adding, multiplying, dividing, composing, or stitching simpler functions together. You need to know two things cold for GATE DA: **(1) Which algebraic combinations preserve differentiability at a single point $c$** (tested with a surgical Chain-Rule trap in **GATE DA 2025 Q.24**), and **(2) how to glue piecewise formulas smoothly ($C^1$) in 20 seconds** (tested in **GATE DA 2024 Q.37**).',
      groundRules: [
        '**Algebraic Closure at a Single Point $c$:** If BOTH $f$ and $g$ are differentiable at $c$, then $f \\pm g$ and $f \\cdot g$ are ALWAYS differentiable at $c$, and $f / g$ is differentiable at $c$ **as long as the denominator $g(c) \\neq 0$** (that is why GATE DA 2025 Q.24 gave $g: \\mathbb{R} \\to (1, \\infty)$ — to guarantee $g(c) > 1 > 0$!).',
        '**Pointwise Chain-Rule Location Rule (Huge GATE Trap!):** Differentiating a composition $f(g(x))$ at $x = c$ gives $f\'(g(c)) \\cdot g\'(c)$. Notice where the outer function $f$ gets evaluated: at **$g(c)$**, NOT at $c$! Knowing $f$ is differentiable at $c$ tells you NOTHING about whether $f$ has a kink over at $g(c)$!',
        '**$C^1$ Smooth Piecewise Gluing Requires BOTH Height Match AND Slope Match:** Think of $C^1$ as "continuous with a continuous first derivative (zero jumps, zero corners)." At every boundary $x = c$, you MUST verify **(1) heights meet** ($g(c) = h(c)$) AND **(2) slopes meet** ($g\'(c) = h\'(c)$). Matching slopes alone is illegal if the two pieces hover apart with a vertical jump!',
        '**Solve Slopes Before Heights (Algebra Speed Rule):** Differentiating erases additive constants like $+c$ or $+n$! So when finding unknown parameters $(a, b, c)$, check **Even/Odd symmetry first**, match **derivatives second** (immediately isolating $a$), and match **heights last** (plugging $a$ in to read off $c$).',
      ],
      toyExample: {
        title: 'Designing a Rollercoaster Transition From Straight Ramp to Parabola',
        scenario:
          'Picture yourself designing a rollercoaster track (this is GATE DA 2024 Q.37!): you want a smooth middle parabola $ax^2 + bx + c$ on $[-2, 2]$ connecting a left straight ramp $y = -x$ ($x < -2$) to a right ramp $y = x$ ($x > 2$). If you only match heights at $\\pm 2$, riders get jolted by a sharp bend — watch how effortlessly you can solve $(a, b, c)$:',
        walkthroughSteps: [
          '1. **Symmetry Shortcut First:** The left ramp $y = -x$ ($x < -2$) and right ramp $y = +x$ ($x > 2$) together form $|x|$, which is **Even** (mirror-symmetric across $x = 0$)! A smooth symmetric bridge across $[-2, 2]$ MUST also be even, which kills the odd term $bx$ immediately: **$b = 0$** in 2 seconds!',
          '2. **Slope Match SECOND (kills $c$ cleanly!):** The parabola’s derivative is $2ax + b = 2ax$. At the right seam $x = 2$, its slope $2a(2) = 4a$ must match the right ramp’s slope ($\\frac{d}{dx}(x) = +1$). Solving $4a = 1$ gives **$a = 1/4$**! (Check $x = -2$: slope $2(1/4)(-2) = -1$, automatically matching $-x$!)',
          '3. **Height Match LAST:** Now plug $a = 1/4$ and $b = 0$ into the parabola at $x = 2$: $\\frac{1}{4}(2)^2 + c = 1 + c$. Equating to the right ramp height $2$ gives $1 + c = 2 \\implies$ **$c = 1$**! Total solve time: **20 seconds**!',
        ],
        ahaMoment:
          'Keep this 3-part sequence ready for every smooth piecewise gluing problem: **(1) check Even/Odd symmetry first**, **(2) match derivatives next** (because constant terms like $c$ vanish cleanly!), and **(3) match heights last** so the pieces never hover apart!',
      },
      theoremAndFormula: {
        statement:
          'If $f$ and $g$ are differentiable at $c$, then $f \\pm g$, $f \\cdot g$, and $(f \\circ g)$ (when $f$ is differentiable at **$g(c)$**) are ALWAYS differentiable at $c$, and $f / g$ is differentiable at $c$ **provided $g(c) \\neq 0$**:',
        formulaLatex:
          '(f \\cdot g)\'(c) = f\'(c)g(c) + f(c)g\'(c), \\qquad \\left(\\frac{f}{g}\\right)\'(c) = \\frac{f\'(c)g(c) - f(c)g\'(c)}{[g(c)]^2} \\;\\big(g(c) \\neq 0\\big)',
        plainEnglishDecoding:
          'Always read the declared codomain in GATE MSQs! In GATE DA 2025 Q.24, the problem intentionally defined $g: \\mathbb{R} \\to (1, \\infty)$ — because every output of $g$ sits strictly above $1$, $g(c)$ can NEVER equal $0$, which makes the quotient $f(x)/g(x)$ safely differentiable at $c$! Meanwhile, $(f \\circ g)(x) = f(g(x))$ failed because $f$ was only promised differentiable at $c$, NOT at $g(c)$!',
        workedMiniExamples: [
          {
            prompt: 'If $f(x) = \\begin{cases} x^2 + 3, & x \\le 1 \\\\ mx + n, & x > 1 \\end{cases}$ is differentiable at $x = 1$, find $(m, n)$.',
            solution:
              '**Step 1 (Slope match at $x = 1$ first — kills $n$!):** Derivative of $x^2 + 3$ is $2x$ (value $2$ at $x = 1$); derivative of $mx + n$ is $m$. Setting them equal gives **$m = 2$**.\n**Step 2 (Height match at $x = 1$ next):** Left height $= 1^2 + 3 = 4$; right limit $= m(1) + n = 2 + n$. Setting $4 = 2 + n$ gives **$n = 2$**.',
          },
          {
            prompt: 'Why is $h(x) = \\begin{cases} x^2, & x \\le 1 \\\\ 2x + 5, & x > 1 \\end{cases}$ NOT differentiable at $x = 1$ even though both side derivatives equal $2$?',
            solution:
              '**Step 1 (Check continuity FIRST!):** At $x = 1$, left height $= 1^2 = 1$, while right limit $= 2(1) + 5 = 7$. Since $1 \\neq 7$, $h$ has a vertical jump of $6$ at $x = 1$!\n**Step 2 (Apply Ground Rule 3):** Differentiability requires continuity first — plugging into the formal right-hand difference quotient gives $\\lim_{h \\to 0^+} \\frac{(2(1+h) + 5) - 1}{h} = \\lim_{h \\to 0^+} \\frac{6 + 2h}{h} = +\\infty$, NOT $2$!',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'Checking $\\lim_{x\\to c^-} f\'(x) = \\lim_{x\\to c^+} f\'(x)$ alone proves $f$ is differentiable at $c$.',
          reality: 'FATAL TRAP! Derivative formulas erase additive constants, so two disconnected parallel pieces have equal slopes yet jump at $c$! Always check continuity too.',
          counterExample: '$f(x) = x$ ($x \\le 0$) and $x + 10$ ($x > 0$) has slope $1$ on both sides, yet jumps by $10$ at $x=0$!',
        },
      ],
    },
    {
      id: 'c4-3',
      title: 'Sigmoid Self-Derivative & Dead-ReLU Chain Rule in Neural Nets',
      subtitle: 'Why backprop never recomputes exponentials — and how inactive ReLUs zero out paths',
      priority: 'core-pillar',
      buildsOn: 'Step 4.2 Quotient & Chain Rules',
      whyStudy:
        'Training ANY neural network — from a 1-neuron Logistic Regressor to a billion-parameter LLM — boils down to applying the **Chain Rule** backwards through layers (**Backpropagation**). GATE DA directly tests both flagship activations: computing **Sigmoid’s slope purely from its output** (**GATE DA 2024 Q.33**) and finding partial derivatives in a **multi-neuron ReLU computation graph** (**GATE DA 2025 Q.42**). Learning the self-derivative identities and the "forward-pass-first" habit turns these into guaranteed full-mark questions.',
      groundRules: [
        '**Chain Rule = Multiplying Linked Gear Ratios:** When an input $w$ feeds into an inner box $z = g(w)$, and $z$ feeds into an outer box $y = f(z)$, nudging $w$ multiplies the rates along the wire: $\\frac{dy}{dw} = f\'(z) \\cdot g\'(w)$. If $w$ influences $y$ through multiple parallel paths, simply **add** the products from each path!',
        '**Partial Derivative ($\\frac{\\partial y}{\\partial w}$) Means Freeze Every Other Variable:** The curly $\\partial$ symbol is NOT a scary new kind of calculus — it literally just means *"treat every variable except $w$ as a frozen constant number, and take a normal 1-variable derivative with respect to $w$!"*',
        '**Sigmoid & Tanh Express Their Slopes Purely From Their Own Outputs:** For $\\sigma(z) = \\frac{1}{1 + e^{-z}}$, its slope equals $\\sigma(z)(1 - \\sigma(z))$ (which NEVER exceeds $0.5 \\times 0.5 = 0.25$, causing **vanishing gradients** in deep sigmoid nets!). For $\\tanh(z)$, its slope equals $1 - \\tanh^2(z)$ (peaking at $1$). You NEVER need to invert for $z$ when the output value is already given!',
        '**ReLU Acts Like an On/Off Electrical Switch (Forward Pass First!):** Look at the pre-activation number $z$ going into $\\text{ReLU}(z) = \\max(z, 0)$ BEFORE differentiating anything. If $z > 0$, the switch is **ON** ($\\text{ReLU}(z) = z$, slope $= 1$, pass straight through); if $z < 0$, the switch is **OFF / DEAD** ($\\text{ReLU}(z) = 0$, slope $= 0$, blocking every gradient upstream of it)!',
      ],
      toyExample: {
        title: 'Computing Sigmoid’s Slope at $f(x) = 0.4$ Without Touching $\\ln$ or $e^{-x}$',
        scenario:
          'GATE DA 2024 Q.33 asks a lovely question: for $f(x) = \\frac{1}{1+e^{-x}}$, find $f\'(x)$ at the point where $f(x) = 0.4$. Don’t reach for your calculator to solve for $x$ — watch how cleanly $f\'(x)$ rewrites itself in terms of $f(x)$:',
        walkthroughSteps: [
          '1. **Differentiate $(1 + e^{-x})^{-1}$ by the Chain Rule:** Outer power rule brings down $-1$ and lowers the power to $-2$; inner derivative of $(1 + e^{-x})$ is $-e^{-x}$. Multiplying gives $f\'(x) = -(1 + e^{-x})^{-2} \\cdot (-e^{-x}) = \\frac{e^{-x}}{(1+e^{-x})^2}$.',
          '2. **Split the fraction cleanly into $f(x)$ and $1 - f(x)$:** Notice $1 - f(x) = 1 - \\frac{1}{1 + e^{-x}} = \\frac{(1 + e^{-x}) - 1}{1 + e^{-x}} = \\frac{e^{-x}}{1 + e^{-x}}$! Therefore $\\frac{e^{-x}}{(1+e^{-x})^2} = \\frac{1}{1+e^{-x}} \\cdot \\frac{e^{-x}}{1+e^{-x}} = f(x) \\cdot \\big(1 - f(x)\\big)$!',
          '3. **Plug $f(x) = 0.4$ straight in:** $f\'(x) = 0.4 \\times (1 - 0.4) = 0.4 \\times 0.6 = \\mathbf{0.24}$ — solved in **4 seconds** without ever knowing $x$!',
        ],
        ahaMoment:
          'Think about how clever that is: deep-learning frameworks cache the forward output $a = \\sigma(z)$ precisely so the backward pass can compute the slope in one multiplication $a(1 - a)$ without ever calling `exp()` again! And $\\tanh(z)$ has the exact same magic: $\\tanh\'(z) = 1 - \\tanh^2(z)$.',
      },
      theoremAndFormula: {
        statement:
          '**Chain Rule** $(f(g(x)))\' = f\'(g(x)) \\cdot g\'(x)$ multiplies local derivatives along every path from output to parameter. For the three flagship ML activations:',
        formulaLatex:
          '\\sigma\'(z) = \\sigma(z)\\big(1 - \\sigma(z)\\big), \\qquad \\tanh\'(z) = 1 - \\tanh^2(z), \\qquad \\text{ReLU}\'(z) = \\begin{cases} 1, & z > 0 \\\\ 0, & z < 0 \\end{cases}',
        plainEnglishDecoding:
          'Here is the golden habit for any ReLU network question (like GATE DA 2025 Q.42): **always compute the forward-pass pre-activation numbers $z_i$ first!** Whenever a hidden neuron has $z_i < 0$, it outputs $0$ and has slope $\\text{ReLU}\'(z_i) = 0$, so every weight feeding solely into that dead neuron immediately gets partial derivative **$0$** with zero algebra — while every active neuron ($z_i > 0$) simply becomes a plain wire $\\text{ReLU}(z_i) = z_i$!',
        workedMiniExamples: [
          {
            prompt: 'What is the maximum possible slope of the Sigmoid function $\\sigma(x)$ on $\\mathbb{R}$?',
            solution:
              '**Step 1 (Rewrite slope using output $p = \\sigma(x)$):** Since $\\sigma(x)$ outputs probabilities $p \\in (0, 1)$, its slope is $\\sigma\'(x) = p(1 - p) = p - p^2$.\n**Step 2 (Maximize the downward parabola $p - p^2$):** Its derivative wrt $p$ is $1 - 2p = 0 \\implies p = 0.5$ (which occurs at $x = 0$).\n**Step 3 (Compute max slope):** $0.5 \\times (1 - 0.5) = \\mathbf{0.25}$! (Multiplying many factors $\\le 0.25$ across deep layers shrinks gradients exponentially — the famous **vanishing gradient problem**!)',
          },
          {
            prompt: 'Let $y = \\text{ReLU}(2u - 3v) + 4\\,\\text{ReLU}(au - fv)$ at $u=2, v=3$ with $a=1, f=2$. Find $\\frac{\\partial y}{\\partial f}$.',
            solution:
              '**Step 1 (Run the forward pass first!):** Compute the pre-activation of the second ReLU (the only one containing $f$): $z_2 = a u - f v = (1)(2) - (2)(3) = 2 - 6 = -4$.\n**Step 2 (Check the ReLU switch):** Because $z_2 = -4 < 0$, this neuron is **DEAD** ($\\text{ReLU}\'(-4) = 0$)! A tiny wiggle in $f$ keeps $z_2$ negative and output pinned at $0$, so $\\frac{\\partial y}{\\partial f} = \\mathbf{0}$ instantly!',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'Sigmoid’s derivative peaks at $1$ like $\\tanh\'(0) = 1$ and $\\text{ReLU}\'(x>0) = 1$.',
          reality: '$\\sigma\'(0) = 0.25$ (one-fourth!), whereas $\\tanh\'(0) = 1 - 0^2 = 1$ because $\\tanh(x) = 2\\sigma(2x) - 1$!',
          counterExample: 'At $x = 0$, $\\sigma(0) = 0.5 \\implies \\sigma\'(0) = 0.5(0.5) = 0.25$.',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 6',
          targetWeek: 7,
          topic: 'Backpropagation in Feed-Forward MLPs',
          whyItMatters: 'GATE DA 2025 Q.42 tested a 3-ReLU computation graph where one inactive ReLU gave $\\partial y/\\partial f = 0$ and the active path multiplied weights to give $\\partial y/\\partial a = 8$!',
          pyqProof: 'GATE DA 2024 · Q.33 (1M NAT) & GATE DA 2025 · Q.42 (2M MCQ)',
        },
      ],
    },
    {
      id: 'c4-4',
      title: 'The Lipschitz / Hölder Squeeze Zero-Derivative Trick',
      subtitle: 'Why $|f(x) - f(y)| \\le K|x - y|^p$ with $p > 1$ forces $f(x)$ to be completely CONSTANT',
      priority: 'high-yield',
      buildsOn: 'Step 4.1 Difference Quotient + Ch.2 Squeeze Theorem',
      whyStudy:
        'In Machine Learning optimization theory (Lipschitz-smooth losses, convergence proofs for Gradient Descent) and in pure Calculus reasoning, we often don’t know a function’s exact formula — we only know an **inequality** bounding how fast $f(x)$ can change between any two points $x$ and $y$. **GATE DA 2025 Q.59** turned this exact idea into a 2-mark NAT ($|f(x) - f(y)| \\le (x - y)^2 \\implies$ find $f(1) - f(0)$) that stumped anyone who tried plugging $x = 1, y = 0$ directly, yet takes **5 seconds** once you know why exponents $p > 1$ crush the derivative to zero everywhere!',
      groundRules: [
        '**Divide by $|x - y|$ to Turn a Distance Bound Into a Slope Bound:** For any two distinct numbers $x \\neq y$, dividing $|f(x) - f(y)| \\le K|x - y|^p$ by the positive distance $|x - y|$ immediately bounds the secant slope: $0 \\le \\left|\\frac{f(x) - f(y)}{x - y}\\right| \\le K|x - y|^{p - 1}$.',
        '**Why $p = 1$ vs. $p > 1$ Is Night and Day:** When $p = 1$ (**Lipschitz condition**), $|x - y|^{1 - 1} = 1$, which merely caps the slope at $\\le K$ (for instance $f(x) = Kx$ moves freely at speed $K$). When **$p > 1$** (super-linear Hölder, like $p = 1.5$ or $p = 2$), the leftover exponent $p - 1 > 0$, so sending $x \\to y$ shrinks $K|x - y|^{p-1} \\to 0$ — squeezing $f\'(y) = 0$ at **every single point $y \\in \\mathbb{R}$**!',
        '**Zero Derivative Everywhere Forces a Flat Constant (Mean Value Theorem):** By the Mean Value Theorem, for any two numbers $a$ and $b$, $f(b) - f(a) = f\'(c)(b - a)$ for some $c$ between $a$ and $b$. If $f\'(c) = 0$ everywhere (written $f\'(x) \\equiv 0$, where $\\equiv$ means "identically equal for every input"), then $f(b) - f(a) = 0$, so $f$ is completely constant!',
        '**Quantifier Check ("For ALL $x, y$" Matters!):** The bound MUST hold for **all pairs** $x, y \\in \\mathbb{R}$ so you can prove $f\'(y) = 0$ at *every* $y$. If $y$ is frozen at one point (like $|f(x) - f(0)| \\le x^2$), it only forces $f\'(0) = 0$ right at the origin — $f(x) = x^2$ obeys it without being constant!',
      ],
      toyExample: {
        title: 'A Car Allowed to Move At Most $t^2$ Meters Over Any Tiny Time Interval $t$',
        scenario:
          'Imagine a car whose position $f$ obeys a strange speed rule (this is GATE DA 2025 Q.59!): over ANY time gap $h = x - y$ seconds, it can move at most $h^2$ meters, meaning $|f(x) - f(y)| \\le h^2$. Let’s figure out how fast this car can possibly be moving at any instant $y$:',
        walkthroughSteps: [
          '1. **Compute average speed over a tiny window $h \\neq 0$:** Divide distance by time: $\\left|\\frac{f(y+h) - f(y)}{h}\\right| \\le \\frac{h^2}{|h|} = |h|$.',
          '2. **Plug concrete tiny windows:** Over $h = 0.001\\text{ s}$, the car’s average speed is at most $0.001\\text{ m/s}$. Over $h = 10^{-9}\\text{ s}$, its average speed is at most $10^{-9}\\text{ m/s}$!',
          '3. **Send $h \\to 0$ via Squeeze Theorem:** Since $0 \\le \\left|\\frac{f(y+h)-f(y)}{h}\\right| \\le |h| \\to 0$, instantaneous velocity $f\'(y) = 0$ at **every single moment $y \\in \\mathbb{R}$**! A car whose speedometer reads $0$ at every instant never moves an inch: $f(1) - f(0) = \\mathbf{0}$!',
        ],
        ahaMoment:
          'Notice the night-and-day difference between $p = 1$ and $p > 1$: an exponent $p = 1$ ($|f(x)-f(y)| \\le K|x-y|$) only caps the slope at $K$, whereas **ANY exponent strictly bigger than $1$** ($p = 1.01, 1.5, 2\\dots$) leaves a leftover $|h|^{p-1} \\to 0$ after dividing by $|h|$, forcing $f\'(y) \\equiv 0$ everywhere so $f$ can never move!',
      },
      theoremAndFormula: {
        statement:
          '**Hölder Constant Theorem:** If $f: \\mathbb{R} \\to \\mathbb{R}$ satisfies $|f(x) - f(y)| \\le K|x - y|^p$ for all $x, y \\in \\mathbb{R}$ with constants $K \\ge 0$ and **$p > 1$**, then $f$ is differentiable everywhere with $f\'(x) \\equiv 0$, so **$f$ is a constant function**!',
        formulaLatex:
          '|f(x) - f(y)| \\le K|x - y|^p \\;(p > 1) \\implies \\left|\\frac{f(x)-f(y)}{x-y}\\right| \\le K|x-y|^{p-1} \\xrightarrow{x\\to y} 0 \\implies f(x) \\equiv C',
        plainEnglishDecoding:
          'Notice how powerful this is: even if the exam question NEVER states up front that $f$ is continuous or differentiable, the inequality $|f(x) - f(y)| \\le K|x - y|^p$ ($p > 1$) **proves differentiability and $f\'(y) = 0$ all by itself** via the Squeeze Theorem! And $f(x) \\equiv C$ (meaning identically equal to one fixed constant $C$ for every $x$) immediately forces $f(b) - f(a) = 0$ for any two points $a, b$.',
        workedMiniExamples: [
          {
            prompt: 'Given $|f(x) - f(y)| \\le (x - y)^2$ for all $x, y \\in \\mathbb{R}$ and $f(0) = 7$, find $f(5)$.',
            solution:
              '**Step 1 (Check exponent $p$ and quantifier):** Here $K = 1$, $p = 2 > 1$, and it holds for **all** $x, y \\in \\mathbb{R}$.\n**Step 2 (Apply Hölder Constant Theorem):** $f\'(x) \\equiv 0$ everywhere, so $f$ is constant across all of $\\mathbb{R}$.\n**Step 3 (Read off $f(5)$):** $f(5) = f(0) = \\mathbf{7}$!',
          },
          {
            prompt: 'Does $|f(x) - f(y)| \\le 3|x - y|$ force $f$ to be constant?',
            solution:
              '**Step 1 (Check exponent $p$):** Here $p = 1$ (NOT strictly greater than $1$!).\n**Step 2 (Divide by $|x - y|$):** $\\left|\\frac{f(x) - f(y)}{x - y}\\right| \\le 3$ — this only says the slope never exceeds $3$, NOT that the slope is $0$!\n**Step 3 (Concrete counterexample):** $f(x) = 2x$ or $f(x) = 3\\sin x$ obeys the bound everywhere while definitely NOT being constant!',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'If $|f(x) - f(0)| \\le x^2$ holds ONLY at the fixed point $y = 0$ (not all pairs $x, y$), then $f$ is still constant everywhere.',
          reality: 'WATCH THIS! Fixing $y = 0$ only proves $f(0) = 0$ and $f\'(0) = 0$ at the origin — away from $0$, $f(x) = x^2$ satisfies $|x^2 - 0| \\le x^2$ without being constant! You need the bound for **all $x, y$** to get $f\'(y) = 0$ everywhere!',
          counterExample: '$f(x) = x^2$ satisfies $|f(x) - f(0)| \\le x^2$, yet $f(1) = 1 \\neq f(0)$!',
        },
      ],
    },
  ],
  howToThinkPlaybook: [
    {
      id: 'pb-4-1',
      title: 'Smooth Piecewise Gluing ($C^1$) in 20 Seconds via Symmetry + Slope-First',
      difficulty: 'Tricky GATE 2-Mark',
      relatedPyqs: ['GATE DA 2024 · Q.37 (2M MCQ)'],
      problemStatement:
        'Let $f: \\mathbb{R} \\to \\mathbb{R}$ be defined as $$f(x) = \\begin{cases} -x, & x < -2 \\\\ ax^2 + bx + c, & x \\in [-2, 2] \\\\ x, & x > 2 \\end{cases}$$ Find $(a, b, c)$ such that $f$ is continuous and differentiable everywhere.',
      triggerCue:
        'A quadratic $ax^2 + bx + c$ smoothly bridging symmetric outer rays ($-x$ on left, $+x$ on right) across $[-2, 2]$.',
      bruteForceTrap:
        'Writing 4 simultaneous equations in $a, b, c$ ($4a - 2b + c = 2$, $4a + 2b + c = 2$, $-4a + b = -1$, $4a + b = 1$) and doing full row reduction from scratch.',
      mentalShift:
        'Work smart in 3 effortless steps: first notice the outer pieces form $|x|$ (even symmetry!), which forces $b = 0$ right away; second match slopes at $x = 2$ so $c$ vanishes ($4a = 1 \\implies a = 1/4$); third match heights at $x = 2$ to lock in $c = 1$.',
      steps: [
        {
          label: 'Exploit Even Symmetry at x = ±2',
          detail:
            'Matching heights at $-2$ and $+2$: $4a - 2b + c = 2$ and $4a + 2b + c = 2$. Subtracting gives $4b = 0 \\implies b = 0$.',
        },
        {
          label: 'Match Derivative at x = 2 (kills c!)',
          detail:
            'Parabola slope $2ax + b = 2a(2) + 0 = 4a$ must equal right-ray slope $+1 \\implies a = \\frac{1}{4}$. (Notice at $x = -2$, slope is $2(1/4)(-2) = -1$, automatically matching $-x$!)',
        },
        {
          label: 'Match Value at x = 2 to lock in c',
          detail:
            '$\\frac{1}{4}(2)^2 + 0 + c = 2 \\implies 1 + c = 2 \\implies c = 1$. Solution: $(a, b, c) = (1/4,\\; 0,\\; 1)$.',
        },
      ],
      lockInTakeaway:
        'Always solve piecewise $C^1$ problems in the order: **Symmetry $\\to$ Derivative Match $\\to$ Value Match**!',
    },
    {
      id: 'pb-4-2',
      title: 'Instant Zero-Derivative From Two-Point Inequality',
      difficulty: 'Tricky GATE 2-Mark',
      relatedPyqs: ['GATE DA 2025 · Q.59 (2M NAT)'],
      problemStatement:
        'Suppose $f: \\mathbb{R} \\to \\mathbb{R}$ satisfies $|f(x) - f(y)| \\le (x - y)^2$ for all $x, y \\in \\mathbb{R}$. What is the value of $f(1) - f(0)$?',
      triggerCue:
        'An inequality bounding $|f(x) - f(y)|$ by $|x - y|^p$ with exponent $p > 1$ holding **for all $x, y \\in \\mathbb{R}$**.',
      bruteForceTrap:
        'Plugging $x = 1, y = 0$ directly only gives $|f(1) - f(0)| \\le (1 - 0)^2 = 1$, which traps you into thinking $f(1)-f(0)$ could be anything in $[-1, 1]$!',
      mentalShift:
        'Instead of plugging one giant jump from $0$ to $1$, divide both sides by $|x - y|$ and let $x \\to y$ to prove $f\'(y) = 0$ everywhere! (You can also picture slicing $[0, 1]$ into $N$ tiny hops of size $1/N$: total movement is at most $N \\cdot (1/N)^2 = 1/N \\to 0$!)',
      steps: [
        {
          label: 'Form the difference quotient for x ≠ y',
          detail:
            '$$0 \\le \\left|\\frac{f(x) - f(y)}{x - y}\\right| \\le |x - y|$$',
        },
        {
          label: 'Take x → y via Squeeze Theorem',
          detail:
            'Right side $\\to 0$, so $f\'(y) = 0$ for every $y \\in \\mathbb{R}$. By Mean Value Theorem, $f$ is constant everywhere, so $f(1) - f(0) = 0$!',
        },
      ],
      lockInTakeaway:
        'Two-point bound $|f(x)-f(y)| \\le K|x-y|^p$ with $p > 1$ $\\implies f$ is CONSTANT ($f(a) - f(b) = 0$)!',
    },
    {
      id: 'pb-4-3',
      title: 'Evaluating Derivatives When Only the Output $f(x_0)$ Is Given',
      difficulty: 'Moderate',
      relatedPyqs: ['GATE DA 2024 · Q.33 (1M NAT)'],
      problemStatement:
        'For $f(x) = \\frac{1}{1 + e^{-x}}$, find $f\'(x)$ at the point where $f(x) = 0.4$.',
      triggerCue:
        'Question gives the **function output** $f(x_0) = y_0$ rather than $x_0$ for a logistic/sigmoid/tanh/exponential curve.',
      bruteForceTrap:
        'Solving $\\frac{1}{1+e^{-x}} = 0.4 \\implies e^{-x} = 1.5 \\implies x = -\\ln(1.5)$ on the GATE calculator and plugging back into $\\frac{e^{-x}}{(1+e^{-x})^2}$.',
      mentalShift:
        'Skip solving for $x_0$ altogether — rewrite $f\'(x)$ purely in terms of the output $f(x)$ itself ($f\' = f(1 - f)$) so you can plug $0.4$ straight in!',
      steps: [
        {
          label: 'Apply Sigmoid Self-Derivative Identity',
          detail: '$f\'(x) = f(x)\\big(1 - f(x)\\big) = 0.4 \\times (1 - 0.4) = 0.4 \\times 0.6 = 0.24$.',
        },
      ],
      lockInTakeaway:
        'Lock in both: $\\sigma\' = \\sigma(1 - \\sigma)$ and $\\tanh\' = 1 - \\tanh^2$!',
    },
    {
      id: 'pb-4-4',
      title: 'Dead-Neuron Shortcut on ReLU Backprop Graphs',
      difficulty: 'Tricky GATE 2-Mark',
      relatedPyqs: ['GATE DA 2025 · Q.42 (2M MCQ)'],
      problemStatement:
        'In a 2-layer ReLU network with output $y$, hidden neurons compute $h_1 = \\text{ReLU}(z_1)$ and $h_2 = \\text{ReLU}(z_2)$. At input $(u, v) = (2, 3)$, suppose $z_1 = +5$ while $z_2 = -2$. How do you find $\\frac{\\partial y}{\\partial w}$ for weights feeding into $h_1$ vs $h_2$?',
      triggerCue:
        'Partial derivatives of a ReLU neural network evaluated at a concrete numerical input $(u, v)$.',
      bruteForceTrap:
        'Writing symbolic chain-rule formulas for every neuron before checking which ReLUs are positive vs negative!',
      mentalShift:
        'Always run the **forward pass numbers first**! Cross out every hidden neuron with $z < 0$ (dead ReLU means zero output and zero slope), and replace every active neuron ($z > 0$) with a plain straight wire `ReLU(z) = z` — suddenly the whole neural network turns into simple linear algebra!',
      steps: [
        {
          label: 'Evaluate pre-activations z_i numerically',
          detail: 'Since $z_2 = -2 < 0$, $h_2$ is DEAD: any parameter $f$ feeding ONLY into $z_2$ immediately has $\\frac{\\partial y}{\\partial f} = 0$!',
        },
        {
          label: 'Replace active ReLUs (z_i > 0) with linear expressions',
          detail: 'Since $z_1 = +5 > 0$, near $(2,3)$ we simply have $h_1 = z_1$, so $\\frac{\\partial y}{\\partial a}$ is just the product of weights along active paths $\\times$ the input multiplying $a$!',
        },
      ],
      lockInTakeaway:
        'On ReLU nets at a point: **1) Forward numbers $\\to$ 2) Delete $z < 0$ nodes $\\to$ 3) Multiply active path weights!**',
    },
  ],
  arsenalCards: [
    {
      id: 'ac-4-1',
      badge: 'Sigmoid & Tanh Self-Slopes',
      whenYouSpot: 'Derivative of $\\sigma(kx) = \\frac{1}{1+e^{-kx}}$ or $\\tanh(kx)$ given output value $y = f(x)$',
      directWeaponLatex: '\\sigma(kx)\' = k\\,\\sigma(kx)\\big(1 - \\sigma(kx)\\big), \\qquad \\tanh(kx)\' = k\\big(1 - \\tanh^2(kx)\\big)',
      instantRule: 'Never invert for $x$; plug output $y$ directly into $k y(1-y)$ or $k(1-y^2)$!',
      tenSecondExample: '$\\sigma(x)=0.4 \\implies \\sigma\'(x) = 0.4(0.6) = 0.24$ (GATE 2024 Q.33).',
      oneFatalTrap: 'Max slope of $\\sigma(x)$ is $0.25$ (at $\\sigma=0.5$), NOT $1$!',
    },
    {
      id: 'ac-4-2',
      badge: 'Kink vs Smooth Power Rule at 0',
      whenYouSpot: 'Differentiability MSQs with $|x - c|^p$ or $x|x|$ or $\\text{ReLU}(x)^p$',
      directWeaponLatex: '|x - c|^p \\text{ is differentiable at } c \\iff p > 1 \\;\\text{ (or } p = 0\\text{)}',
      instantRule: '$|x|$ and $\\text{ReLU}(x)$ ($p=1$) have a sharp kink at $0$; $x|x|$, $|x|^{1.5}$, and $\\text{ReLU}(x)^2$ ($p>1$) are smooth at $0$ with derivative $0$!',
      tenSecondExample: '$\\text{ReLU}(x)^2$ (Squared ReLU) is $C^1$ differentiable everywhere with derivative $2\\,\\text{ReLU}(x)$!',
      oneFatalTrap: '$x|x|$ is $C^1$ (first derivative $2|x|$ exists), NOT $C^2$ (second derivative fails at $0$)!',
    },
    {
      id: 'ac-4-3',
      badge: 'Hölder p > 1 Constant Killer',
      whenYouSpot: '$|f(x) - f(y)| \\le K|x - y|^p$ for all $x, y \\in \\mathbb{R}$ with $p > 1$',
      directWeaponLatex: 'p > 1 \\implies f\'(x) \\equiv 0 \\implies f(x) = \\text{constant everywhere}',
      instantRule: 'Any difference $f(b) - f(a)$ is immediately $0$!',
      tenSecondExample: '$|f(x)-f(y)| \\le (x-y)^2 \\implies f(1)-f(0) = 0$ (GATE 2025 Q.59).',
      oneFatalTrap: 'Must hold for ALL pairs $(x,y)$, and requires $p > 1$ strictly ($p=1$ allows $f(x)=Kx$).',
    },
    {
      id: 'ac-4-4',
      badge: 'Oscillating x^p sin(1/x) Rule at 0',
      whenYouSpot: '$f(x) = x^p \\sin(1/x)$ for $x \\neq 0$, $f(0) = 0$ at $x = 0$',
      directWeaponLatex: 'p > 0 \\iff \\text{Continuous at } 0; \\qquad p > 1 \\iff \\text{Differentiable at } 0 \\;(f\'(0)=0)',
      instantRule: 'Differentiability costs 1 extra power of $x$ because $\\frac{f(h)-0}{h} = h^{p-1}\\sin(1/h)$ needs $p - 1 > 0$!',
      tenSecondExample: '$x^2 \\sin(1/x)$ IS differentiable at $0$ ($f\'(0)=0$), even though $f\'(x) = 2x\\sin(1/x) - \\cos(1/x)$ is discontinuous at $0$!',
      oneFatalTrap: 'Assuming $f\'(x)$ must be continuous if $f$ is differentiable — $x^2\\sin(1/x)$ is the famous counterexample!',
    },
    {
      id: 'ac-4-5',
      badge: 'Piecewise C^1 Gluing Order',
      whenYouSpot: 'Find parameters $(a, b, c)$ so piecewise $f(x)$ is continuous & differentiable at $x_0$',
      directWeaponLatex: '\\text{1) } f\'_-(x_0) = f\'_+(x_0) \\quad \\longrightarrow \\quad \\text{2) } f_-(x_0) = f_+(x_0)',
      instantRule: 'Match slopes first (eliminates constants), then match heights!',
      tenSecondExample: 'GATE 2024 Q.37: $b=0$ by symmetry, $4a=1 \\implies a=1/4$, $1+c=2 \\implies c=1$.',
      oneFatalTrap: 'Never stop after matching derivatives — always verify height continuity too!',
    },
    {
      id: 'ac-4-6',
      badge: 'Dead-ReLU Backprop Eraser',
      whenYouSpot: 'Gradient $\\frac{\\partial L}{\\partial w}$ in a ReLU MLP at a given input $x$',
      directWeaponLatex: 'z_j = w_j^T h + b_j < 0 \\implies \\text{ReLU}(z_j) = 0 \\;\\wedge\\; \\frac{\\partial L}{\\partial z_j} = 0',
      instantRule: 'Run forward pass numbers first; erase every node with $z_j < 0$; multiply weights along surviving $z_j > 0$ paths!',
      tenSecondExample: 'GATE 2025 Q.42: inactive hidden ReLU immediately forces $\\partial y / \\partial f = 0$.',
      oneFatalTrap: 'At exact $z_j = 0$, the subgradient is undefined in pure calculus (GATE always designs inputs so $z_j \\neq 0$!).',
    },
  ],
  questions: [
    {
      id: 'q-4-1',
      tier: 'warmup',
      sourceLabel: 'Warmup Drill #1',
      marks: 1,
      type: 'NAT',
      stem: 'Let $g(x) = \\tanh(x) = \\frac{e^x - e^{-x}}{e^x + e^{-x}}$. At a point $x_0$ where $g(x_0) = 0.6$, compute $g\'(x_0)$ (up to 2 decimal places).',
      natAnswer: { min: 0.63, max: 0.65, exactDisplay: '0.64' },
      triggerHint: 'No need to invert $\\tanh(x)$ to find $x_0$! Use the self-derivative identity $g\'(x) = 1 - [g(x)]^2$ and plug $0.6$ right in.',
      intuitiveSolution: [
        '1. Recall $\\frac{d}{dx}\\tanh(x) = \\text{sech}^2(x) = 1 - \\tanh^2(x)$.',
        '2. Plug $g(x_0) = 0.6$: $g\'(x_0) = 1 - (0.6)^2 = 1 - 0.36 = 0.64$.',
      ],
      directShortcutUsed: '$\\tanh\'(x) = 1 - \\tanh^2(x) = 1 - 0.36 = 0.64$.',
    },
    {
      id: 'q-4-2',
      tier: 'warmup',
      sourceLabel: 'Warmup Drill #2',
      marks: 1,
      type: 'NAT',
      stem: 'Suppose $f(x) = \\begin{cases} 3x^2 + ax + 1, & x \\le 1 \\\\ 7x + b, & x > 1 \\end{cases}$ is differentiable at $x = 1$. Find $a - b$.',
      natAnswer: { min: 2.99, max: 3.01, exactDisplay: '3' },
      triggerHint: 'Follow our slope-first habit: match the derivatives at $x = 1$ first so $b$ disappears and you find $a$, then match the heights at $x = 1$ to lock in $b$!',
      intuitiveSolution: [
        '1. Derivative match at $x = 1$: $6(1) + a = 7 \\implies a = 1$.',
        '2. Value match at $x = 1$: $3(1)^2 + 1(1) + 1 = 7(1) + b \\implies 5 = 7 + b \\implies b = -2$.',
        '3. Therefore $a - b = 1 - (-2) = 3$.',
      ],
      directShortcutUsed: 'Slope-first $C^1$ matching.',
    },
    {
      id: 'q-4-3',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2024 · Q.33',
      year: 2024,
      marks: 1,
      type: 'NAT',
      stem: 'Consider the function $f(x) = \\frac{1}{1 + e^{-x}}$, where $x \\in \\mathbb{R}$. What is the value of $f\'(x)$ at the point where $f(x) = 0.4$? (Round off to two decimal places.)',
      natAnswer: { min: 0.235, max: 0.245, exactDisplay: '0.24' },
      triggerHint: 'Skip solving for $x$! Remember Sigmoid’s self-derivative rule $f\'(x) = f(x)(1 - f(x))$ and plug $f(x) = 0.4$ straight in.',
      intuitiveSolution: [
        '1. **Differentiate $f(x)$ From First Principles (Chain Rule):** Rewrite $f(x) = (1 + e^{-x})^{-1}$ and apply the power rule together with the Chain Rule: $$f\'(x) = -(1 + e^{-x})^{-2} \\cdot \\frac{d}{dx}(1 + e^{-x}) = -(1 + e^{-x})^{-2} \\cdot (-e^{-x}) = \\frac{e^{-x}}{(1 + e^{-x})^2} \\quad \\text{(Eq. 1)}$$',
        '2. **Rewrite $f\'(x)$ Purely in Terms of $f(x)$:** Compute $1 - f(x)$ explicitly: $$1 - f(x) = 1 - \\frac{1}{1 + e^{-x}} = \\frac{(1 + e^{-x}) - 1}{1 + e^{-x}} = \\frac{e^{-x}}{1 + e^{-x}}$$ Factoring the fraction in (Eq. 1) into two parts gives Sigmoid’s self-derivative identity: $$f\'(x) = \\frac{1}{1 + e^{-x}} \\cdot \\frac{e^{-x}}{1 + e^{-x}} = f(x)\\big(1 - f(x)\\big) \\quad \\text{(Eq. 2)}$$',
        '3. **Substitute $f(x) = 0.4$ & Cross-Check Explicitly:** Plugging $f(x) = 0.4$ into (Eq. 2): $$f\'(x) = 0.4 \\times (1 - 0.4) = 0.4 \\times 0.6 = 0.24$$ *(Direct verification from (Eq. 1): $f(x) = 0.4 \\implies 1 + e^{-x} = \\frac{1}{0.4} = 2.5 \\implies e^{-x} = 1.5$, giving $\\frac{1.5}{(2.5)^2} = \\frac{1.5}{6.25} = 0.24$ — exact match!)*',
      ],
      howToThink: [
        '**Visualize the S-Curve Slope:** Sigmoid rises smoothly from $0$ to $1$ with its steepest slope at the midpoint $f(0) = 0.5$ ($f\'(0) = 0.25$), flattening out toward $0$ at both extremes.',
        '**Spot the Output-Given Structural Hook:** Whenever a question hands you the output $f(x_0)$ instead of the input $x_0$ (for Sigmoid, $\\tanh$, or $e^{kx}$), look for a self-derivative relation expressing $f\'$ directly in terms of $f$.',
        '**Sanity-Check Bounds:** For every $x \\in \\mathbb{R}$, $0 < f\'(x) \\le 0.25$; since $0.4$ is just slightly off the midpoint $0.5$, $f\'(x)$ must land just slightly below $0.25$ ($0.24$ checks out!).',
        '**Timed-Exam Shortcut:** Memorize $\\sigma\'(x) = \\sigma(x)(1 - \\sigma(x))$ so you compute $0.4 \\times 0.6 = 0.24$ in 3 seconds without ever solving for $x$.',
      ],
      directShortcutUsed: '$\\sigma\' = \\sigma(1 - \\sigma) = 0.4 \\times 0.6 = 0.24$.',
    },
    {
      id: 'q-4-4',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2024 · Q.37',
      year: 2024,
      marks: 2,
      type: 'MCQ',
      stem: 'Let $f: \\mathbb{R} \\to \\mathbb{R}$ be defined as $$f(x) = \\begin{cases} -x, & x < -2 \\\\ ax^2 + bx + c, & x \\in [-2, 2] \\\\ x, & x > 2 \\end{cases}$$ Which values of $(a, b, c)$ make $f(x)$ continuous and differentiable everywhere on $\\mathbb{R}$?',
      options: [
        { id: 'A', text: '$a = \\frac{1}{4},\\; b = 0,\\; c = 1$', whyTrueOrFalse: 'At $x=\\pm 2$: values $4(1/4) + 1 = 2$ match $|-2|=|2|=2$, and slopes $2(1/4)(\\pm 2) = \\pm 1$ match $-1$ and $+1$!' },
        { id: 'B', text: '$a = \\frac{1}{2},\\; b = 0,\\; c = 0$', whyTrueOrFalse: 'Values match ($2 = 2$), NOT slopes ($2(1/2)(2) = 2 \\neq 1$ — kink at $\\pm 2$!).' },
        { id: 'C', text: '$a = 0,\\; b = 0,\\; c = 2$', whyTrueOrFalse: 'Flat horizontal segment $y = 2$ matches values at $\\pm 2$, NOT slopes ($0 \\neq \\pm 1$).' },
        { id: 'D', text: '$a = \\frac{1}{4},\\; b = 1,\\; c = 0$', whyTrueOrFalse: 'Breaks symmetry at $x = -2$: $1 - 2 + 0 = -1 \\neq 2$.' },
      ],
      correctOptions: ['A'],
      triggerHint: 'Use our 3-step shortcut: notice the outer ramps are even (killing $b = 0$), match the slope $2ax = 1$ at $x = 2$ to get $a = 1/4$, and then match the height to find $c = 1$!',
      intuitiveSolution: [
        '1. **Enforce Continuity (Match the $y$-Values at Both Boundaries):** Each piece ($-x$, $ax^2 + bx + c$, and $x$) is a polynomial, so $f(x)$ is already continuous and differentiable inside each open interval $(-\\infty, -2)$, $(-2, 2)$, and $(2, \\infty)$. We ONLY need to check the two boundary points $x = -2$ and $x = 2$.\n• **At $x = -2$:** Match $\\lim_{x \\to -2^-} f(x) = f(-2)$: $$\\lim_{x \\to -2^-} (-x) = -(-2) = 2, \\qquad f(-2) = a(-2)^2 + b(-2) + c = 4a - 2b + c$$ $$4a - 2b + c = 2 \\quad \\text{(Eq. 1)}$$\n• **At $x = 2$:** Match $f(2) = \\lim_{x \\to 2^+} f(x)$: $$f(2) = a(2)^2 + b(2) + c = 4a + 2b + c, \\qquad \\lim_{x \\to 2^+} (x) = 2$$ $$4a + 2b + c = 2 \\quad \\text{(Eq. 2)}$$',
        '2. **Enforce Differentiability (Match the Slopes at Both Boundaries):** Differentiate each polynomial piece on its open interval: $$f\'(x) = \\begin{cases} -1, & x < -2 \\\\ 2ax + b, & x \\in (-2, 2) \\\\ 1, & x > 2 \\end{cases}$$\n• **At $x = -2$:** Match Left-Hand Derivative ($\\text{LHD}$) and Right-Hand Derivative ($\\text{RHD}$): $$f\'_-(-2) = -1, \\qquad f\'_+(-2) = 2a(-2) + b = -4a + b$$ $$-4a + b = -1 \\quad \\text{(Eq. 3)}$$\n• **At $x = 2$:** Match $\\text{LHD}$ and $\\text{RHD}$: $$f\'_-(2) = 2a(2) + b = 4a + b, \\qquad f\'_+(2) = 1$$ $$4a + b = 1 \\quad \\text{(Eq. 4)}$$',
        '3. **Solve the Linear System Step-by-Step:**\n• **Eliminate $a$ by adding (Eq. 3) + (Eq. 4):** $$(-4a + b) + (4a + b) = -1 + 1 \\implies 2b = 0 \\implies b = 0$$\n• **Plug $b = 0$ into (Eq. 4) to find $a$:** $$4a + 0 = 1 \\implies a = \\frac{1}{4}$$\n• **Plug $a = \\frac{1}{4}$ and $b = 0$ into (Eq. 2) to find $c$:** $$4\\!\\left(\\frac{1}{4}\\right) + 2(0) + c = 2 \\implies 1 + 0 + c = 2 \\implies c = 1$$\n• **Verify (Eq. 1) holds (Consistency Check):** $$4\\!\\left(\\frac{1}{4}\\right) - 2(0) + 1 = 1 - 0 + 1 = 2 \\;\\checkmark$$ All 4 boundary conditions are satisfied simultaneously, giving $(a, b, c) = \\left(\\frac{1}{4},\\; 0,\\; 1\\right)$ (**Option A**).',
      ],
      howToThink: [
        '**Visualize the Geometry First:** Picture the outer rays $y = -x$ ($x < -2$) and $y = x$ ($x > 2$) as the two arms of $|x|$ — the parabola $ax^2 + bx + c$ smoothly cradles the gap across $[-2, 2]$ so it touches both rays tangentially without a corner.',
        '**Isolate the Danger Points:** Elementary pieces (polynomials, $e^x$, trig) are automatically smooth inside open intervals, so every continuity and differentiability condition lives strictly at the switching seams $x = -2$ and $x = 2$.',
        '**Count Unknowns vs. Equations & Cross-Check:** Two seams $\\times$ (height $+$ slope) produce $4$ equations for $3$ unknowns $(a, b, c)$; always solve $3$ equations first and plug your values into the 4th equation to confirm consistency.',
        '**Timed-Exam Shortcut:** Notice the outer function equals $|x|$, which is **even** ($f(-x) = f(x)$), so the connecting parabola must also be even $\\implies b = 0$ instantly! Then matching slope at $x = 2$ gives $4a = 1 \\implies a = 1/4$, and height gives $1 + c = 2 \\implies c = 1$ in half the algebra!',
      ],
      directShortcutUsed: 'Even symmetry ($b=0$) + slope-first $C^1$ match.',
    },
    {
      id: 'q-4-5',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2025 · Q.24',
      year: 2025,
      marks: 1,
      type: 'MSQ',
      stem: 'Let $f: \\mathbb{R} \\to \\mathbb{R}$ and $g: \\mathbb{R} \\to (1, \\infty)$ be two functions that are both differentiable at a point $c \\in \\mathbb{R}$. Which of the following functions is/are ALWAYS differentiable at $c$?',
      options: [
        { id: 'A', text: '$f(x) + g(x)$', whyTrueOrFalse: 'Sum of two functions differentiable at $c$ is always differentiable at $c$. True!' },
        { id: 'B', text: '$f(x) \\cdot g(x)$', whyTrueOrFalse: 'Product rule holds whenever $f\'(c)$ and $g\'(c)$ exist. True!' },
        { id: 'C', text: '$\\frac{f(x)}{g(x)}$', whyTrueOrFalse: 'Look at $g$’s codomain $(1, \\infty)$! Since $g(c) > 1 \\implies g(c) \\neq 0$, the quotient rule is guaranteed valid at $c$! True!' },
        { id: 'D', text: '$f(g(x))$', whyTrueOrFalse: 'SUBTLE TRAP! Chain rule for $f(g(x))$ at $x = c$ requires $f$ to be differentiable at **$g(c)$** — NOT at $c$! We were only told $f$ is differentiable at $c$, and $g(c)$ need not equal $c$!' },
      ],
      correctOptions: ['A', 'B', 'C'],
      triggerHint: 'Pause and appreciate two careful clues in the stem: $g$ maps into $(1, \\infty)$ (guaranteeing $g(c) \\neq 0$!), AND differentiability is only promised **at the single point $c$** — check which point $f$ gets evaluated at inside $f(g(x))$!',
      intuitiveSolution: [
        '1. **Check Pointwise Closure for Sum, Product & Quotient (Options A, B, C):** We are given that both derivatives $f\'(c)$ and $g\'(c)$ exist as finite real numbers at the point $c$. By the standard pointwise rules of differentiation: $$\\begin{aligned} (f + g)\'(c) &= f\'(c) + g\'(c) && \\text{(Option A: always exists)} \\\\ (f \\cdot g)\'(c) &= f\'(c)g(c) + f(c)g\'(c) && \\text{(Option B: always exists)} \\\\ \\left(\\frac{f}{g}\\right)\'(c) &= \\frac{f\'(c)g(c) - f(c)g\'(c)}{[g(c)]^2} && \\text{(Option C: requires } g(c) \\neq 0\\text{)} \\end{aligned}$$ Check the codomain of $g$: because $g: \\mathbb{R} \\to (1, \\infty)$, we are guaranteed $g(c) > 1 > 0$, so $[g(c)]^2 > 1 \\neq 0$ never vanishes! Hence **Options A, B, and C** are ALWAYS differentiable at $c$.',
        '2. **Inspect the Evaluation Point of the Chain Rule (Option D):** Differentiating $h(x) = f(g(x))$ at $x = c$ gives: $$(f \\circ g)\'(c) = f\'\\!\\big(g(c)\\big) \\cdot g\'(c) \\quad \\text{(Eq. 1)}$$ Notice the critical mismatch in (Eq. 1): the problem ONLY guarantees that $f$ is differentiable at **$c$**, NOT at **$g(c)$**! Whenever $g(c) \\neq c$, $f$ is completely allowed to have a corner or jump at the point $y = g(c)$.',
        '3. **Verify Failure of Option D With an Explicit Counterexample:** Pick $c = 0$, $g(x) = e^x + 1$ (smooth everywhere on $\\mathbb{R}$ with range $(1, \\infty)$, $g(0) = 2$, $g\'(0) = 1$), and $f(y) = |y - 2|$ (smooth everywhere except at $y = 2$, so at $c = 0$ we have $f\'(0) = -1$ cleanly!). Now form the composition: $$f(g(x)) = |(e^x + 1) - 2| = |e^x - 1|$$ Compute left and right derivatives at $x = 0$: for $x > 0$, $e^x - 1 > 0 \\implies \\text{RHD} = +1$; for $x < 0$, $e^x - 1 < 0 \\implies \\text{LHD} = -1$. Since $-1 \\neq +1$, $f(g(x))$ is NOT differentiable at $c = 0$, proving **Option D is FALSE**.',
      ],
      howToThink: [
        '**Read Every Codomain Clue Like a Detective:** Ask yourself why the question specified $g: \\mathbb{R} \\to (1, \\infty)$ instead of $\\mathbb{R} \\to \\mathbb{R}$ — specifically to guarantee $g(c) > 1 \\neq 0$ so the quotient $f/g$ never divides by zero!',
        '**Track Where Each Function Gets Evaluated:** Sum, product, and quotient all evaluate $f$ and $g$ right at $c$, whereas composition $f(g(x))$ shifts the input of $f$ to $g(c)$ — a completely different point unless $g(c) = c$.',
        '**Stress-Test "ALWAYS" Claims With a Corner Counterexample:** To break $f(g(x))$ at $c$, pick a smooth $g$ with $g(c) = k \\neq c$ and plant a sharp V-corner $f(y) = |y - k|$ right at $k$ (smooth at $c$, kinked at $g(c)$!).',
        '**Timed-Exam Shortcut:** Differentiability at a single point $c$ ALWAYS closes under $+, -, \\times$, and $\\div$ (if $g(c) \\neq 0$), NEVER under $f(g(x))$ unless $f$ is differentiable at $g(c)$!',
      ],
      directShortcutUsed: 'Pointwise chain-rule evaluation check ($f\'$ needed at $g(c)$, not $c$!) + $|e^x - 1|$ counterexample.',
    },
    {
      id: 'q-4-6',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2025 · Q.48',
      year: 2025,
      marks: 2,
      type: 'MSQ',
      stem: 'Consider the Rectified Linear Unit function $\\text{ReLU}(x) = \\max(x, 0)$ for $x \\in \\mathbb{R}$. Which of the following statements is/are TRUE?',
      options: [
        { id: 'A', text: '$\\text{ReLU}(x)$ is continuous everywhere on $\\mathbb{R}$.', whyTrueOrFalse: 'At $x = 0$, $\\lim_{x\\to 0^-} 0 = \\lim_{x\\to 0^+} x = \\text{ReLU}(0) = 0$, and linear away from $0$. True!' },
        { id: 'B', text: '$\\text{ReLU}(x)$ is differentiable everywhere on $\\mathbb{R}$.', whyTrueOrFalse: 'False — sharp corner at $x = 0$ where LHD $= 0 \\neq$ RHD $= 1$.' },
        { id: 'C', text: '$\\text{ReLU}(x)$ is NOT differentiable at $x = 0$.', whyTrueOrFalse: 'LHD at $0$ is $0$, while RHD at $0$ is $1$. Since $0 \\neq 1$, derivative fails at $x = 0$. True!' },
        { id: 'D', text: '$\\text{ReLU}(x)$ is discontinuous at $x = 0$.', whyTrueOrFalse: 'False — there is no jump at $x = 0$, only a slope change.' },
      ],
      correctOptions: ['A', 'C'],
      triggerHint: 'Look right at $x = 0$: do the heights meet from left and right ($0 = 0 \\implies$ continuous), and do the slopes match ($0$ vs $1 \\implies$ non-differentiable)?',
      intuitiveSolution: [
        '1. **Write the Piecewise Definition & Isolate the Only Danger Point:** Expanding $\\max(x, 0)$ explicitly gives: $$\\text{ReLU}(x) = \\begin{cases} 0, & x < 0 \\\\ 0, & x = 0 \\\\ x, & x > 0 \\end{cases}$$ On $(-\\infty, 0)$ and $(0, \\infty)$, $\\text{ReLU}(x)$ is a polynomial ($0$ and $x$), so it is automatically continuous and differentiable everywhere except possibly at the seam $x = 0$.',
        '2. **Check Continuity at $x = 0$ (3-Way Handshake):** Evaluate left limit, right limit, and point value explicitly: $$\\begin{aligned} \\text{LHL} &= \\lim_{x \\to 0^-} \\text{ReLU}(x) = \\lim_{x \\to 0^-} 0 = 0 \\\\ \\text{RHL} &= \\lim_{x \\to 0^+} \\text{ReLU}(x) = \\lim_{x \\to 0^+} x = 0 \\\\ \\text{ReLU}(0) &= \\max(0, 0) = 0 \\end{aligned}$$ Since $\\text{LHL} = \\text{RHL} = \\text{ReLU}(0) = 0$, $\\text{ReLU}(x)$ is continuous at $0$ and therefore **continuous everywhere on $\\mathbb{R}$** (**Option A is TRUE**, **Option D is FALSE**).',
        '3. **Check Differentiability at $x = 0$ via First-Principles Difference Quotients:** Compute LHD ($h \\to 0^-$) and RHD ($h \\to 0^+$): $$\\text{LHD} = \\lim_{h \\to 0^-} \\frac{\\text{ReLU}(0 + h) - \\text{ReLU}(0)}{h} = \\lim_{h \\to 0^-} \\frac{0 - 0}{h} = 0 \\quad \\text{(Eq. 1)}$$ $$\\text{RHD} = \\lim_{h \\to 0^+} \\frac{\\text{ReLU}(0 + h) - \\text{ReLU}(0)}{h} = \\lim_{h \\to 0^+} \\frac{h - 0}{h} = \\lim_{h \\to 0^+} 1 = 1 \\quad \\text{(Eq. 2)}$$ Because $\\text{LHD } (0) \\neq \\text{RHD } (1)$, the two-sided derivative does NOT exist at $x = 0$ (**Option C is TRUE**, **Option B is FALSE**).',
      ],
      howToThink: [
        '**Visualize the Hockey-Stick Graph:** ReLU stays flat at $0$ on the negative axis and climbs at slope $1$ on the positive axis — clearly unbroken (no jump!) yet visibly bent at a $45^\\circ$ corner at $(0, 0)$.',
        '**Run Continuity First, Differentiability Second:** Checking heights ($0 = 0$) separates continuity from smoothness; checking slopes ($0 \\neq 1$) catches the corner immediately.',
        '**Guard Against the Converse Trap:** Differentiable $\\implies$ Continuous is ALWAYS true, while Continuous $\\implies$ Differentiable is FALSE — ReLU and $|x|$ are the two canonical counterexamples!',
        '**Timed-Exam Shortcut:** Rewrite $\\text{ReLU}(x) = \\frac{x + |x|}{2}$ to see instantly that it shares $|x|$’s exact profile: continuous on all of $\\mathbb{R}$, non-differentiable ONLY at $x = 0$.',
      ],
      directShortcutUsed: 'Corner check: continuous everywhere, LHD $(0) \\neq$ RHD $(1)$ at $0$.',
    },
    {
      id: 'q-4-7',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2025 · Q.59',
      year: 2025,
      marks: 2,
      type: 'NAT',
      stem: 'Suppose $f: \\mathbb{R} \\to \\mathbb{R}$ satisfies $$|f(x) - f(y)| \\le (x - y)^2$$ for all $x, y \\in \\mathbb{R}$. Find the value of $f(1) - f(0)$.',
      natAnswer: { min: -0.001, max: 0.001, exactDisplay: '0' },
      triggerHint: 'Notice the exponent $p = 2 > 1$ holds for ALL pairs $x, y$: divide both sides by $|x - y|$ and let $x \\to y$ to see what happens to $f\'(y)$!',
      intuitiveSolution: [
        '1. **Avoid the Direct Plug-In Trap & Form the Difference Quotient:** Plugging $x = 1, y = 0$ straight into $|f(x) - f(y)| \\le (x - y)^2$ only gives $|f(1) - f(0)| \\le 1$, which does not fix a unique value. Instead, fix any arbitrary $y \\in \\mathbb{R}$ and take any $x \\neq y$. Because $|x - y| > 0$, divide both sides by $|x - y|$: $$0 \\le \\left|\\frac{f(x) - f(y)}{x - y}\\right| \\le \\frac{(x - y)^2}{|x - y|} = |x - y| \\quad \\text{(Eq. 1)}$$',
        '2. **Apply the Squeeze Theorem as $x \\to y$:** As $x \\to y$, the lower fence stays at $0$ and the upper fence $|x - y| \\to 0$. By the Squeeze Theorem applied to (Eq. 1): $$\\lim_{x \\to y} \\left|\\frac{f(x) - f(y)}{x - y}\\right| = 0 \\implies f\'(y) = \\lim_{x \\to y} \\frac{f(x) - f(y)}{x - y} = 0 \\quad \\text{(Eq. 2)}$$ Since $y \\in \\mathbb{R}$ was arbitrary, $f$ is differentiable everywhere on $\\mathbb{R}$ with $f\'(y) = 0$ for **all** $y \\in \\mathbb{R}$.',
        '3. **Apply the Mean Value Theorem (MVT) on $[0, 1]$:** Since $f$ is differentiable (hence continuous) on $[0, 1]$, MVT guarantees some $c \\in (0, 1)$ such that: $$f(1) - f(0) = f\'(c) \\cdot (1 - 0) = 0 \\cdot 1 = 0$$ *(Direct derivative-free verification: partition $[0, 1]$ into $N$ equal hops of width $1/N$; by the triangle inequality, $|f(1) - f(0)| \\le \\sum_{k=1}^N |f(k/N) - f((k-1)/N)| \\le N \\cdot (1/N)^2 = \\frac{1}{N} \\xrightarrow{N\\to\\infty} 0$!)*',
      ],
      howToThink: [
        '**Visualize the Motion Intuition:** Picture a car whose distance moved over any tiny time gap $h$ is at most $h^2$ — its average speed over $h$ is at most $|h| \\to 0$, so its speedometer reads $0$ at every instant and it can never leave its starting spot!',
        '**Spot the Structural Hook:** Whenever you see $|f(x) - f(y)| \\le K|x - y|^p$, divide by $|x - y|$ to turn the distance bound into a slope bound $K|x - y|^{p-1}$.',
        '**Check Both Gatekeepers ($p > 1$ AND "for all $x, y$"):** If $p = 1$ (Lipschitz), $|x - y|^{0} = 1$ only caps slope at $K$ ($f(x) = x$ works); if $y$ is frozen at $0$, only $f\'(0) = 0$ follows ($f(x) = x^2$ works). You need BOTH $p > 1$ and arbitrary $(x, y)$!',
        '**Timed-Exam Shortcut:** Any global Hölder bound $|f(x) - f(y)| \\le K|x - y|^p$ with $p > 1$ forces $f$ to be identically constant, so $f(b) - f(a) = 0$ immediately.',
      ],
      directShortcutUsed: 'Hölder $p > 1$ Constant Theorem $\\implies f(1) - f(0) = 0$.',
    },
    {
      id: 'q-4-8',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2025 · Q.42 (ML Backprop Bridge)',
      year: 2025,
      marks: 2,
      type: 'MCQ',
      stem: 'Consider a neural network computation with inputs $u = 2, v = 3$: hidden units $h_1 = \\text{ReLU}(a u + b v)$, $h_2 = \\text{ReLU}(e u + f v)$ where $a=1, b=1, e=-1, f=-1$, and output $y = \\text{ReLU}(c h_1 + d h_2)$ with $c = 4, d = 5$. What are $\\left(\\frac{\\partial y}{\\partial a},\\; \\frac{\\partial y}{\\partial f}\\right)$ at $(u, v) = (2, 3)$?',
      options: [
        { id: 'A', text: '$\\frac{\\partial y}{\\partial a} = 8,\\quad \\frac{\\partial y}{\\partial f} = 0$', whyTrueOrFalse: '$z_2 = -2 - 3 = -5 < 0$ (dead $\\implies \\partial y/\\partial f = 0$!); $z_1 = 2 + 3 = 5 > 0$ and output pre-activation $= 4(5) = 20 > 0$, so $y = 4(au + bv) \\implies \\partial y/\\partial a = 4u = 8$!' },
        { id: 'B', text: '$\\frac{\\partial y}{\\partial a} = 8,\\quad \\frac{\\partial y}{\\partial f} = 15$', whyTrueOrFalse: 'Forgets that $z_2 = -5 < 0$ kills the $\\text{ReLU}$ derivative to $0$!' },
        { id: 'C', text: '$\\frac{\\partial y}{\\partial a} = 4,\\quad \\frac{\\partial y}{\\partial f} = 0$', whyTrueOrFalse: 'Forgets the chain-rule input factor $\\partial z_1 / \\partial a = u = 2$.' },
        { id: 'D', text: '$\\frac{\\partial y}{\\partial a} = 0,\\quad \\frac{\\partial y}{\\partial f} = 0$', whyTrueOrFalse: 'Unit $h_1$ and output $y$ are both strictly positive ($5 > 0, 20 > 0$), so path 1 is active!' },
      ],
      correctOptions: ['A'],
      triggerHint: 'Always compute the forward-pass numbers first! Check the signs of $au + bv$ and $eu + fv$ at $u = 2, v = 3$ to see which ReLU is alive and which one is dead.',
      intuitiveSolution: [
        '1. **Execute the Numerical Forward Pass First:** Never differentiate ReLUs symbolically before knowing which gates are ON ($z > 0$) vs. OFF ($z < 0$)! Plug $u = 2, v = 3$ and weights $a = 1, b = 1, e = -1, f = -1, c = 4, d = 5$ into every pre-activation: $$\\begin{aligned} z_1 &= a u + b v = (1)(2) + (1)(3) = 2 + 3 = +5 > 0 \\implies h_1 = \\text{ReLU}(5) = 5 \\quad (\\text{ACTIVE}) \\\\ z_2 &= e u + f v = (-1)(2) + (-1)(3) = -2 - 3 = -5 < 0 \\implies h_2 = \\text{ReLU}(-5) = 0 \\quad (\\text{DEAD!}) \\\\ z_{\\text{out}} &= c h_1 + d h_2 = (4)(5) + (5)(0) = 20 + 0 = +20 > 0 \\implies y = \\text{ReLU}(20) = 20 \\quad (\\text{ACTIVE}) \\end{aligned}$$',
        '2. **Compute $\\frac{\\partial y}{\\partial f}$ via the Chain Rule (Dead-ReLU Path):** Parameter $f$ influences $y$ solely through the path $f \\to z_2 \\to h_2 \\to z_{\\text{out}} \\to y$: $$\\frac{\\partial y}{\\partial f} = \\frac{\\partial y}{\\partial z_{\\text{out}}} \\cdot \\frac{\\partial z_{\\text{out}}}{\\partial h_2} \\cdot \\frac{\\partial h_2}{\\partial z_2} \\cdot \\frac{\\partial z_2}{\\partial f}$$ Plug in each local slope explicitly: $\\text{ReLU}\'(20) = 1$, $\\frac{\\partial z_{\\text{out}}}{\\partial h_2} = d = 5$, $\\text{ReLU}\'(-5) = 0$, and $\\frac{\\partial z_2}{\\partial f} = v = 3$: $$\\frac{\\partial y}{\\partial f} = 1 \\cdot 5 \\cdot 0 \\cdot 3 = 0 \\quad \\text{(Eq. 1)}$$',
        '3. **Compute $\\frac{\\partial y}{\\partial a}$ via the Chain Rule (Active Path):** Parameter $a$ influences $y$ solely through the path $a \\to z_1 \\to h_1 \\to z_{\\text{out}} \\to y$: $$\\frac{\\partial y}{\\partial a} = \\frac{\\partial y}{\\partial z_{\\text{out}}} \\cdot \\frac{\\partial z_{\\text{out}}}{\\partial h_1} \\cdot \\frac{\\partial h_1}{\\partial z_1} \\cdot \\frac{\\partial z_1}{\\partial a}$$ Plug in each local slope explicitly: $\\text{ReLU}\'(20) = 1$, $\\frac{\\partial z_{\\text{out}}}{\\partial h_1} = c = 4$, $\\text{ReLU}\'(5) = 1$, and $\\frac{\\partial z_1}{\\partial a} = u = 2$: $$\\frac{\\partial y}{\\partial a} = 1 \\cdot 4 \\cdot 1 \\cdot 2 = 8 \\quad \\text{(Eq. 2)}$$ Combining (Eq. 1) and (Eq. 2) gives $\\left(\\frac{\\partial y}{\\partial a},\\; \\frac{\\partial y}{\\partial f}\\right) = (8, 0)$ (**Option A**).',
      ],
      howToThink: [
        '**Visualize ReLU Gates as On/Off Switches:** Every neuron with $z > 0$ behaves locally like a straight wire (slope $1$), while every neuron with $z < 0$ is an open switch (slope $0$) blocking all upstream gradients.',
        '**Always Run the Forward Pass Before Differentiating:** Compute $z_1, z_2, z_{\\text{out}}$ numerically first so you know every ReLU’s exact regime before applying the Chain Rule.',
        '**Guard Against Missing Input Factors & Dead-Gate Slips:** Forgetting $\\text{ReLU}\'(-5) = 0$ yields distractor $5 \\times 3 = 15$ (Option B), and forgetting $\\frac{\\partial z_1}{\\partial a} = u = 2$ yields distractor $4$ (Option C).',
        '**Timed-Exam Shortcut:** Cross out every $z < 0$ neuron ($\\implies \\partial y/\\partial f = 0$ immediately), erase active ReLUs into plain linear algebra $y = 4(au + bv)$, and read off $\\partial y/\\partial a = 4u = 8$ in 10 seconds!',
      ],
      directShortcutUsed: 'Dead-ReLU forward sign check ($z_2 < 0 \\implies 0$) + active linear path product ($c \\cdot u = 4 \\times 2 = 8$).',
    },
    {
      id: 'q-4-9',
      tier: 'tricky',
      sourceLabel: 'IITM-Style Smoothness Hierarchy MSQ',
      marks: 2,
      type: 'MSQ',
      stem: 'Consider the three functions defined on $\\mathbb{R}$ (with $f_3(0) = 0$): $$f_1(x) = x|x|, \\qquad f_2(x) = [\\text{ReLU}(x)]^2, \\qquad f_3(x) = x^2 \\sin(1/x) \\;(x \\neq 0)$$ Which of the following statements is/are TRUE?',
      options: [
        { id: 'A', text: '$f_1(x)$ is differentiable at $x = 0$ with $f_1\'(0) = 0$.', whyTrueOrFalse: '$f_1\'(x) = 2|x|$, which equals $0$ at $x=0$ from both sides. True!' },
        { id: 'B', text: '$f_2(x)$ is twice differentiable at $x = 0$.', whyTrueOrFalse: 'TRAP! $f_2\'(x) = 2\\,\\text{ReLU}(x)$ exists everywhere (so $f_2$ is $C^1$), EXCEPT at $x=0$ its second derivative has LHD $= 0$ and RHD $= 2$! Not twice differentiable at $0$!' },
        { id: 'C', text: '$f_3(x)$ is differentiable at $x = 0$, yet $f_3\'(x)$ is NOT continuous at $x = 0$.', whyTrueOrFalse: '$\\frac{f_3(h)-0}{h} = h\\sin(1/h) \\to 0 \\implies f_3\'(0)=0$. For $x\\neq 0$, $f_3\'(x) = 2x\\sin(1/x) - \\cos(1/x)$, which oscillates as $x\\to 0$! Classic true analysis theorem!' },
        { id: 'D', text: 'All three functions $f_1, f_2, f_3$ are differentiable everywhere on $\\mathbb{R}$.', whyTrueOrFalse: 'Away from $0$ all three are smooth formulas, and at $0$ all three have first derivative $0$. True!' },
      ],
      correctOptions: ['A', 'C', 'D'],
      triggerHint: 'Write down the first derivatives $f_1\'(x) = 2|x|$ and $f_2\'(x) = 2\\,\\text{ReLU}(x)$ — noticing the kinks in those derivatives will immediately tell you about their second derivatives at $0$!',
      intuitiveSolution: [
        '1. $f_1\'(x) = 2|x|$ and $f_2\'(x) = 2\\,\\text{ReLU}(x)$: both exist everywhere (confirming **A** and **D**), while both have a corner at $x=0$ so neither $f_1\'\'(0)$ nor $f_2\'\'(0)$ exists (**B** is False!).',
        '2. $f_3\'(0) = \\lim_{h\\to 0} h\\sin(1/h) = 0$, whereas for $x \\neq 0$, $f_3\'(x) = 2x\\sin(1/x) - \\cos(1/x)$ has no limit as $x \\to 0$ (**C** is True!).',
      ],
      directShortcutUsed: '$|x|^p$ smoothness count ($p=2$ gives $C^1$ NOT $C^2$) + $x^2\\sin(1/x)$ non-$C^1$ differentiable classic.',
    },
  ],
}
