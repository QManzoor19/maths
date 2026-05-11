// Shared lesson data. Each lesson has sections (with KaTeX in $...$ and $$...$$) and problems.
// Problems have an `answer` (or array of acceptable answers) and optional `steps`.

window.LEVELS = {
  foundation:     { name: 'Foundation',          short: 'L1', color: '#22d3ee', desc: 'Numbers and basic operations — start here.', order: 1 },
  intermediate:   { name: 'Intermediate',        short: 'L2', color: '#a3e635', desc: 'Algebra, geometry, basic stats.',           order: 2 },
  alevel_pure:    { name: 'A-Level Pure 1',      short: 'L3', color: '#60a5fa', desc: 'Functions, calculus, trig, vectors.',       order: 3 },
  alevel_further: { name: 'A-Level Pure 2/3',    short: 'L4', color: '#a78bfa', desc: 'Further calculus, complex, ODEs.',          order: 4 },
  university:     { name: 'University+',         short: 'L5', color: '#f472b6', desc: 'Multivariable, linear algebra, analysis.',  order: 5 }
};

window.LESSONS = [
  // ==================== ARITHMETIC ====================
  {
    id: 'fractions',
    topic: 'arithmetic',
    level: 'foundation',
    title: 'Fractions',
    summary: 'Parts of a whole — adding, subtracting, multiplying, dividing.',
    visual: 'fractionPie',
    visualCaption: 'Move the sliders. The numerator fills slices; the denominator sets how many slices total.',
    sections: [
      {
        heading: 'What is a fraction?',
        body: 'A fraction $\\frac{a}{b}$ means "$a$ parts out of $b$ equal parts." The top number is the **numerator**, the bottom is the **denominator**. For example, $\\frac{3}{4}$ means 3 out of 4 equal parts.'
      },
      {
        heading: 'Adding and subtracting',
        body: 'You can only add fractions with the **same denominator**. If denominators differ, find a common denominator first.\n\nExample: $\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.'
      },
      {
        heading: 'Multiplying and dividing',
        body: 'Multiply: $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}$. Straight across.\n\nDivide: flip the second fraction and multiply. $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} = \\frac{ad}{bc}$.'
      },
      {
        heading: 'Simplifying',
        body: 'Divide top and bottom by the same number. $\\frac{6}{8} = \\frac{3}{4}$ (divided both by 2).'
      }
    ],
    problems: [
      { q: 'Compute $\\frac{1}{2} + \\frac{1}{4}$', answer: ['3/4', '0.75'], steps: ['Common denominator is 4.', '$\\frac{1}{2} = \\frac{2}{4}$', '$\\frac{2}{4} + \\frac{1}{4} = \\frac{3}{4}$'] },
      { q: 'Compute $\\frac{2}{3} \\times \\frac{3}{4}$', answer: ['1/2', '0.5', '6/12', '2/4'], steps: ['Multiply numerators: $2 \\times 3 = 6$', 'Multiply denominators: $3 \\times 4 = 12$', 'Simplify $\\frac{6}{12} = \\frac{1}{2}$'] },
      { q: 'Compute $\\frac{5}{6} - \\frac{1}{3}$', answer: ['1/2', '0.5', '3/6'], steps: ['Common denominator is 6.', '$\\frac{1}{3} = \\frac{2}{6}$', '$\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$'] },
      { q: 'Simplify $\\frac{9}{12}$', answer: ['3/4', '0.75'], steps: ['GCD of 9 and 12 is 3.', 'Divide both by 3: $\\frac{3}{4}$'] },
      { q: 'Compute $\\frac{3}{4} \\div \\frac{1}{2}$', answer: ['3/2', '1.5', '6/4'], steps: ['Flip the second fraction: $\\frac{1}{2} \\to \\frac{2}{1}$', '$\\frac{3}{4} \\times \\frac{2}{1} = \\frac{6}{4} = \\frac{3}{2}$'] }
    ]
  },
  {
    id: 'decimals-percent',
    topic: 'arithmetic',
    level: 'foundation',
    title: 'Decimals & Percentages',
    summary: 'Converting between forms and doing quick percent calculations.',
    visual: 'percentBar',
    visualCaption: 'A percent is a fraction of a whole. Change either the percent or the number to see the result update.',
    sections: [
      {
        heading: 'Fraction ↔ Decimal',
        body: 'A decimal is just another way to write a fraction with a denominator of 10, 100, 1000, etc. $0.5 = \\frac{5}{10} = \\frac{1}{2}$. To convert a fraction to a decimal, divide the numerator by the denominator.'
      },
      {
        heading: 'What is a percentage?',
        body: 'A **percent** means "out of 100." $25\\% = \\frac{25}{100} = 0.25$. To convert a decimal to a percent, multiply by 100 and add "%". To go the other way, divide by 100.'
      },
      {
        heading: 'Finding X% of Y',
        body: 'Convert the percent to a decimal, then multiply.\n\nExample: 20% of 80 = $0.20 \\times 80 = 16$.'
      },
      {
        heading: 'Percent change',
        body: 'Percent change = $\\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\%$. Positive = increase, negative = decrease.'
      }
    ],
    problems: [
      { q: 'Convert $\\frac{3}{5}$ to a decimal', answer: ['0.6', '.6'], steps: ['$3 \\div 5 = 0.6$'] },
      { q: 'What is 15% of 200?', answer: ['30'], steps: ['$15\\% = 0.15$', '$0.15 \\times 200 = 30$'] },
      { q: 'Convert 0.75 to a percent (just the number, no % sign)', answer: ['75'], steps: ['$0.75 \\times 100 = 75\\%$'] },
      { q: 'A price went from $40 to $50. What is the percent increase?', answer: ['25'], steps: ['Change = $50 - 40 = 10$', '$\\frac{10}{40} = 0.25$', '$0.25 \\times 100 = 25\\%$'] },
      { q: 'What is 120% of 50?', answer: ['60'], steps: ['$120\\% = 1.20$', '$1.20 \\times 50 = 60$'] }
    ]
  },
  {
    id: 'order-of-ops',
    topic: 'arithmetic',
    level: 'foundation',
    title: 'Order of Operations',
    summary: 'PEMDAS — the rules for which operation comes first.',
    sections: [
      {
        heading: 'PEMDAS',
        body: 'When an expression has multiple operations, evaluate in this order:\n\n1. **P**arentheses\n2. **E**xponents (powers, roots)\n3. **M**ultiplication and **D**ivision (left to right)\n4. **A**ddition and **S**ubtraction (left to right)\n\nMultiplication and division are tied — do them left-to-right as they appear. Same for addition and subtraction.'
      },
      {
        heading: 'Why it matters',
        body: 'Without the rules, $2 + 3 \\times 4$ could be $20$ or $14$. PEMDAS says multiply first: $3 \\times 4 = 12$, then $2 + 12 = 14$.'
      },
      {
        heading: 'Parentheses override',
        body: 'Anything inside parentheses happens first. $(2 + 3) \\times 4 = 5 \\times 4 = 20$.'
      }
    ],
    problems: [
      { q: 'Evaluate $2 + 3 \\times 4$', answer: ['14'], steps: ['Multiply first: $3 \\times 4 = 12$', 'Then add: $2 + 12 = 14$'] },
      { q: 'Evaluate $(2 + 3) \\times 4$', answer: ['20'], steps: ['Parentheses first: $2+3 = 5$', 'Then multiply: $5 \\times 4 = 20$'] },
      { q: 'Evaluate $10 - 2^2$', answer: ['6'], steps: ['Exponent first: $2^2 = 4$', 'Subtract: $10 - 4 = 6$'] },
      { q: 'Evaluate $12 \\div 4 + 2 \\times 3$', answer: ['9'], steps: ['Do × and ÷ left to right: $12 \\div 4 = 3$, $2 \\times 3 = 6$', 'Add: $3 + 6 = 9$'] },
      { q: 'Evaluate $3 + 4 \\times (8 - 5)$', answer: ['15'], steps: ['Parentheses: $8 - 5 = 3$', 'Multiply: $4 \\times 3 = 12$', 'Add: $3 + 12 = 15$'] }
    ]
  },
  {
    id: 'negatives',
    topic: 'arithmetic',
    level: 'foundation',
    title: 'Negative Numbers',
    summary: 'Working with numbers below zero.',
    visual: 'numberLine',
    visualCaption: 'Drag the point. Positive numbers live right of zero, negatives left. Distance from zero is the absolute value.',
    sections: [
      {
        heading: 'The number line',
        body: 'Negative numbers live to the left of zero. $-3$ is 3 units left of 0. The number $|-5| = 5$ is the **absolute value** — distance from zero, always positive.'
      },
      {
        heading: 'Adding and subtracting',
        body: 'Adding a negative = subtracting. $5 + (-3) = 5 - 3 = 2$.\n\nSubtracting a negative = adding. $5 - (-3) = 5 + 3 = 8$.\n\nTwo negatives "cancel" into a plus.'
      },
      {
        heading: 'Multiplying and dividing',
        body: 'Same signs → positive. Different signs → negative.\n\n$(-2) \\times (-3) = 6$ (both negative → positive).\n\n$(-2) \\times 3 = -6$ (one of each → negative).'
      }
    ],
    problems: [
      { q: 'Compute $-7 + 4$', answer: ['-3'], steps: ['Think of a number line: start at $-7$, move 4 right.', 'Result: $-3$'] },
      { q: 'Compute $5 - (-3)$', answer: ['8'], steps: ['Subtracting a negative = adding.', '$5 - (-3) = 5 + 3 = 8$'] },
      { q: 'Compute $(-4) \\times (-6)$', answer: ['24'], steps: ['Two negatives → positive.', '$4 \\times 6 = 24$'] },
      { q: 'Compute $-20 \\div 4$', answer: ['-5'], steps: ['Different signs → negative.', '$20 \\div 4 = 5$, so answer is $-5$'] },
      { q: 'Compute $|-9|$', answer: ['9'], steps: ['Absolute value = distance from zero.', '$|-9| = 9$'] }
    ]
  },
  {
    id: 'powers-roots',
    topic: 'arithmetic',
    level: 'foundation',
    title: 'Powers & Roots',
    summary: 'Repeated multiplication and its inverse.',
    sections: [
      {
        heading: 'Exponents',
        body: '$a^n$ means $a$ multiplied by itself $n$ times. $2^3 = 2 \\times 2 \\times 2 = 8$.\n\nSpecial cases: $a^1 = a$, $a^0 = 1$ (for any $a \\neq 0$).'
      },
      {
        heading: 'Square roots',
        body: '$\\sqrt{x}$ is the number you square to get $x$. $\\sqrt{9} = 3$ because $3^2 = 9$. $\\sqrt{25} = 5$.'
      },
      {
        heading: 'Rules of exponents',
        body: 'Same base, multiply → add exponents: $a^m \\cdot a^n = a^{m+n}$.\n\nSame base, divide → subtract: $\\frac{a^m}{a^n} = a^{m-n}$.\n\nPower of a power: $(a^m)^n = a^{mn}$.'
      }
    ],
    problems: [
      { q: 'Evaluate $3^4$', answer: ['81'], steps: ['$3 \\times 3 = 9$', '$9 \\times 3 = 27$', '$27 \\times 3 = 81$'] },
      { q: 'Evaluate $\\sqrt{64}$', answer: ['8'], steps: ['What squared equals 64?', '$8 \\times 8 = 64$', 'Answer: 8'] },
      { q: 'Simplify $2^3 \\cdot 2^2$ (answer as a single number)', answer: ['32'], steps: ['Add exponents: $2^{3+2} = 2^5$', '$2^5 = 32$'] },
      { q: 'Evaluate $5^0$', answer: ['1'], steps: ['Any nonzero number to the 0 power is 1.'] },
      { q: 'Evaluate $\\sqrt{144}$', answer: ['12'], steps: ['$12 \\times 12 = 144$'] }
    ]
  },

  // ==================== ALGEBRA ====================
  {
    id: 'variables',
    topic: 'algebra',
    level: 'intermediate',
    title: 'Variables & Expressions',
    summary: 'Using letters to stand for unknown numbers.',
    sections: [
      {
        heading: 'What is a variable?',
        body: 'A **variable** is a letter that stands for a number we don\'t know yet, or one that can change. $x$, $y$, $n$, $t$ are common choices.\n\nAn **expression** combines variables with numbers and operations: $3x + 2$, $y^2 - 5$, $\\frac{a+b}{2}$.'
      },
      {
        heading: 'Evaluating expressions',
        body: 'If you know the value of a variable, substitute and compute.\n\nExample: evaluate $3x + 2$ when $x = 4$. Replace: $3(4) + 2 = 12 + 2 = 14$.'
      },
      {
        heading: 'Like terms',
        body: 'Terms with the **same variable and power** can be combined. $3x + 5x = 8x$. $2x^2 + 4x^2 = 6x^2$. But $3x + 5x^2$ **cannot** be combined — different powers.'
      },
      {
        heading: 'Distributive property',
        body: '$a(b + c) = ab + ac$. Multiply the outside by each term inside.\n\nExample: $3(x + 4) = 3x + 12$.'
      }
    ],
    problems: [
      { q: 'Evaluate $2x + 5$ when $x = 3$', answer: ['11'], steps: ['$2(3) + 5$', '$6 + 5 = 11$'] },
      { q: 'Simplify $4x + 2x - 3x$', answer: ['3x', '3*x'], steps: ['All like terms.', '$4 + 2 - 3 = 3$', 'Answer: $3x$'] },
      { q: 'Expand $5(x + 2)$', answer: ['5x+10', '5x + 10', '10+5x'], steps: ['Distribute 5 to each term.', '$5 \\cdot x + 5 \\cdot 2 = 5x + 10$'] },
      { q: 'Evaluate $x^2 - 4$ when $x = 5$', answer: ['21'], steps: ['$5^2 - 4$', '$25 - 4 = 21$'] },
      { q: 'Simplify $3(x + 4) - 2x$', answer: ['x+12', 'x + 12', '12+x'], steps: ['Distribute: $3x + 12 - 2x$', 'Combine like terms: $x + 12$'] }
    ]
  },
  {
    id: 'linear-eq',
    topic: 'algebra',
    level: 'intermediate',
    title: 'Linear Equations',
    summary: 'Solving for $x$ when it appears to the first power.',
    visual: 'balance',
    visualCaption: 'Both sides of the equation are weights on a scale. Slide until they balance — that\'s the value of x.',
    sections: [
      {
        heading: 'The balance principle',
        body: 'An equation is like a balance scale. Whatever you do to one side, you must do to the other. The goal: **isolate the variable** on one side.'
      },
      {
        heading: 'One-step equations',
        body: 'Example: $x + 5 = 12$. Subtract 5 from both sides: $x = 7$.\n\nExample: $3x = 21$. Divide both sides by 3: $x = 7$.'
      },
      {
        heading: 'Two-step equations',
        body: 'Example: $2x + 3 = 11$.\n\n1. Subtract 3 from both sides: $2x = 8$\n2. Divide by 2: $x = 4$\n\nRule of thumb: **undo addition/subtraction first, then multiplication/division**.'
      },
      {
        heading: 'Variables on both sides',
        body: 'Move all variable terms to one side, constants to the other.\n\nExample: $3x + 2 = x + 10$. Subtract $x$: $2x + 2 = 10$. Subtract 2: $2x = 8$. Divide: $x = 4$.'
      }
    ],
    problems: [
      { q: 'Solve $x + 7 = 15$', answer: ['8', 'x=8', 'x = 8'], steps: ['Subtract 7 from both sides.', '$x = 8$'] },
      { q: 'Solve $3x = 18$', answer: ['6', 'x=6', 'x = 6'], steps: ['Divide both sides by 3.', '$x = 6$'] },
      { q: 'Solve $2x + 5 = 13$', answer: ['4', 'x=4', 'x = 4'], steps: ['Subtract 5: $2x = 8$', 'Divide by 2: $x = 4$'] },
      { q: 'Solve $5x - 3 = 2x + 9$', answer: ['4', 'x=4', 'x = 4'], steps: ['Subtract $2x$: $3x - 3 = 9$', 'Add 3: $3x = 12$', 'Divide by 3: $x = 4$'] },
      { q: 'Solve $4(x - 2) = 12$', answer: ['5', 'x=5', 'x = 5'], steps: ['Distribute: $4x - 8 = 12$', 'Add 8: $4x = 20$', 'Divide by 4: $x = 5$'] }
    ]
  },
  {
    id: 'inequalities',
    topic: 'algebra',
    level: 'intermediate',
    title: 'Inequalities',
    summary: 'Equations with $<$, $>$, $\\leq$, $\\geq$ instead of $=$.',
    sections: [
      {
        heading: 'The symbols',
        body: '$<$ "less than", $>$ "greater than", $\\leq$ "less than or equal", $\\geq$ "greater than or equal".\n\n$x > 3$ means $x$ is any number bigger than 3. On a number line, shade right of 3, with an **open circle** at 3 (3 itself is not included).\n\n$x \\geq 3$ uses a **closed circle** (3 is included).'
      },
      {
        heading: 'Solving like equations — with one twist',
        body: 'Most steps are identical to solving equations. Add, subtract, multiply, divide — same on both sides.\n\n**Key rule**: when you multiply or divide both sides by a **negative** number, **flip the inequality sign**.'
      },
      {
        heading: 'Example with the flip',
        body: 'Solve $-2x < 6$. Divide both sides by $-2$, and flip $<$ to $>$:\n\n$x > -3$.'
      }
    ],
    problems: [
      { q: 'Solve $x + 4 > 10$ (write as e.g. x>6)', answer: ['x>6', 'x > 6'], steps: ['Subtract 4: $x > 6$'] },
      { q: 'Solve $2x \\leq 14$ (write as e.g. x<=7)', answer: ['x<=7', 'x <= 7', 'x≤7'], steps: ['Divide by 2: $x \\leq 7$'] },
      { q: 'Solve $-3x > 9$ (write as e.g. x<-3)', answer: ['x<-3', 'x < -3'], steps: ['Divide by $-3$, flip the sign.', '$x < -3$'] },
      { q: 'Solve $3x + 1 < 10$ (write as e.g. x<3)', answer: ['x<3', 'x < 3'], steps: ['Subtract 1: $3x < 9$', 'Divide by 3: $x < 3$'] },
      { q: 'Solve $5 - x \\geq 2$ (write as e.g. x<=3)', answer: ['x<=3', 'x <= 3', 'x≤3'], steps: ['Subtract 5: $-x \\geq -3$', 'Multiply by $-1$, flip: $x \\leq 3$'] }
    ]
  },
  {
    id: 'systems',
    topic: 'algebra',
    level: 'intermediate',
    title: 'Systems of Equations',
    summary: 'Two equations, two unknowns — finding where lines cross.',
    visual: 'lineGraph',
    visualCaption: 'Each line is one equation. The green dot where they cross is the (x, y) that satisfies both.',
    sections: [
      {
        heading: 'What is a system?',
        body: 'A **system** is two (or more) equations that must both be true. With two variables, the solution is the $(x, y)$ pair that works in every equation. Graphically, it\'s where the two lines intersect.'
      },
      {
        heading: 'Substitution method',
        body: '1. Solve one equation for one variable.\n2. Substitute into the other equation.\n3. Solve for the remaining variable.\n4. Plug back in to find the first.\n\nExample:\n\n$y = x + 1$\n$2x + y = 7$\n\nReplace $y$ in the second: $2x + (x + 1) = 7 \\Rightarrow 3x = 6 \\Rightarrow x = 2$. Then $y = 2 + 1 = 3$. Solution: $(2, 3)$.'
      },
      {
        heading: 'Elimination method',
        body: 'Add or subtract the equations so one variable cancels.\n\nExample:\n\n$x + y = 5$\n$x - y = 1$\n\nAdd them: $2x = 6 \\Rightarrow x = 3$. Back-substitute: $3 + y = 5 \\Rightarrow y = 2$. Solution: $(3, 2)$.'
      }
    ],
    problems: [
      { q: 'Solve: $y = x + 2$ and $x + y = 6$. Give $x$ only.', answer: ['2', 'x=2'], steps: ['Substitute: $x + (x + 2) = 6$', '$2x + 2 = 6 \\Rightarrow x = 2$'] },
      { q: 'Solve: $x + y = 10$ and $x - y = 4$. Give $x$ only.', answer: ['7', 'x=7'], steps: ['Add: $2x = 14$', '$x = 7$'] },
      { q: 'For $y = 2x$ and $x + y = 9$, find $y$.', answer: ['6', 'y=6'], steps: ['Substitute: $x + 2x = 9 \\Rightarrow x = 3$', '$y = 2(3) = 6$'] },
      { q: 'For $2x + y = 8$ and $y = x - 1$, find $x$.', answer: ['3', 'x=3'], steps: ['Substitute: $2x + (x-1) = 8$', '$3x - 1 = 8 \\Rightarrow x = 3$'] },
      { q: 'For $3x + y = 12$ and $x + y = 6$, find $x$.', answer: ['3', 'x=3'], steps: ['Subtract: $(3x + y) - (x + y) = 12 - 6$', '$2x = 6 \\Rightarrow x = 3$'] }
    ]
  },
  {
    id: 'quadratics',
    topic: 'algebra',
    level: 'intermediate',
    title: 'Quadratics & Factoring',
    summary: 'Equations with $x^2$ — the $U$-shaped curves.',
    visual: 'parabola',
    visualCaption: 'A parabola y = ax² + bx + c. The red dots are the roots — where y = 0.',
    sections: [
      {
        heading: 'Standard form',
        body: 'A quadratic is $ax^2 + bx + c$. Its graph is a **parabola** — a U-shape. Solving $ax^2 + bx + c = 0$ finds where it crosses the x-axis.'
      },
      {
        heading: 'Factoring',
        body: 'For $x^2 + bx + c$: find two numbers that **multiply to $c$** and **add to $b$**.\n\nExample: $x^2 + 5x + 6$. Need two numbers that multiply to 6 and add to 5. Answer: 2 and 3. So $x^2 + 5x + 6 = (x + 2)(x + 3)$.\n\nIf $(x + 2)(x + 3) = 0$, then $x = -2$ or $x = -3$.'
      },
      {
        heading: 'The quadratic formula',
        body: 'For any $ax^2 + bx + c = 0$:\n\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$\n\nThis always works, even when factoring is hard. The $\\pm$ gives two solutions.'
      },
      {
        heading: 'Difference of squares',
        body: 'A useful shortcut: $a^2 - b^2 = (a + b)(a - b)$.\n\nExample: $x^2 - 9 = (x + 3)(x - 3)$, so solutions are $x = \\pm 3$.'
      }
    ],
    problems: [
      { q: 'Factor $x^2 + 7x + 12$. Write as (x+a)(x+b) with a<=b.', answer: ['(x+3)(x+4)', '(x+4)(x+3)'], steps: ['Need two numbers: multiply to 12, add to 7.', '3 and 4 work.', '$(x+3)(x+4)$'] },
      { q: 'Solve $x^2 - 9 = 0$ (give the positive solution)', answer: ['3', 'x=3'], steps: ['$x^2 = 9$', '$x = \\pm 3$', 'Positive solution: 3'] },
      { q: 'Factor $x^2 + 5x + 6$. Write as (x+a)(x+b) with a<=b.', answer: ['(x+2)(x+3)', '(x+3)(x+2)'], steps: ['Multiply to 6, add to 5: 2 and 3.', '$(x+2)(x+3)$'] },
      { q: 'Solve $(x-4)(x+1) = 0$ (give the positive solution)', answer: ['4', 'x=4'], steps: ['Each factor can be zero.', '$x = 4$ or $x = -1$', 'Positive: 4'] },
      { q: 'Using the quadratic formula, solve $x^2 - 5x + 6 = 0$ (give the larger solution)', answer: ['3', 'x=3'], steps: ['$a=1, b=-5, c=6$', 'Discriminant: $25 - 24 = 1$', '$x = \\frac{5 \\pm 1}{2}$', 'Solutions: 3 and 2. Larger: 3'] }
    ]
  },

  // ==================== ULTIMATE CURRICULUM SKELETON ====================
  // Each lesson has `level` for filtering. All currently `status: 'coming'`.

  // ----- Algebra (further) -----
  {
    id: 'alg-poly-div',
    topic: 'algebra',
    level: 'alevel_further',
    title: 'Polynomial Long Division',
    summary: 'Dividing polynomials, finding quotient and remainder.',
    sections: [
      {
        heading: 'Why divide polynomials?',
        body: 'Dividing one polynomial by another lets you:\n\n- factor higher-degree polynomials once you know one factor,\n- simplify rational expressions before integrating,\n- find slant asymptotes and behavior at infinity.\n\nThe procedure is exactly **long division** — but with $x$ in the mix.'
      },
      {
        heading: 'The procedure',
        body: 'To divide $P(x)$ by $D(x)$:\n\n1. Divide the **leading term** of the current dividend by the leading term of $D(x)$. That\'s the next term of the quotient.\n2. Multiply $D(x)$ by that term and subtract from the dividend.\n3. Repeat until the remaining dividend has lower degree than $D(x)$.\n\nThe final result: $P(x) = D(x) \\cdot Q(x) + R(x)$ where $\\deg R < \\deg D$.'
      },
      {
        heading: 'Worked example',
        body: 'Divide $x^3 - 2x^2 + 3x - 5$ by $x - 1$.\n\n- $x^3 \\div x = x^2$. Multiply: $x^2(x-1) = x^3 - x^2$. Subtract: $-x^2 + 3x - 5$.\n- $-x^2 \\div x = -x$. Multiply: $-x(x-1) = -x^2 + x$. Subtract: $2x - 5$.\n- $2x \\div x = 2$. Multiply: $2(x-1) = 2x - 2$. Subtract: $-3$.\n\nQuotient: $x^2 - x + 2$. Remainder: $-3$.\n\nSo $x^3 - 2x^2 + 3x - 5 = (x-1)(x^2 - x + 2) - 3$.'
      },
      {
        heading: 'Synthetic division (shortcut)',
        body: 'When the divisor is $x - a$, you can run the division using just the coefficients — no $x$\'s. Bring down the leading coefficient, multiply by $a$, add to the next coefficient, repeat. The last number is the remainder; the others are the quotient coefficients.\n\nFast for hand work, but the long-division layout is more transparent and works for any divisor.'
      }
    ],
    problems: [
      { q: 'Divide $x^2 + 5x + 6$ by $(x + 2)$. Quotient (e.g. x+3)?', answer: ['x+3'], steps: ['$(x+2)(x+3) = x^2 + 5x + 6$', 'Quotient: $x + 3$, remainder $0$.'] },
      { q: 'Divide $x^3 - 1$ by $(x - 1)$. Quotient?', answer: ['x^2+x+1', 'x²+x+1'], steps: ['$x^3 - 1 = (x-1)(x^2+x+1)$', 'Quotient: $x^2 + x + 1$.'] },
      { q: 'Divide $2x^2 + 3x - 1$ by $(x + 2)$. What is the remainder?', answer: ['1'], steps: ['Quotient: $2x - 1$.', 'Remainder: $-1 - (2x-1)(x+2)|_{x=-2}$ → use remainder thm: plug $x=-2$ into $2x^2+3x-1$: $8 - 6 - 1 = 1$.'] },
      { q: 'What is the remainder when $x^3 - 2x + 1$ is divided by $(x - 1)$?', answer: ['0'], steps: ['Remainder theorem: plug $x = 1$.', '$1 - 2 + 1 = 0$'] },
      { q: 'Divide $x^2 + 4x + 5$ by $(x + 1)$. Quotient?', answer: ['x+3'], steps: ['Quotient: $x + 3$, remainder $2$.', 'Check: $(x+1)(x+3) + 2 = x^2 + 4x + 5$. ✓'] }
    ]
  },
  {
    id: 'alg-factor-thm',
    topic: 'algebra',
    level: 'alevel_further',
    title: 'Remainder & Factor Theorems',
    summary: 'When $(x − a)$ is a factor — and what to do when it isn\'t.',
    sections: [
      {
        heading: 'The remainder theorem',
        body: 'When a polynomial $P(x)$ is divided by $(x - a)$, the remainder equals $P(a)$.\n\nNo division required — just plug in.\n\nExample: dividing $P(x) = x^3 - 2x + 1$ by $(x - 2)$ gives remainder $P(2) = 8 - 4 + 1 = 5$.'
      },
      {
        heading: 'The factor theorem',
        body: 'A direct corollary: $(x - a)$ is a **factor** of $P(x)$ if and only if $P(a) = 0$.\n\nIf $P(a) = 0$, then $a$ is a **root** of $P$ and the polynomial divides cleanly by $(x - a)$.\n\nThis is how you find roots of higher-degree polynomials when you can\'t spot them by inspection.'
      },
      {
        heading: 'Hunting for factors',
        body: 'To find a factor of $P(x)$ with integer coefficients, try the **rational root theorem** shortcut: candidates are $\\pm$(factors of the constant term)/$\\pm$(factors of the leading coefficient).\n\nFor $P(x) = x^3 - 6x^2 + 11x - 6$, leading coefficient is $1$ and constant is $-6$. Try $x = 1, -1, 2, -2, 3, -3, 6, -6$.\n\n$P(1) = 1 - 6 + 11 - 6 = 0$. So $(x - 1)$ is a factor.'
      },
      {
        heading: 'Putting it together',
        body: 'Once you find one factor, divide $P(x)$ by $(x - a)$ to reduce the problem by one degree. Continue until you have only quadratics or lower, which you can solve directly.\n\nFor the example above, $x^3 - 6x^2 + 11x - 6 = (x-1)(x^2 - 5x + 6) = (x-1)(x-2)(x-3)$.\n\nRoots: $1, 2, 3$.'
      }
    ],
    problems: [
      { q: 'If $P(x) = x^2 + 3x - 4$, what is $P(1)$?', answer: ['0'], steps: ['$P(1) = 1 + 3 - 4 = 0$'] },
      { q: 'Is $(x - 2)$ a factor of $x^3 - 8$? (yes/no)', answer: ['yes'], steps: ['Plug $x = 2$: $8 - 8 = 0$.', 'Yes, by factor theorem.'] },
      { q: 'Find the remainder when $x^3 - 4x + 1$ is divided by $(x - 2)$.', answer: ['1'], steps: ['Remainder theorem: $P(2)$.', '$8 - 8 + 1 = 1$'] },
      { q: 'If $(x - 3)$ is a factor of $x^2 + ax - 6$, find $a$.', answer: ['-1', 'a=-1'], steps: ['$P(3) = 0$: $9 + 3a - 6 = 0$', '$3a = -3$, so $a = -1$.'] },
      { q: 'Is $(x + 1)$ a factor of $x^3 + 1$? (yes/no)', answer: ['yes'], steps: ['Plug $x = -1$: $-1 + 1 = 0$.', 'Yes.'] }
    ]
  },
  {
    id: 'alg-partial',
    topic: 'algebra',
    level: 'alevel_further',
    title: 'Partial Fractions',
    summary: 'Splitting a single fraction into a sum of simpler ones.',
    sections: [
      {
        heading: 'The big idea',
        body: 'A complicated rational expression can often be **split** into a sum of simpler fractions. This makes it far easier to integrate or expand as a series.\n\nExample target:\n$$\\frac{1}{(x-1)(x-2)} = \\frac{A}{x-1} + \\frac{B}{x-2}$$\n\nFind constants $A$ and $B$ that make both sides identical.'
      },
      {
        heading: 'Distinct linear factors',
        body: 'For each linear factor $(x - a)$ in the denominator, you get one term $\\frac{A}{x - a}$.\n\nTo find the constants:\n\n1. Multiply both sides by the common denominator to clear fractions.\n2. Either substitute clever $x$ values (like $x = a$) to isolate one constant at a time, or compare coefficients.\n\nFor the example: $1 = A(x-2) + B(x-1)$.\n- $x = 1$: $1 = A(-1)$, so $A = -1$.\n- $x = 2$: $1 = B(1)$, so $B = 1$.\n\n$\\frac{1}{(x-1)(x-2)} = \\frac{-1}{x-1} + \\frac{1}{x-2}.$'
      },
      {
        heading: 'Repeated linear factors',
        body: 'For a repeated factor like $(x-a)^2$, you need **two** terms:\n\n$$\\frac{P(x)}{(x-a)^2(x-b)} = \\frac{A}{x-a} + \\frac{B}{(x-a)^2} + \\frac{C}{x-b}$$\n\nSolve as before: clear denominators, substitute, or compare coefficients.'
      },
      {
        heading: 'Irreducible quadratic factors',
        body: 'For a quadratic factor that doesn\'t factor further (e.g. $x^2 + 1$), the corresponding term has a **linear numerator**:\n\n$$\\frac{P(x)}{(x^2 + 1)(x - c)} = \\frac{Ax + B}{x^2 + 1} + \\frac{C}{x - c}$$\n\nThe degree of each numerator is one less than the corresponding denominator factor.'
      }
    ],
    problems: [
      { q: 'For $\\frac{1}{(x-1)(x-2)} = \\frac{A}{x-1} + \\frac{B}{x-2}$, find $A$.', answer: ['-1', 'A=-1'], steps: ['Multiply through: $1 = A(x-2) + B(x-1)$.', 'Set $x = 1$: $1 = A(-1)$, so $A = -1$.'] },
      { q: 'Same setup. Find $B$.', answer: ['1', 'B=1'], steps: ['Set $x = 2$: $1 = B(1)$, so $B = 1$.'] },
      { q: 'For $\\frac{5}{(x-1)(x+4)} = \\frac{A}{x-1} + \\frac{B}{x+4}$, find $A$.', answer: ['1', 'A=1'], steps: ['$5 = A(x+4) + B(x-1)$', 'Set $x = 1$: $5 = 5A$, so $A = 1$.'] },
      { q: 'For $\\frac{x+5}{(x+1)(x+2)} = \\frac{A}{x+1} + \\frac{B}{x+2}$, find $A$.', answer: ['4', 'A=4'], steps: ['$x + 5 = A(x+2) + B(x+1)$', 'Set $x = -1$: $4 = A(1)$, so $A = 4$.'] },
      { q: 'Same setup. Find $B$.', answer: ['-3', 'B=-3'], steps: ['Set $x = -2$: $3 = B(-1)$, so $B = -3$.'] }
    ]
  },
  {
    id: 'alg-binomial',
    topic: 'algebra',
    level: 'alevel_further',
    title: 'Binomial Expansion',
    summary: '$(a + b)^n$ — and $(1 + x)^n$ as a series.',
    sections: [
      {
        heading: 'Small cases by hand',
        body: 'Expanding $(a + b)^n$ for small $n$:\n\n$(a+b)^2 = a^2 + 2ab + b^2$\n\n$(a+b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3$\n\n$(a+b)^4 = a^4 + 4a^3 b + 6a^2 b^2 + 4ab^3 + b^4$\n\nNotice the powers of $a$ count down, the powers of $b$ count up, and the coefficients form a symmetric pattern.'
      },
      {
        heading: 'Pascal\'s triangle',
        body: 'Each row gives the coefficients for $(a+b)^n$:\n\n```\n         1\n        1 1\n       1 2 1\n      1 3 3 1\n     1 4 6 4 1\n    1 5 10 10 5 1\n```\n\nEach number is the sum of the two above it. The fifth row is $1, 4, 6, 4, 1$ — exactly the coefficients of $(a+b)^4$.'
      },
      {
        heading: 'The binomial theorem',
        body: 'For positive integer $n$:\n\n$$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k}$$\n\nwhere\n\n$$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$$\n\nis the **binomial coefficient** — also written $C(n,k)$ or $^nC_k$. It counts how many ways to choose $k$ things from $n$.\n\nThis is fast for finding a single specific term — like the coefficient of $x^7$ in $(2 + x)^{10}$ — without expanding the whole thing.'
      },
      {
        heading: 'The series for $(1+x)^n$',
        body: 'When $n$ is **not** a positive integer (could be fractional, or negative), the binomial theorem becomes an **infinite series**:\n\n$$(1 + x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\frac{n(n-1)(n-2)}{3!}x^3 + \\dots$$\n\nValid for $|x| < 1$. This is how A-Level students approximate things like $\\sqrt{1 + x}$ (which is $(1+x)^{1/2}$).'
      }
    ],
    problems: [
      { q: 'Expand $(a + b)^2$. (Standard form: a^2+2ab+b^2)', answer: ['a^2+2ab+b^2', 'a²+2ab+b²'], steps: ['Use the formula or square it out.'] },
      { q: 'Expand $(a + b)^3$. (a^3+3a^2b+3ab^2+b^3)', answer: ['a^3+3a^2b+3ab^2+b^3'], steps: ['Pascal coefficients: 1, 3, 3, 1.'] },
      { q: 'What is $\\binom{4}{2}$?', answer: ['6'], steps: ['$\\frac{4!}{2!2!} = \\frac{24}{4} = 6$'] },
      { q: 'What is the coefficient of $x^2$ in $(1 + x)^4$?', answer: ['6'], steps: ['$\\binom{4}{2} = 6$'] },
      { q: 'What is the coefficient of $x^3$ in $(1 + x)^5$?', answer: ['10'], steps: ['$\\binom{5}{3} = 10$'] }
    ]
  },
  {
    id: 'alg-modulus',
    topic: 'algebra',
    level: 'alevel_further',
    title: 'Modulus Equations',
    summary: 'Equations and inequalities with $|x|$.',
    sections: [
      {
        heading: 'What $|x|$ means',
        body: 'The **modulus** (or absolute value) $|x|$ is the distance from $x$ to $0$ on the number line. Always non-negative.\n\nFormally:\n\n$$|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}$$\n\nSo $|5| = 5$ and $|-7| = 7$.'
      },
      {
        heading: 'Solving $|f(x)| = k$',
        body: 'If a modulus equals a positive number $k$, the inside is either $+k$ or $-k$. Split into two cases:\n\n$|f(x)| = k \\iff f(x) = k \\text{ or } f(x) = -k$\n\nExample: $|x - 3| = 5$ gives $x - 3 = 5$ (so $x = 8$) or $x - 3 = -5$ (so $x = -2$).'
      },
      {
        heading: 'Solving $|f(x)| < k$',
        body: 'A modulus inequality with $<$ becomes a **double inequality**:\n\n$|f(x)| < k \\iff -k < f(x) < k$\n\nExample: $|x| < 5$ becomes $-5 < x < 5$.'
      },
      {
        heading: 'Solving $|f(x)| > k$',
        body: 'A modulus inequality with $>$ becomes **two separate** regions:\n\n$|f(x)| > k \\iff f(x) > k \\text{ or } f(x) < -k$\n\nExample: $|x| > 3$ means $x > 3$ or $x < -3$.\n\nThink of it as "the two outside regions" on the number line.'
      }
    ],
    problems: [
      { q: 'Solve $|x| = 7$. Give the positive solution.', answer: ['7'], steps: ['$x = 7$ or $x = -7$.', 'Positive: 7.'] },
      { q: 'Solve $|x - 3| = 5$. Give the larger solution.', answer: ['8'], steps: ['$x - 3 = 5$ or $x - 3 = -5$.', '$x = 8$ or $x = -2$.', 'Larger: 8.'] },
      { q: 'Solve $|x + 2| = 4$. Give the smaller solution.', answer: ['-6'], steps: ['$x + 2 = 4$ or $x + 2 = -4$.', '$x = 2$ or $x = -6$.', 'Smaller: $-6$.'] },
      { q: 'Solve $|x| < 5$. Format: -5<x<5', answer: ['-5<x<5'], steps: ['$|x| < 5 \\iff -5 < x < 5$.'] },
      { q: 'Solve $|2x| = 10$. Give the positive solution.', answer: ['5'], steps: ['$2x = 10$ or $2x = -10$.', '$x = 5$ or $x = -5$.', 'Positive: 5.'] }
    ]
  },

  // ----- Functions -----
  {
    id: 'fn-intro',
    topic: 'functions',
    level: 'intermediate',
    title: 'What is a Function?',
    summary: 'Inputs, outputs, and function notation $f(x)$.',
    sections: [
      {
        heading: 'A function is a rule',
        body: 'A **function** takes an input and produces a single output, like a machine. We write $f(x)$ to mean "the function $f$ applied to $x$." If $f(x) = 2x + 1$, then $f$ doubles the input and adds 1.\n\nFor each input $x$, a function gives **exactly one** output. That\'s the defining property — same input, same output, every time.'
      },
      {
        heading: 'Notation and evaluation',
        body: 'To evaluate $f$ at a specific input, substitute that input for $x$.\n\nIf $f(x) = 2x + 1$, then $f(3) = 2(3) + 1 = 7$. The 3 is the input; 7 is the output.\n\nFunctions don\'t have to be called $f$ — $g$, $h$, $T$, anything works. The variable inside doesn\'t have to be $x$ either.'
      },
      {
        heading: 'Inputs and outputs',
        body: 'Some terminology you\'ll see often:\n\n- The set of all valid **inputs** is called the **domain**.\n- The set of all possible **outputs** is the **range**.\n- For $f(x) = x + 1$, both the domain and range are "all real numbers."\n\nWe\'ll dig into domain and range in the next lesson.'
      }
    ],
    problems: [
      { q: 'Evaluate $f(3)$ where $f(x) = 2x + 1$', answer: ['7'], steps: ['Substitute: $f(3) = 2(3) + 1$', '$= 6 + 1 = 7$'] },
      { q: 'Evaluate $g(4)$ where $g(x) = x^2 - 3$', answer: ['13'], steps: ['$g(4) = 4^2 - 3$', '$= 16 - 3 = 13$'] },
      { q: 'If $h(x) = 5x$, what is $h(0)$?', answer: ['0'], steps: ['$h(0) = 5 \\cdot 0 = 0$'] },
      { q: 'If $f(x) = x + 7$ and $f(a) = 12$, what is $a$?', answer: ['5', 'a=5'], steps: ['Set up: $a + 7 = 12$', '$a = 5$'] },
      { q: 'Evaluate $f(-2)$ where $f(x) = 3x^2 + 1$', answer: ['13'], steps: ['$f(-2) = 3(-2)^2 + 1$', '$= 3(4) + 1 = 13$'] }
    ]
  },
  {
    id: 'fn-domain',
    topic: 'functions',
    level: 'alevel_pure',
    title: 'Domain & Range',
    summary: 'What inputs are allowed; what outputs you can get.',
    sections: [
      {
        heading: 'Domain: the allowed inputs',
        body: 'The **domain** of a function is the set of inputs for which it produces a valid output. A few inputs cause trouble:\n\n- **Division by zero** is forbidden. $f(x) = \\frac{1}{x}$ has domain $x \\neq 0$.\n- **Square roots of negatives** aren\'t real. $f(x) = \\sqrt{x}$ has domain $x \\geq 0$.\n- **Logs of zero or negatives** are undefined. $f(x) = \\ln x$ has domain $x > 0$.\n\nFor most polynomials like $f(x) = x^2 + 3x$, the domain is "all real numbers."'
      },
      {
        heading: 'Range: the possible outputs',
        body: 'The **range** is the set of values the function actually produces. Some functions have obvious ranges:\n\n- $f(x) = x^2$ — output is always $\\geq 0$. Range: $y \\geq 0$.\n- $f(x) = \\sin x$ — output stays between $-1$ and $1$. Range: $-1 \\leq y \\leq 1$.\n- $f(x) = e^x$ — output is always positive. Range: $y > 0$.\n\nFor messier functions, sketching the graph is the fastest way to read off the range.'
      },
      {
        heading: 'Combining restrictions',
        body: 'When a function is built from several pieces, the domain is wherever **every** piece is valid.\n\n$$f(x) = \\frac{\\sqrt{x - 1}}{x - 5}$$\n\nNeeds $x - 1 \\geq 0$ (so $x \\geq 1$) **and** $x - 5 \\neq 0$ (so $x \\neq 5$). Combined: $x \\geq 1, x \\neq 5$.'
      }
    ],
    problems: [
      { q: 'Find the domain of $f(x) = \\frac{1}{x - 3}$. Write as e.g. x≠3', answer: ['x≠3', 'x!=3'], steps: ['Denominator can\'t be 0.', '$x - 3 \\neq 0 \\Rightarrow x \\neq 3$'] },
      { q: 'Find the domain of $f(x) = \\sqrt{x - 2}$. Write as e.g. x>=2', answer: ['x>=2', 'x≥2'], steps: ['Inside √ must be $\\geq 0$.', '$x - 2 \\geq 0 \\Rightarrow x \\geq 2$'] },
      { q: 'What is the range of $f(x) = x^2$? Write as e.g. y>=0', answer: ['y>=0', 'y≥0'], steps: ['$x^2$ is never negative.', 'Range: $y \\geq 0$'] },
      { q: 'Find the domain of $f(x) = \\frac{1}{x}$. Write as e.g. x≠0', answer: ['x≠0', 'x!=0'], steps: ['Can\'t divide by 0.', '$x \\neq 0$'] },
      { q: 'What is the range of $f(x) = \\sqrt{x}$ for $x \\geq 0$? Write as e.g. y>=0', answer: ['y>=0', 'y≥0'], steps: ['Square root is non-negative.', 'Range: $y \\geq 0$'] }
    ]
  },
  {
    id: 'fn-composite',
    topic: 'functions',
    level: 'alevel_pure',
    title: 'Composite Functions',
    summary: '$f(g(x))$ — applying one function to another\'s output.',
    sections: [
      {
        heading: 'Composition: machines in series',
        body: 'A **composite function** runs one function\'s output through another. $f(g(x))$ — sometimes written $(f \\circ g)(x)$ — means: apply $g$ to $x$ first, then apply $f$ to that result.\n\nThink of two machines in a row: input goes into $g$, output goes into $f$, final answer comes out.'
      },
      {
        heading: 'Worked example',
        body: 'Let $f(x) = 2x + 1$ and $g(x) = x^2$.\n\nTo find $f(g(x))$: replace every $x$ in $f$ with $g(x)$.\n\n$f(g(x)) = 2 \\cdot g(x) + 1 = 2x^2 + 1$.\n\nFor $f(g(3))$: $g(3) = 9$, then $f(9) = 19$. Or just plug into $2x^2 + 1$ directly: $2(9) + 1 = 19$. Same answer.'
      },
      {
        heading: 'Order matters',
        body: 'In general, $f(g(x)) \\neq g(f(x))$.\n\nWith the same $f$ and $g$:\n\n$g(f(x)) = (2x + 1)^2$, which is **not** equal to $2x^2 + 1$.\n\nAlways read composition right-to-left: in $f(g(x))$, $g$ runs first.'
      }
    ],
    problems: [
      { q: 'If $f(x) = x + 1$ and $g(x) = 2x$, find $f(g(3))$', answer: ['7'], steps: ['$g(3) = 6$', '$f(6) = 7$'] },
      { q: 'If $f(x) = x^2$ and $g(x) = x + 1$, find $f(g(2))$', answer: ['9'], steps: ['$g(2) = 3$', '$f(3) = 9$'] },
      { q: 'If $f(x) = 3x$ and $g(x) = x - 2$, find $g(f(4))$', answer: ['10'], steps: ['$f(4) = 12$', '$g(12) = 10$'] },
      { q: 'If $f(x) = x + 5$ and $g(x) = 2x$, find $(g \\circ f)(3)$', answer: ['16'], steps: ['$(g \\circ f)(3) = g(f(3))$', '$f(3) = 8$', '$g(8) = 16$'] },
      { q: 'If $f(x) = x^2 + 1$, find $f(f(2))$', answer: ['26'], steps: ['$f(2) = 5$', '$f(5) = 26$'] }
    ]
  },
  {
    id: 'fn-inverse',
    topic: 'functions',
    level: 'alevel_pure',
    title: 'Inverse Functions',
    summary: '$f^{-1}(x)$ — the function that undoes $f$.',
    sections: [
      {
        heading: 'What an inverse does',
        body: 'The **inverse** of $f$, written $f^{-1}$, is the function that *undoes* $f$. If $f(3) = 7$, then $f^{-1}(7) = 3$.\n\nFormally: $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$. They cancel each other out.\n\n*Note:* $f^{-1}$ does **not** mean $1/f$. It\'s a name for the inverse, not a power.'
      },
      {
        heading: 'How to find an inverse',
        body: 'Three steps:\n\n1. Write $y = f(x)$.\n2. Swap $x$ and $y$.\n3. Solve for the new $y$.\n\nExample: invert $f(x) = 2x + 3$.\n\n1. $y = 2x + 3$.\n2. Swap: $x = 2y + 3$.\n3. Solve: $y = \\frac{x - 3}{2}$.\n\nSo $f^{-1}(x) = \\frac{x - 3}{2}$.'
      },
      {
        heading: 'When does an inverse exist?',
        body: 'A function has an inverse only if it\'s **one-to-one** — every output comes from exactly one input. Visually, the graph passes the **horizontal line test**: no horizontal line crosses it twice.\n\n$f(x) = x^2$ over all reals has no inverse, because $f(2) = 4$ and $f(-2) = 4$ both. But restricted to $x \\geq 0$, it does — and the inverse is $\\sqrt{x}$.'
      }
    ],
    problems: [
      { q: 'Find $f^{-1}(x)$ where $f(x) = 2x + 3$. Write as e.g. (x-3)/2', answer: ['(x-3)/2', 'x/2-3/2'], steps: ['$y = 2x + 3$', 'Swap: $x = 2y + 3$', 'Solve: $y = \\frac{x-3}{2}$'] },
      { q: 'If $f(x) = x + 5$, find $f^{-1}(11)$', answer: ['6'], steps: ['$f^{-1}$ subtracts 5.', '$11 - 5 = 6$'] },
      { q: 'Find $f^{-1}(x)$ where $f(x) = 3x$. Write as e.g. x/3', answer: ['x/3'], steps: ['$y = 3x$', 'Swap: $x = 3y$', '$y = x/3$'] },
      { q: 'If $f(x) = x + 7$, what is $f^{-1}(10)$?', answer: ['3'], steps: ['$f^{-1}$ subtracts 7.', '$10 - 7 = 3$'] },
      { q: 'If $f(x) = 4x - 8$, find $f^{-1}(0)$', answer: ['2'], steps: ['Need $f(x) = 0$', '$4x - 8 = 0 \\Rightarrow x = 2$'] }
    ]
  },
  {
    id: 'fn-transforms',
    topic: 'functions',
    level: 'alevel_pure',
    title: 'Transformations of Graphs',
    summary: 'Shifts, stretches, reflections of $y = f(x)$.',
    sections: [
      {
        heading: 'Vertical shifts',
        body: 'Adding a constant **outside** the function shifts the graph up or down.\n\n$y = f(x) + a$ shifts $y = f(x)$ up by $a$ (down if $a$ is negative).\n\nExample: $y = x^2 + 3$ is $y = x^2$ moved up 3 units.'
      },
      {
        heading: 'Horizontal shifts',
        body: 'Subtracting a constant **inside** the function shifts the graph left or right.\n\n$y = f(x - a)$ shifts $y = f(x)$ to the **right** by $a$. Yes, "minus" moves right — surprising, but think: to get the same $y$, you now need an $x$ that\'s $a$ larger.\n\nExample: $y = (x - 2)^2$ is $y = x^2$ moved 2 right.'
      },
      {
        heading: 'Stretches and reflections',
        body: 'Multiplying scales the graph:\n\n- $y = a \\cdot f(x)$ stretches **vertically** by factor $a$.\n- $y = f(ax)$ compresses **horizontally** by factor $a$.\n\nA negative sign flips the graph:\n\n- $y = -f(x)$ reflects across the **x-axis**.\n- $y = f(-x)$ reflects across the **y-axis**.'
      }
    ],
    problems: [
      { q: 'Write the equation of $y = x^2$ shifted up 3. (Right side only, e.g. x^2+3)', answer: ['x^2+3', 'x²+3'], steps: ['Add 3 outside.', '$y = x^2 + 3$'] },
      { q: 'Write $y = \\sqrt{x}$ shifted right 2. (e.g. sqrt(x-2))', answer: ['sqrt(x-2)', '√(x-2)', '(x-2)^(1/2)'], steps: ['Subtract 2 inside.', '$y = \\sqrt{x - 2}$'] },
      { q: 'Write $y = x^3$ reflected across the x-axis. (e.g. -x^3)', answer: ['-x^3', '-x³', '−x^3'], steps: ['Negate the whole function.', '$y = -x^3$'] },
      { q: 'If $g(x) = f(x) + 5$ and $f(2) = 7$, what is $g(2)$?', answer: ['12'], steps: ['$g(2) = f(2) + 5 = 12$'] },
      { q: 'If $g(x) = f(x - 3)$ and $f(0) = 4$, what is $g(3)$?', answer: ['4'], steps: ['$g(3) = f(3 - 3) = f(0) = 4$'] }
    ]
  },
  {
    id: 'fn-piecewise',
    topic: 'functions',
    level: 'alevel_pure',
    title: 'Piecewise Functions',
    summary: 'Functions defined in pieces — different rules per region.',
    sections: [
      {
        heading: 'Different rules in different places',
        body: 'A **piecewise function** has multiple rules, each applying over a different interval of inputs:\n\n$$f(x) = \\begin{cases} x^2 & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}$$\n\nFor any input, pick the rule whose condition is satisfied, then evaluate.'
      },
      {
        heading: 'Evaluating',
        body: 'For the function above:\n\n$f(3)$: since $3 \\geq 0$, use the first rule. $f(3) = 3^2 = 9$.\n\n$f(-4)$: since $-4 < 0$, use the second. $f(-4) = -(-4) = 4$.\n\nThe absolute value $|x|$ is itself piecewise: $|x| = x$ for $x \\geq 0$, and $|x| = -x$ for $x < 0$.'
      },
      {
        heading: 'Mind the boundary',
        body: 'Pay close attention to $\\leq$ vs. $<$ in the conditions — they decide which piece "owns" the boundary point.\n\nFor a well-defined piecewise function, exactly one condition should match each input. If both pieces happen to agree at the boundary, the function is **continuous** there.'
      }
    ],
    problems: [
      { q: 'For $f(x) = \\begin{cases} 2x & x \\geq 0 \\\\ -x & x < 0 \\end{cases}$, find $f(3)$', answer: ['6'], steps: ['$3 \\geq 0$, use first rule.', '$f(3) = 2(3) = 6$'] },
      { q: 'Same $f$, find $f(-4)$', answer: ['4'], steps: ['$-4 < 0$, use second rule.', '$f(-4) = -(-4) = 4$'] },
      { q: 'For $g(x) = \\begin{cases} x + 1 & x < 2 \\\\ x^2 & x \\geq 2 \\end{cases}$, find $g(2)$', answer: ['4'], steps: ['$2 \\geq 2$, use second rule.', '$g(2) = 4$'] },
      { q: 'Same $g$, find $g(1)$', answer: ['2'], steps: ['$1 < 2$, use first rule.', '$g(1) = 1 + 1 = 2$'] },
      { q: 'Compute $|{-7}|$ using the piecewise definition of $|x|$', answer: ['7'], steps: ['$-7 < 0$, so $|{-7}| = -(-7) = 7$'] }
    ]
  },

  // ----- Geometry -----
  {
    id: 'geo-angles',
    topic: 'geometry',
    level: 'foundation',
    title: 'Lines & Angles',
    summary: 'Complementary, supplementary, angles in triangles.',
    sections: [
      {
        heading: 'Types of angles',
        body: 'Angles are measured in degrees (°). Five names worth knowing:\n\n- **Acute** — less than $90°$\n- **Right** — exactly $90°$ (the corner of a square)\n- **Obtuse** — between $90°$ and $180°$\n- **Straight** — exactly $180°$ (a straight line)\n- **Reflex** — greater than $180°$ (more than halfway around)\n\nA full turn is $360°$.'
      },
      {
        heading: 'Complementary and supplementary',
        body: 'Two angles are **complementary** if they add to $90°$. Two angles are **supplementary** if they add to $180°$.\n\nIf one angle in a complementary pair is $35°$, the other is $90° - 35° = 55°$.\n\nMnemonic: "**c**omplementary" and "**c**orner" both start with C — corners are right angles.'
      },
      {
        heading: 'Angles in a triangle',
        body: 'The three interior angles of any triangle add to $180°$. Always.\n\nIf two angles are $50°$ and $60°$, the third is $180° - 50° - 60° = 70°$.\n\n*Why $180°$?* Drawing a line through one vertex parallel to the opposite side splits the angle on a straight line — and a straight angle is $180°$.'
      },
      {
        heading: 'Angles on parallel lines',
        body: 'When a line crosses two parallel lines:\n\n- **Corresponding** angles (same position at each crossing) are equal.\n- **Alternate** angles (Z-shape) are equal.\n- **Co-interior** angles (same side, between the parallels) add to $180°$.\n\nThese show up everywhere in geometry proofs.'
      }
    ],
    problems: [
      { q: 'Two angles are complementary. One is $35°$. What is the other (in degrees)?', answer: ['55'], steps: ['Complementary → sum to $90°$.', '$90 - 35 = 55$'] },
      { q: 'Two angles in a triangle are $50°$ and $60°$. Find the third.', answer: ['70'], steps: ['Triangle angles sum to $180°$.', '$180 - 50 - 60 = 70$'] },
      { q: 'Two angles are supplementary. One is $110°$. Find the other.', answer: ['70'], steps: ['Supplementary → sum to $180°$.', '$180 - 110 = 70$'] },
      { q: 'A right angle minus $25°$ equals what?', answer: ['65'], steps: ['Right angle is $90°$.', '$90 - 25 = 65$'] },
      { q: 'On a straight line, one angle is $40°$ and the other is $x$. Find $x$.', answer: ['140'], steps: ['Straight line → angles sum to $180°$.', '$180 - 40 = 140$'] }
    ]
  },
  {
    id: 'geo-triangles',
    topic: 'geometry',
    level: 'intermediate',
    title: 'Triangles',
    summary: 'Types of triangles and the Pythagorean theorem.',
    sections: [
      {
        heading: 'Types of triangles',
        body: 'By **sides**:\n\n- **Equilateral** — all three sides equal (and all angles $60°$).\n- **Isosceles** — two sides equal (and the two angles opposite them are equal).\n- **Scalene** — no sides equal.\n\nBy **angles**:\n\n- **Right** — one $90°$ angle.\n- **Acute** — all angles less than $90°$.\n- **Obtuse** — one angle greater than $90°$.'
      },
      {
        heading: 'Triangle inequality',
        body: 'For any triangle with sides $a$, $b$, $c$: each side must be **less than the sum of the other two**.\n\n$a + b > c$, $a + c > b$, $b + c > a$.\n\nQuick check: can $2$, $3$, $4$ form a triangle? $2 + 3 = 5 > 4$. ✓ So yes.\n\nCan $1$, $2$, $5$? $1 + 2 = 3 < 5$. ✗ No — the two short sticks can\'t reach across.'
      },
      {
        heading: 'Pythagorean theorem',
        body: 'In a **right** triangle, with the two short sides $a$ and $b$ and the longest side (the **hypotenuse**, opposite the right angle) called $c$:\n\n$$a^2 + b^2 = c^2$$\n\nClassic example: a 3-4-5 triangle. $3^2 + 4^2 = 9 + 16 = 25 = 5^2$. ✓\n\nThe theorem only works for right triangles. For others, use the law of cosines.'
      },
      {
        heading: 'Area of a triangle',
        body: 'The standard formula: $\\text{Area} = \\tfrac{1}{2} \\cdot \\text{base} \\cdot \\text{height}$.\n\nThe **height** is the perpendicular distance from the base to the opposite vertex — not necessarily a side of the triangle.\n\nA triangle with base $10$ and height $6$ has area $\\tfrac{1}{2}(10)(6) = 30$.'
      }
    ],
    problems: [
      { q: 'A right triangle has legs $3$ and $4$. Find the hypotenuse.', answer: ['5'], steps: ['$3^2 + 4^2 = 9 + 16 = 25$', '$c = \\sqrt{25} = 5$'] },
      { q: 'A right triangle has legs $5$ and $12$. Find the hypotenuse.', answer: ['13'], steps: ['$5^2 + 12^2 = 25 + 144 = 169$', '$c = \\sqrt{169} = 13$'] },
      { q: 'Each angle in an equilateral triangle is how many degrees?', answer: ['60'], steps: ['All three equal and sum to $180°$.', '$180 \\div 3 = 60$'] },
      { q: 'Find the area of a triangle with base $10$ and height $6$.', answer: ['30'], steps: ['$\\tfrac{1}{2}(10)(6) = 30$'] },
      { q: 'Can sides $2, 3, 4$ form a triangle? Answer yes or no.', answer: ['yes'], steps: ['Check largest: $4 < 2 + 3 = 5$. ✓', 'Yes.'] }
    ]
  },
  {
    id: 'geo-circles',
    topic: 'geometry',
    level: 'intermediate',
    title: 'Circles',
    summary: 'Circumference, area, arcs, sectors.',
    sections: [
      {
        heading: 'The vocabulary',
        body: 'A **circle** is the set of points equidistant from a center.\n\n- **Radius** ($r$) — distance from center to the edge.\n- **Diameter** ($d = 2r$) — distance straight across through the center.\n- **Circumference** ($C$) — the perimeter (distance around).\n- **Chord** — a straight line segment with both endpoints on the circle.\n- **Arc** — a portion of the circumference.\n- **Sector** — a "pie slice" bounded by two radii and an arc.'
      },
      {
        heading: 'Circumference',
        body: 'The circumference of a circle is\n\n$$C = 2\\pi r = \\pi d$$\n\nThe constant $\\pi \\approx 3.14159$ — the ratio of any circle\'s circumference to its diameter. It\'s the same for every circle, no matter the size. That\'s why it\'s a constant.'
      },
      {
        heading: 'Area',
        body: 'The area enclosed by a circle is\n\n$$A = \\pi r^2$$\n\nA circle of radius $4$ has area $16\\pi$ (about $50.27$).\n\nBe careful with diameter vs. radius — if you\'re given the diameter, halve it before squaring.'
      },
      {
        heading: 'Arcs and sectors',
        body: 'For an angle $\\theta$ measured in **degrees** at the center:\n\n- **Arc length**: $\\dfrac{\\theta}{360°} \\cdot 2\\pi r$\n- **Sector area**: $\\dfrac{\\theta}{360°} \\cdot \\pi r^2$\n\nIn **radians**, both formulas simplify dramatically: $s = r\\theta$ and $A = \\tfrac{1}{2} r^2 \\theta$. We\'ll meet radians in the Trigonometry chapter.'
      }
    ],
    problems: [
      { q: 'Circle has radius $5$. Find the circumference (in terms of π, e.g. 10π or 10pi).', answer: ['10π', '10pi'], steps: ['$C = 2\\pi r = 2\\pi(5) = 10\\pi$'] },
      { q: 'Circle has radius $4$. Find the area (in terms of π).', answer: ['16π', '16pi'], steps: ['$A = \\pi r^2 = \\pi(4)^2 = 16\\pi$'] },
      { q: 'Diameter is $10$. What is the radius?', answer: ['5'], steps: ['$r = d/2 = 5$'] },
      { q: 'A circle has area $25\\pi$. What is its radius?', answer: ['5'], steps: ['$\\pi r^2 = 25\\pi \\Rightarrow r^2 = 25$', '$r = 5$'] },
      { q: 'A circle has circumference $12\\pi$. What is its radius?', answer: ['6'], steps: ['$2\\pi r = 12\\pi \\Rightarrow r = 6$'] }
    ]
  },
  {
    id: 'geo-area-vol',
    topic: 'geometry',
    level: 'intermediate',
    title: 'Area & Volume',
    summary: 'Flat shapes and 3D solids — rectangles to spheres.',
    sections: [
      {
        heading: 'Flat shapes',
        body: 'The classics:\n\n- **Rectangle**: $A = \\ell w$ (length × width)\n- **Square**: $A = s^2$\n- **Triangle**: $A = \\tfrac{1}{2} b h$\n- **Parallelogram**: $A = b h$ (perpendicular height)\n- **Trapezium**: $A = \\tfrac{1}{2}(a + b)h$ (average of parallel sides × height)\n- **Circle**: $A = \\pi r^2$'
      },
      {
        heading: 'Prisms and cylinders',
        body: 'Any **prism** (flat top and bottom, straight sides) has volume\n\n$$V = \\text{base area} \\times \\text{height}$$\n\nA **cuboid** is a rectangular prism: $V = \\ell w h$.\n\nA **cylinder** is a circular prism: $V = \\pi r^2 h$.'
      },
      {
        heading: 'Pyramids and cones',
        body: 'A pyramid or cone is a "third" of the corresponding prism:\n\n$$V_{\\text{pyramid/cone}} = \\tfrac{1}{3} \\times \\text{base area} \\times \\text{height}$$\n\nFor a cone with circular base: $V = \\tfrac{1}{3}\\pi r^2 h$.'
      },
      {
        heading: 'Spheres',
        body: 'A sphere with radius $r$ has volume\n\n$$V = \\tfrac{4}{3} \\pi r^3$$\n\nand surface area\n\n$$S = 4\\pi r^2.$$\n\nNotice: surface area scales like $r^2$, volume like $r^3$. Doubling the radius gives 4× the surface but 8× the volume.'
      }
    ],
    problems: [
      { q: 'A rectangle is $6$ by $4$. Find the area.', answer: ['24'], steps: ['$A = 6 \\times 4 = 24$'] },
      { q: 'A triangle has base $8$ and height $5$. Find the area.', answer: ['20'], steps: ['$A = \\tfrac{1}{2}(8)(5) = 20$'] },
      { q: 'A cylinder has radius $3$ and height $10$. Volume in terms of π?', answer: ['90π', '90pi'], steps: ['$V = \\pi r^2 h = \\pi(9)(10) = 90\\pi$'] },
      { q: 'A sphere has radius $3$. Volume in terms of π?', answer: ['36π', '36pi'], steps: ['$V = \\tfrac{4}{3}\\pi(3)^3 = \\tfrac{4}{3}\\pi(27) = 36\\pi$'] },
      { q: 'A cube has side $4$. Volume?', answer: ['64'], steps: ['$V = 4^3 = 64$'] }
    ]
  },
  {
    id: 'geo-similar',
    topic: 'geometry',
    level: 'intermediate',
    title: 'Similarity & Congruence',
    summary: 'When shapes are the "same" vs. proportional.',
    sections: [
      {
        heading: 'Congruence vs. similarity',
        body: 'Two figures are **congruent** if they have the same shape **and** the same size — one can be slid, rotated, or flipped onto the other exactly.\n\nTwo figures are **similar** if they have the same shape, but possibly different sizes — one is a scaled copy of the other. Corresponding angles are equal, and corresponding sides are in a fixed ratio.'
      },
      {
        heading: 'Triangle congruence rules',
        body: 'Two triangles are congruent if you can match:\n\n- **SSS** — all three pairs of sides\n- **SAS** — two sides and the angle between them\n- **ASA** — two angles and the side between them\n- **AAS** — two angles and a non-included side\n- **RHS** — right angle, hypotenuse, and one other side (right triangles only)\n\nNotably, **SSA** isn\'t enough — that\'s the "ambiguous case."'
      },
      {
        heading: 'Triangle similarity rules',
        body: 'Two triangles are similar if any of these hold:\n\n- **AA** — two pairs of angles match (the third must match too, since angles sum to $180°$).\n- **SSS** ratio — all three side ratios are equal.\n- **SAS** ratio — two side ratios equal, and the angle between them is the same.'
      },
      {
        heading: 'Scaling: lengths, areas, volumes',
        body: 'If a figure is scaled by a linear factor $k$:\n\n- **Length** scales by $k$.\n- **Area** scales by $k^2$.\n- **Volume** scales by $k^3$.\n\nIf two similar shapes have side ratio $2:3$, their areas are in ratio $4:9$, and their volumes (if 3D) in ratio $8:27$.'
      }
    ],
    problems: [
      { q: 'Two similar triangles have side ratio $1:2$. A side in the small one is $4$. Corresponding side in the large one?', answer: ['8'], steps: ['Multiply by 2.', '$4 \\times 2 = 8$'] },
      { q: 'Triangle 1 has sides $3, 4, 5$. Triangle 2 has sides $6, 8, 10$. Are they similar? (yes/no)', answer: ['yes'], steps: ['All three ratios equal $2$.', 'Yes — by SSS similarity.'] },
      { q: 'Square A has side $2$, square B has side $6$. Side ratio (smallest to largest, e.g. 1:3)?', answer: ['1:3'], steps: ['$2:6$ simplifies.', '$1:3$'] },
      { q: 'Two similar shapes have area ratio $4:9$. What is the side ratio (e.g. 2:3)?', answer: ['2:3'], steps: ['Area scales as $k^2$.', '$\\sqrt{4}:\\sqrt{9} = 2:3$'] },
      { q: 'Two figures are congruent. Must they have the same area? (yes/no)', answer: ['yes'], steps: ['Congruent = identical in shape and size.', 'Same area.'] }
    ]
  },
  {
    id: 'geo-transforms',
    topic: 'geometry',
    level: 'intermediate',
    title: 'Transformations',
    summary: 'Translations, rotations, reflections, dilations.',
    sections: [
      {
        heading: 'Translation: a slide',
        body: 'A **translation** slides every point by the same amount. Specified by a vector $(a, b)$:\n\n$(x, y) \\to (x + a, y + b)$.\n\nTranslation preserves shape, size, and orientation. Just moves it.'
      },
      {
        heading: 'Reflection: a mirror',
        body: 'A **reflection** flips a figure across a line.\n\n- Across the **x-axis**: $(x, y) \\to (x, -y)$\n- Across the **y-axis**: $(x, y) \\to (-x, y)$\n- Across the line $y = x$: $(x, y) \\to (y, x)$\n\nReflection preserves shape and size but reverses orientation.'
      },
      {
        heading: 'Rotation: a turn',
        body: 'A **rotation** turns a figure by an angle around a fixed center. About the origin, counter-clockwise:\n\n- $90°$: $(x, y) \\to (-y, x)$\n- $180°$: $(x, y) \\to (-x, -y)$\n- $270°$: $(x, y) \\to (y, -x)$\n\nRotation preserves shape and size. The center stays fixed.'
      },
      {
        heading: 'Dilation: a scaling',
        body: 'A **dilation** (or enlargement) scales a figure from a center by a factor $k$. About the origin:\n\n$(x, y) \\to (kx, ky)$.\n\nIf $k > 1$, the figure grows. If $0 < k < 1$, it shrinks. If $k$ is negative, it also flips through the center.\n\nDilation preserves shape (keeps it similar) but **not** size.'
      }
    ],
    problems: [
      { q: 'Translate the point $(3, 4)$ by $(2, 1)$. New point? (Format: x,y)', answer: ['5,5', '(5,5)'], steps: ['Add the vector: $(3+2, 4+1)$', '$(5, 5)$'] },
      { q: 'Reflect $(4, 3)$ across the x-axis. New point? (Format: x,y)', answer: ['4,-3', '(4,-3)'], steps: ['$(x, y) \\to (x, -y)$', '$(4, -3)$'] },
      { q: 'Reflect $(5, 2)$ across the y-axis. New point? (Format: x,y)', answer: ['-5,2', '(-5,2)'], steps: ['$(x, y) \\to (-x, y)$', '$(-5, 2)$'] },
      { q: 'Dilate $(4, 6)$ by factor $2$ from the origin. New point? (Format: x,y)', answer: ['8,12', '(8,12)'], steps: ['$(x, y) \\to (2x, 2y)$', '$(8, 12)$'] },
      { q: 'Rotate $(1, 0)$ by $90°$ counter-clockwise about the origin. New point? (Format: x,y)', answer: ['0,1', '(0,1)'], steps: ['$(x, y) \\to (-y, x)$', '$(0, 1)$'] }
    ]
  },

  // ----- Coordinate Geometry -----
  {
    id: 'cg-distance',
    topic: 'coordgeo',
    level: 'intermediate',
    title: 'Distance & Midpoint',
    summary: 'Pythagoras applied to coordinates.',
    sections: [
      {
        heading: 'The distance formula',
        body: 'For any two points $(x_1, y_1)$ and $(x_2, y_2)$ on the plane:\n\n$$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$\n\nIt\'s the **Pythagorean theorem** with $\\Delta x$ and $\\Delta y$ as the two legs of a right triangle.\n\nExample: distance from $(0, 0)$ to $(3, 4)$ is $\\sqrt{9 + 16} = 5$.'
      },
      {
        heading: 'Why it\'s Pythagoras',
        body: 'Draw a right triangle with the two points as opposite vertices. The horizontal leg has length $|x_2 - x_1|$, the vertical leg $|y_2 - y_1|$, and the hypotenuse is the distance.\n\n$d^2 = \\Delta x^2 + \\Delta y^2$ — exactly Pythagoras. The distance formula is just that, with a square root.'
      },
      {
        heading: 'The midpoint formula',
        body: 'The midpoint of the segment from $(x_1, y_1)$ to $(x_2, y_2)$ is the point exactly halfway between them:\n\n$$M = \\left( \\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2} \\right)$$\n\nAverage the $x$\'s, average the $y$\'s. That\'s it.\n\nExample: midpoint of $(2, 4)$ and $(8, 10)$ is $\\left(\\frac{10}{2}, \\frac{14}{2}\\right) = (5, 7)$.'
      }
    ],
    problems: [
      { q: 'Distance from $(0, 0)$ to $(3, 4)$?', answer: ['5'], steps: ['$\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$'] },
      { q: 'Distance from $(1, 2)$ to $(4, 6)$?', answer: ['5'], steps: ['$\\Delta x = 3$, $\\Delta y = 4$.', '$\\sqrt{9 + 16} = 5$'] },
      { q: 'Midpoint of $(2, 4)$ and $(8, 10)$? (Format: x,y)', answer: ['5,7', '(5,7)'], steps: ['Average each coord.', '$(5, 7)$'] },
      { q: 'Midpoint of $(0, 0)$ and $(10, 4)$? (Format: x,y)', answer: ['5,2', '(5,2)'], steps: ['$(5, 2)$'] },
      { q: 'Distance from $(-1, 2)$ to $(2, -2)$?', answer: ['5'], steps: ['$\\Delta x = 3$, $\\Delta y = -4$.', '$\\sqrt{9 + 16} = 5$'] }
    ]
  },
  {
    id: 'cg-slope',
    topic: 'coordgeo',
    level: 'intermediate',
    title: 'Slope',
    summary: 'Rise over run — the steepness of a line.',
    sections: [
      {
        heading: 'What slope measures',
        body: 'The **slope** of a line tells you how much $y$ changes for each unit increase in $x$ — its rate of vertical change. Steeper lines have larger absolute slopes.\n\nA slope of $2$ means: every step right, the line goes 2 up. A slope of $-3$: every step right, 3 down.'
      },
      {
        heading: 'The formula',
        body: 'For two points $(x_1, y_1)$ and $(x_2, y_2)$ on a line:\n\n$$m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{\\text{rise}}{\\text{run}}$$\n\nThe order doesn\'t matter as long as you\'re consistent — if you start from the second point, just put $(y_1 - y_2)$ over $(x_1 - x_2)$.'
      },
      {
        heading: 'Special cases',
        body: 'A few worth memorizing:\n\n- **Horizontal line** (constant $y$): slope is $0$ — no rise.\n- **Vertical line** (constant $x$): slope is **undefined** — division by zero.\n- **Positive slope**: line tilts up going right.\n- **Negative slope**: line tilts down going right.\n\nYou can read off the slope of $y = mx + c$ directly: it\'s the coefficient $m$.'
      }
    ],
    problems: [
      { q: 'Slope between $(1, 2)$ and $(3, 8)$?', answer: ['3'], steps: ['$\\frac{8 - 2}{3 - 1} = \\frac{6}{2} = 3$'] },
      { q: 'Slope between $(-1, 5)$ and $(4, 5)$?', answer: ['0'], steps: ['Same $y$ — horizontal line.', 'Slope $= 0$.'] },
      { q: 'Slope between $(2, 3)$ and $(5, 9)$?', answer: ['2'], steps: ['$\\frac{9 - 3}{5 - 2} = \\frac{6}{3} = 2$'] },
      { q: 'Slope between $(0, 0)$ and $(4, -8)$?', answer: ['-2'], steps: ['$\\frac{-8 - 0}{4 - 0} = -2$'] },
      { q: 'What is the slope of $y = 2x + 7$?', answer: ['2'], steps: ['Coefficient of $x$.', '$m = 2$'] }
    ]
  },
  {
    id: 'cg-line-eq',
    topic: 'coordgeo',
    level: 'intermediate',
    title: 'Equation of a Line',
    summary: '$y = mx + c$ and the point-slope form.',
    sections: [
      {
        heading: 'Slope-intercept form',
        body: 'The most familiar form:\n\n$$y = mx + c$$\n\n$m$ is the **slope**; $c$ is the **y-intercept** (where the line crosses the y-axis).\n\nQuick to graph: plot $(0, c)$, then "rise $m$, run $1$" for the next point.'
      },
      {
        heading: 'Point-slope form',
        body: 'When you know one point $(x_1, y_1)$ and the slope $m$:\n\n$$y - y_1 = m(x - x_1)$$\n\nNo need to find the y-intercept first. Just plug in.\n\nExample: line through $(2, 3)$ with slope $4$: $y - 3 = 4(x - 2)$, which simplifies to $y = 4x - 5$.'
      },
      {
        heading: 'Two points → equation',
        body: 'Given two points, find the slope first, then use point-slope:\n\n$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$, then $y - y_1 = m(x - x_1)$.\n\nExample: through $(1, 2)$ and $(3, 8)$: $m = 3$. Then $y - 2 = 3(x - 1)$, so $y = 3x - 1$.'
      },
      {
        heading: 'Standard form',
        body: 'Sometimes lines appear as $Ax + By = C$. Convert to slope-intercept by solving for $y$.\n\n$2x + 3y = 6 \\Rightarrow y = -\\tfrac{2}{3}x + 2$.\n\nSlope: $-\\tfrac{2}{3}$. y-intercept: $2$.'
      }
    ],
    problems: [
      { q: 'Line with slope $2$ passing through $(0, 3)$. Equation (format: y=2x+3)?', answer: ['y=2x+3'], steps: ['$y$-intercept is $3$.', '$y = 2x + 3$'] },
      { q: 'Line with slope $3$ through $(1, 5)$. What is the y-intercept?', answer: ['2'], steps: ['$y - 5 = 3(x - 1) \\Rightarrow y = 3x + 2$.', 'Intercept: $2$.'] },
      { q: 'Slope of the line through $(1, 2)$ and $(3, 6)$?', answer: ['2'], steps: ['$\\frac{6 - 2}{3 - 1} = 2$'] },
      { q: 'What is the y-intercept of $y = -x + 4$?', answer: ['4'], steps: ['Constant term: $4$'] },
      { q: 'Line through $(0, 5)$ with slope $-2$. Equation (e.g. y=-2x+5)?', answer: ['y=-2x+5'], steps: ['Intercept $5$, slope $-2$.', '$y = -2x + 5$'] }
    ]
  },
  {
    id: 'cg-parallel',
    topic: 'coordgeo',
    level: 'alevel_pure',
    title: 'Parallel & Perpendicular Lines',
    summary: 'When slopes match, and when they multiply to $-1$.',
    sections: [
      {
        heading: 'Parallel: same slope',
        body: 'Two lines are **parallel** if and only if they have the same slope (and aren\'t the same line).\n\n$y = 2x + 1$ and $y = 2x - 7$ are parallel — both have slope $2$, just different y-intercepts.\n\nIf you\'re asked for "a line through $P$ parallel to line $L$," just copy $L$\'s slope and use point-slope.'
      },
      {
        heading: 'Perpendicular: negative reciprocals',
        body: 'Two non-vertical lines are **perpendicular** if and only if their slopes multiply to $-1$:\n\n$$m_1 \\cdot m_2 = -1$$\n\nEquivalently, the perpendicular slope is the **negative reciprocal**: flip and negate.\n\nExamples:\n\n- Perpendicular to slope $2$: $-\\tfrac{1}{2}$\n- Perpendicular to slope $-3$: $\\tfrac{1}{3}$\n- Perpendicular to slope $\\tfrac{4}{5}$: $-\\tfrac{5}{4}$'
      },
      {
        heading: 'Edge cases',
        body: 'A horizontal line (slope $0$) is perpendicular to a vertical line (undefined slope). The product trick fails because of the $0$, but they\'re still perpendicular geometrically.\n\nWhen slopes are negative reciprocals, the lines cross at a right angle — confirmed by the dot product of their direction vectors being zero.'
      }
    ],
    problems: [
      { q: 'Slope of a line parallel to $y = 3x + 1$?', answer: ['3'], steps: ['Same slope: $3$.'] },
      { q: 'Slope of a line perpendicular to $y = 2x + 5$? (Format: -1/2)', answer: ['-1/2'], steps: ['Negative reciprocal of $2$.', '$-\\tfrac{1}{2}$'] },
      { q: 'Slope of a line perpendicular to $y = 4x$? (Format: -1/4)', answer: ['-1/4'], steps: ['Negative reciprocal of $4$.'] },
      { q: 'Are $y = 2x + 1$ and $y = 2x + 7$ parallel? (yes/no)', answer: ['yes'], steps: ['Same slope, different intercept.'] },
      { q: 'Are $y = 3x$ and $y = -\\tfrac{x}{3}$ perpendicular? (yes/no)', answer: ['yes'], steps: ['Slopes: $3$ and $-\\tfrac{1}{3}$.', 'Product $= -1$. ✓'] }
    ]
  },
  {
    id: 'cg-circle',
    topic: 'coordgeo',
    level: 'alevel_pure',
    title: 'Equation of a Circle',
    summary: '$(x - a)^2 + (y - b)^2 = r^2$ — the circle in coordinates.',
    sections: [
      {
        heading: 'The standard form',
        body: 'A circle with center $(a, b)$ and radius $r$ has equation\n\n$$(x - a)^2 + (y - b)^2 = r^2$$\n\nWhy? A point $(x, y)$ is on the circle exactly when its distance from the center equals $r$ — and that\'s the distance formula squared.\n\nCenter $(0, 0)$, radius $5$: $x^2 + y^2 = 25$.'
      },
      {
        heading: 'Reading off center and radius',
        body: 'Given $(x - 2)^2 + (y + 3)^2 = 16$:\n\n- Center: $(2, -3)$ — the values that make each squared term zero.\n- Radius: $\\sqrt{16} = 4$ — the right side is $r^2$, so take the square root.\n\nWatch the signs: $(y + 3)^2$ is $(y - (-3))^2$, so the y-coordinate of the center is $-3$, not $+3$.'
      },
      {
        heading: 'From general form: completing the square',
        body: 'A circle might appear as $x^2 + y^2 + Dx + Ey + F = 0$. To find center/radius, **complete the square** in $x$ and $y$ separately.\n\nExample: $x^2 + y^2 - 4x + 6y - 12 = 0$.\n\nGroup: $(x^2 - 4x) + (y^2 + 6y) = 12$.\n\nComplete: $(x - 2)^2 - 4 + (y + 3)^2 - 9 = 12$.\n\nSimplify: $(x - 2)^2 + (y + 3)^2 = 25$.\n\nCenter $(2, -3)$, radius $5$.'
      },
      {
        heading: 'Lines and circles',
        body: 'To find where a line meets a circle, substitute the line equation into the circle equation. The result is a quadratic in one variable.\n\n- Two real solutions → line crosses the circle (chord).\n- One repeated solution → line is **tangent**.\n- No real solutions → line misses the circle.\n\nThe discriminant tells you which case you\'re in.'
      }
    ],
    problems: [
      { q: 'Center of $(x - 2)^2 + (y + 3)^2 = 16$? (Format: x,y)', answer: ['2,-3', '(2,-3)'], steps: ['$(x - a)^2 + (y - b)^2 = r^2$', 'Center: $(2, -3)$.'] },
      { q: 'Same circle. Radius?', answer: ['4'], steps: ['$\\sqrt{16} = 4$'] },
      { q: 'Equation of a circle with center $(0, 0)$ and radius $5$? (Format: x^2+y^2=25)', answer: ['x^2+y^2=25', 'x²+y²=25'], steps: ['$(x-0)^2 + (y-0)^2 = 25$', '$x^2 + y^2 = 25$'] },
      { q: 'Center of $x^2 + y^2 = 9$? (Format: 0,0)', answer: ['0,0', '(0,0)'], steps: ['No shifts → center at origin.'] },
      { q: 'Radius of $(x + 1)^2 + (y - 2)^2 = 49$?', answer: ['7'], steps: ['$\\sqrt{49} = 7$'] }
    ]
  },

  // ----- Trigonometry -----
  { id: 'trig-soh',          topic: 'trigonometry', level: 'intermediate',   title: 'Right Triangles (SOHCAHTOA)', summary: 'sin, cos, tan as ratios of triangle sides.', status: 'coming' },
  { id: 'trig-radians',      topic: 'trigonometry', level: 'alevel_pure',    title: 'Circular Measure (Radians)',  summary: 'Measuring angles by arc length, not degrees.', status: 'coming' },
  { id: 'trig-arc-sector',   topic: 'trigonometry', level: 'alevel_pure',    title: 'Arc Length & Sector Area',    summary: '$s = r\\theta$ and $A = \\tfrac12 r^2\\theta$.',  status: 'coming' },
  { id: 'trig-unit',         topic: 'trigonometry', level: 'alevel_pure',    title: 'The Unit Circle',             summary: 'sin and cos of every key angle, no memorizing.', status: 'coming' },
  { id: 'trig-graphs',       topic: 'trigonometry', level: 'alevel_pure',    title: 'Graphs of sin, cos, tan',     summary: 'Amplitude, period, phase shift.',              status: 'coming' },
  { id: 'trig-id',           topic: 'trigonometry', level: 'alevel_pure',    title: 'Pythagorean Identities',      summary: '$\\sin^2 + \\cos^2 = 1$ and friends.',           status: 'coming' },
  { id: 'trig-solving',      topic: 'trigonometry', level: 'alevel_pure',    title: 'Solving Trig Equations',      summary: 'Finding all angles that satisfy an equation.',  status: 'coming' },
  { id: 'trig-double',       topic: 'trigonometry', level: 'alevel_further', title: 'Double-Angle Formulas',       summary: '$\\sin 2x$, $\\cos 2x$, $\\tan 2x$.',           status: 'coming' },
  { id: 'trig-r',            topic: 'trigonometry', level: 'alevel_further', title: 'R Form: $a\\sin x + b\\cos x$', summary: 'Combining sin and cos into a single sinusoid.', status: 'coming' },
  { id: 'trig-laws',         topic: 'trigonometry', level: 'alevel_pure',    title: 'Law of Sines & Cosines',      summary: 'Solve triangles that aren\'t right-angled.',     status: 'coming' },

  // ----- Logs, Series & Complex -----
  { id: 'pre-logs',          topic: 'precalc', level: 'alevel_pure',    title: 'Logarithms',                summary: 'The inverse of exponentials. Log rules and change of base.', status: 'coming' },
  { id: 'pre-exp',           topic: 'precalc', level: 'alevel_pure',    title: 'Exponential Functions',     summary: 'Growth and decay — populations, interest, half-life.', status: 'coming' },
  { id: 'pre-e',             topic: 'precalc', level: 'alevel_pure',    title: 'The Number $e$ and $\\ln$', summary: 'The natural exponential and its inverse.',     status: 'coming' },
  { id: 'pre-seq',           topic: 'precalc', level: 'alevel_pure',    title: 'Sequences',                  summary: 'Arithmetic and geometric sequences.',          status: 'coming' },
  { id: 'pre-series',        topic: 'precalc', level: 'alevel_pure',    title: 'Series & Sums',              summary: 'Sum to $n$ terms, sum to infinity for geometric.', status: 'coming' },
  { id: 'pre-binomial-ser',  topic: 'precalc', level: 'alevel_further', title: 'Binomial Series for $(1+x)^n$', summary: 'When $n$ is fractional or negative.',       status: 'coming' },
  { id: 'pre-complex',       topic: 'precalc', level: 'alevel_further', title: 'Complex Numbers',            summary: 'The imaginary unit $i$ and arithmetic with complex numbers.', status: 'coming' },
  { id: 'pre-argand',        topic: 'precalc', level: 'alevel_further', title: 'The Argand Diagram',         summary: 'Complex numbers as points in a plane.',         status: 'coming' },
  { id: 'pre-polar',         topic: 'precalc', level: 'alevel_further', title: 'Polar Form & De Moivre',     summary: '$r e^{i\\theta}$ and powers/roots of complex numbers.', status: 'coming' },
  { id: 'pre-rational',      topic: 'precalc', level: 'alevel_further', title: 'Rational Functions',         summary: 'Functions built from ratios — asymptotes and holes.', status: 'coming' },

  // ----- Probability & Statistics -----
  { id: 'prob-basic',     topic: 'probability', level: 'intermediate', title: 'Basic Probability',           summary: 'P(A), complement, independent vs. dependent events.', status: 'coming' },
  { id: 'prob-cond',      topic: 'probability', level: 'alevel_pure',  title: 'Conditional Probability',     summary: '$P(A|B)$ and Bayes\' theorem.',                       status: 'coming' },
  { id: 'prob-combos',    topic: 'probability', level: 'intermediate', title: 'Combinations & Permutations', summary: 'How many ways can you choose or arrange items?',     status: 'coming' },
  { id: 'stat-center',    topic: 'probability', level: 'intermediate', title: 'Mean, Median, Mode',          summary: 'Measures of center and when each one matters.',      status: 'coming' },
  { id: 'stat-spread',    topic: 'probability', level: 'intermediate', title: 'Variance & Std Deviation',    summary: 'How spread out is the data?',                        status: 'coming' },
  { id: 'stat-binomial',  topic: 'probability', level: 'alevel_pure',  title: 'Binomial Distribution',       summary: 'Counting successes in $n$ trials.',                  status: 'coming' },
  { id: 'stat-normal',    topic: 'probability', level: 'alevel_pure',  title: 'Normal Distribution',         summary: 'The bell curve and the 68–95–99.7 rule.',            status: 'coming' },
  { id: 'stat-hypothesis', topic: 'probability', level: 'university',  title: 'Hypothesis Testing',          summary: 'Null vs. alternative; significance levels; p-values.', status: 'coming' },
  { id: 'stat-regression', topic: 'probability', level: 'university',  title: 'Linear Regression',           summary: 'Lines of best fit and correlation.',                  status: 'coming' },

  // ----- Calculus (Pure 1 level) -----
  { id: 'calc-limits',    topic: 'calculus', level: 'alevel_pure', title: 'Limits',                summary: 'What a function approaches, even when it can\'t "get there."', status: 'coming' },
  { id: 'calc-deriv',     topic: 'calculus', level: 'alevel_pure', title: 'Derivatives — Power Rule', summary: 'The instantaneous rate of change.',                    status: 'coming' },
  { id: 'calc-tangent',   topic: 'calculus', level: 'alevel_pure', title: 'Tangents & Normals',    summary: 'Equations of lines that touch a curve.',                  status: 'coming' },
  { id: 'calc-stationary',topic: 'calculus', level: 'alevel_pure', title: 'Stationary Points',     summary: 'Maxima, minima, points of inflection.',                  status: 'coming' },
  { id: 'calc-integral',  topic: 'calculus', level: 'alevel_pure', title: 'Indefinite Integration', summary: 'Antiderivatives — reversing differentiation.',           status: 'coming' },
  { id: 'calc-defint',    topic: 'calculus', level: 'alevel_pure', title: 'Definite Integrals & Area', summary: 'Areas under curves between two limits.',              status: 'coming' },
  { id: 'calc-ftc',       topic: 'calculus', level: 'alevel_pure', title: 'Fundamental Theorem',   summary: 'The deep link between derivatives and integrals.',         status: 'coming' },

  // ----- Further Calculus (Pure 2/3 level) -----
  { id: 'fc-chain',       topic: 'furthercalc', level: 'alevel_further', title: 'Chain Rule',                  summary: 'Differentiating composite functions.',     status: 'coming' },
  { id: 'fc-product',     topic: 'furthercalc', level: 'alevel_further', title: 'Product & Quotient Rules',    summary: 'Differentiating $uv$ and $u/v$.',         status: 'coming' },
  { id: 'fc-implicit',    topic: 'furthercalc', level: 'alevel_further', title: 'Implicit Differentiation',    summary: 'Differentiating equations not solved for $y$.', status: 'coming' },
  { id: 'fc-parametric',  topic: 'furthercalc', level: 'alevel_further', title: 'Parametric Differentiation',  summary: 'When $x$ and $y$ are both functions of $t$.', status: 'coming' },
  { id: 'fc-trig-deriv',  topic: 'furthercalc', level: 'alevel_further', title: 'Differentiating Trig & Exp',  summary: '$\\frac{d}{dx}\\sin x$, $\\frac{d}{dx} e^x$, $\\frac{d}{dx}\\ln x$.', status: 'coming' },
  { id: 'fc-int-sub',     topic: 'furthercalc', level: 'alevel_further', title: 'Integration by Substitution', summary: 'Reverse chain rule.',                      status: 'coming' },
  { id: 'fc-int-parts',   topic: 'furthercalc', level: 'alevel_further', title: 'Integration by Parts',        summary: 'Reverse product rule: $\\int u\\,dv = uv - \\int v\\,du$.', status: 'coming' },
  { id: 'fc-int-pf',      topic: 'furthercalc', level: 'alevel_further', title: 'Integrating with Partial Fractions', summary: 'Splitting then integrating.',          status: 'coming' },
  { id: 'fc-volumes',     topic: 'furthercalc', level: 'alevel_further', title: 'Volumes of Revolution',       summary: 'Spinning a curve around an axis.',         status: 'coming' },
  { id: 'fc-improper',    topic: 'furthercalc', level: 'university',     title: 'Improper Integrals',          summary: 'Integrals with infinite limits or asymptotes.', status: 'coming' },

  // ----- Differential Equations (in furthercalc) -----
  { id: 'fc-ode-intro',   topic: 'furthercalc', level: 'alevel_further', title: 'Differential Equations: Intro', summary: 'What an ODE is, what its solutions look like.', status: 'coming' },
  { id: 'fc-ode-sep',     topic: 'furthercalc', level: 'alevel_further', title: 'Separable ODEs',                summary: 'Get all $y$\'s on one side, all $x$\'s on the other.', status: 'coming' },
  { id: 'fc-ode-linear',  topic: 'furthercalc', level: 'university',     title: 'First-Order Linear ODEs',       summary: 'Integrating factors.',                            status: 'coming' },
  { id: 'fc-ode-second',  topic: 'furthercalc', level: 'university',     title: 'Second-Order ODEs',             summary: 'Homogeneous and inhomogeneous, characteristic eq.', status: 'coming' },

  // ----- Vectors & Linear Algebra -----
  { id: 'lin-vectors-2d', topic: 'linalg', level: 'alevel_pure',    title: 'Vectors in 2D',               summary: 'Magnitude, direction, addition, scalar multiplication.', status: 'coming' },
  { id: 'lin-vectors-3d', topic: 'linalg', level: 'alevel_further', title: 'Vectors in 3D',               summary: 'Three components — $\\mathbf{i}$, $\\mathbf{j}$, $\\mathbf{k}$.', status: 'coming' },
  { id: 'lin-dot',        topic: 'linalg', level: 'alevel_pure',    title: 'Dot Product',                 summary: 'Measuring the angle between two vectors.',          status: 'coming' },
  { id: 'lin-cross',      topic: 'linalg', level: 'university',     title: 'Cross Product',               summary: 'A vector perpendicular to two others.',             status: 'coming' },
  { id: 'lin-line-eq',    topic: 'linalg', level: 'alevel_further', title: 'Vector Equation of a Line',   summary: '$\\mathbf{r} = \\mathbf{a} + t\\mathbf{d}$.',       status: 'coming' },
  { id: 'lin-plane-eq',   topic: 'linalg', level: 'alevel_further', title: 'Vector Equation of a Plane',  summary: 'Normal vector form and parametric form.',           status: 'coming' },
  { id: 'lin-matrices',   topic: 'linalg', level: 'university',     title: 'Matrices',                    summary: 'Grids of numbers — addition, multiplication.',      status: 'coming' },
  { id: 'lin-det',        topic: 'linalg', level: 'university',     title: 'Determinants',                summary: 'A single number that captures a matrix\'s "size."', status: 'coming' },
  { id: 'lin-inverse',    topic: 'linalg', level: 'university',     title: 'Matrix Inverses',             summary: 'When and how to undo a matrix.',                    status: 'coming' },
  { id: 'lin-eigen',      topic: 'linalg', level: 'university',     title: 'Eigenvalues & Eigenvectors',  summary: 'Vectors that don\'t change direction under $A$.',   status: 'coming' },

  // ----- Numerical Methods -----
  { id: 'num-sign',       topic: 'numerical', level: 'alevel_further', title: 'Sign-Change & Bisection',   summary: 'Locating roots by interval halving.',         status: 'coming' },
  { id: 'num-iter',       topic: 'numerical', level: 'alevel_further', title: 'Iterative Methods',         summary: 'Fixed-point iteration $x_{n+1} = g(x_n)$.',  status: 'coming' },
  { id: 'num-newton',     topic: 'numerical', level: 'alevel_further', title: 'Newton-Raphson Method',     summary: 'Root-finding using tangent lines.',           status: 'coming' },
  { id: 'num-trapezium',  topic: 'numerical', level: 'alevel_further', title: 'Trapezium Rule',            summary: 'Approximating area under a curve.',           status: 'coming' },
  { id: 'num-simpson',    topic: 'numerical', level: 'university',     title: 'Simpson\'s Rule',           summary: 'Better than trapezium — quadratic chunks.',   status: 'coming' },

  // ----- Discrete Math -----
  { id: 'disc-logic',     topic: 'discrete', level: 'intermediate', title: 'Logic & Truth Tables',  summary: 'AND, OR, NOT, implication.',                       status: 'coming' },
  { id: 'disc-sets',      topic: 'discrete', level: 'intermediate', title: 'Sets',                  summary: 'Union, intersection, complement, Venn diagrams.',  status: 'coming' },
  { id: 'disc-counting',  topic: 'discrete', level: 'intermediate', title: 'Counting Principles',   summary: 'Multiplication principle, permutations revisited.', status: 'coming' },
  { id: 'disc-induction', topic: 'discrete', level: 'university',   title: 'Mathematical Induction', summary: 'Proving statements for all positive integers.',   status: 'coming' },
  { id: 'disc-graphs',    topic: 'discrete', level: 'university',   title: 'Graph Theory',          summary: 'Nodes, edges, paths, and cycles.',                 status: 'coming' },
  { id: 'disc-algos',     topic: 'discrete', level: 'university',   title: 'Algorithms on Graphs',  summary: 'Shortest paths, spanning trees, traversals.',     status: 'coming' },

  // ----- Number Theory -----
  { id: 'nt-primes',      topic: 'numtheory', level: 'foundation',   title: 'Primes',             summary: 'What makes a number "atomic."',                    status: 'coming' },
  { id: 'nt-gcd',         topic: 'numtheory', level: 'foundation',   title: 'GCD & LCM',          summary: 'Greatest common divisor, least common multiple.',  status: 'coming' },
  { id: 'nt-divis',       topic: 'numtheory', level: 'foundation',   title: 'Divisibility Rules', summary: 'Quick tests for 2, 3, 5, 9, 11 and beyond.',       status: 'coming' },
  { id: 'nt-mod',         topic: 'numtheory', level: 'intermediate', title: 'Modular Arithmetic', summary: 'Clock math — what\'s left after dividing.',        status: 'coming' },
  { id: 'nt-fermat',      topic: 'numtheory', level: 'university',   title: 'Fermat\'s Little Theorem', summary: '$a^{p-1} \\equiv 1 \\pmod p$ for prime $p$.', status: 'coming' },
  { id: 'nt-euler',       topic: 'numtheory', level: 'university',   title: 'Euler\'s Totient Function', summary: '$\\varphi(n)$ — how many numbers are coprime to $n$.', status: 'coming' },

  // ----- University extensions -----
  { id: 'uni-multivar-partial', topic: 'multivar', level: 'university', title: 'Partial Derivatives',     summary: 'Differentiating with multiple variables.',         status: 'coming' },
  { id: 'uni-multivar-double',  topic: 'multivar', level: 'university', title: 'Double Integrals',         summary: 'Volume under a surface.',                          status: 'coming' },
  { id: 'uni-multivar-grad',    topic: 'multivar', level: 'university', title: 'Gradient, Div, Curl',      summary: 'Vector calculus operators.',                       status: 'coming' },
  { id: 'uni-analysis-eps',     topic: 'analysis', level: 'university', title: 'Rigorous Limits (ε-δ)',     summary: 'The formal definition of a limit.',               status: 'coming' },
  { id: 'uni-analysis-cont',    topic: 'analysis', level: 'university', title: 'Continuity & Convergence',  summary: 'When sequences and functions behave well.',       status: 'coming' },
  { id: 'uni-analysis-series',  topic: 'analysis', level: 'university', title: 'Convergence Tests',         summary: 'Ratio, root, comparison, integral tests.',        status: 'coming' }
];

// Hand-curated all-levels master guides per *lesson*. Keyed by lesson id.
// When present, the lesson's "Learn everything" section shows this instantly — no AI key needed.
window.LESSON_MASTERS = {
  fractions: `Fractions are *parts of a whole*. That simple idea unlocks an enormous amount of mathematics — once you can think in fractions, **ratios, proportions, rational numbers, partial decompositions, and even continued fractions** all fall into place.

## Level 1 — Foundation

**What a fraction is.** A fraction $\\frac{a}{b}$ represents $a$ equal pieces of a whole divided into $b$ equal parts. The top is the **numerator**, the bottom is the **denominator**. $\\frac{3}{4}$ means "three parts out of four equal pieces."

The denominator *names the size* of each piece; the numerator *counts how many* we have.

**Equivalent fractions.** Multiply both top and bottom by the same number — you get an equivalent fraction. $\\frac{1}{2} = \\frac{2}{4} = \\frac{5}{10}$. Same amount, different denominations.

**Simplest form.** A fraction is in simplest form when its numerator and denominator share no common factor greater than 1. Divide top and bottom by their GCD to simplify: $\\frac{8}{12} \\to \\frac{2}{3}$ (divided by 4).

**The four operations.**

- *Add or subtract* — need a common denominator first.
  $$\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$$
- *Multiply* — straight across, top × top and bottom × bottom.
  $$\\frac{2}{3} \\times \\frac{4}{5} = \\frac{8}{15}$$
- *Divide* — multiply by the reciprocal (flip the second fraction).
  $$\\frac{2}{3} \\div \\frac{4}{5} = \\frac{2}{3} \\times \\frac{5}{4} = \\frac{10}{12} = \\frac{5}{6}$$

**Mixed numbers and improper fractions.** $1\\frac{3}{4}$ (mixed) is the same as $\\frac{7}{4}$ (improper). Convert mixed → improper: $1 \\times 4 + 3 = 7$, keeping the denominator. Reverse: divide and read off quotient + remainder.

*Practice:*
- $\\frac{1}{4} + \\frac{1}{2} = \\frac{3}{4}$
- $\\frac{2}{3} \\times \\frac{9}{10} = \\frac{18}{30} = \\frac{3}{5}$
- Simplify $\\frac{15}{20}$ → $\\frac{3}{4}$.

## Level 2 — Intermediate

**Fractions of quantities.** "$\\frac{2}{3}$ of 30" means multiply: $\\frac{2}{3} \\times 30 = 20$. "$\\frac{3}{8}$ of an hour" is $\\frac{3}{8} \\times 60 = 22.5$ minutes.

**Fraction ↔ Decimal ↔ Percent.** Three names for the same idea.
$$\\frac{3}{8} = 0.375 = 37.5\\%$$
To convert fraction → decimal: divide top by bottom. Decimal → percent: multiply by 100.

**Ratios and proportion.** A ratio $a : b$ is essentially $\\frac{a}{b}$, but written to compare two parts of a whole. If a recipe uses flour and sugar in ratio $2 : 3$, the flour fraction of the total is $\\frac{2}{5}$.

**Cross multiplication.** $\\frac{a}{b} = \\frac{c}{d} \\iff ad = bc$. Everywhere — solving proportions, scaling, dimensional analysis, similar triangles.

**Compound fractions.** A fraction whose numerator or denominator is itself a fraction. Resolve via division.
$$\\frac{\\;\\frac{2}{3}\\;}{\\;\\frac{4}{5}\\;} = \\frac{2}{3} \\div \\frac{4}{5} = \\frac{5}{6}$$

*Practice:*
- $\\frac{5}{6}$ of \\$240 — *answer: \\$200.*
- Convert $\\frac{7}{8}$ to a percent — *87.5%.*
- A bag has red and blue marbles in ratio $3:5$. What fraction is red? — *$\\frac{3}{8}$.*

## Level 3 — A-Level Pure (pre-university)

**Algebraic fractions.** Fractions with variables. Add and subtract the same way: common denominator.
$$\\frac{1}{x} + \\frac{1}{y} = \\frac{y + x}{xy}$$

Multiply and divide as with numbers, just keeping the variables.

**Simplifying.** Factor top and bottom; cancel only common *factors* — never cancel terms inside a sum.
$$\\frac{x^2 - 9}{x^2 - 5x + 6} = \\frac{(x-3)(x+3)}{(x-2)(x-3)} = \\frac{x+3}{x-2}$$
(valid for $x \\neq 3$, since we cancelled that factor.)

**Rational equations.** Equations with fractions of variables. Example: $\\frac{1}{x} + \\frac{1}{x-2} = \\frac{3}{4}$.

1. Multiply both sides by the common denominator $4x(x-2)$.
2. Solve the resulting polynomial equation.
3. Check for **extraneous** solutions — values that make any denominator zero are not valid.

**Recurring decimals → fractions.** Let $x = 0.\\overline{45}$. Then $100x = 45.\\overline{45}$, so $99x = 45$, giving $x = \\frac{45}{99} = \\frac{5}{11}$. Every repeating decimal is rational, and this trick converts it.

*Practice:*
- Simplify $\\dfrac{x^2 - 1}{x^2 + 2x + 1}$ — *answer: $\\dfrac{x-1}{x+1}$.*
- Express $0.\\overline{6}$ as a fraction — *$\\frac{2}{3}$.*

## Level 4 — A-Level Further / Advanced

**Partial fractions.** The reverse of adding — split a single fraction into a sum of simpler ones. Indispensable for integration and series expansions.

For distinct linear factors:
$$\\frac{1}{(x-1)(x-2)} = \\frac{A}{x-1} + \\frac{B}{x-2}$$
Multiply through by $(x-1)(x-2)$, then substitute $x = 1$ and $x = 2$ to peel off $A$ and $B$. Here: $A = -1$, $B = 1$.

For repeated linear factors:
$$\\frac{P(x)}{(x-a)^2(x-b)} = \\frac{A}{x-a} + \\frac{B}{(x-a)^2} + \\frac{C}{x-b}$$

For irreducible quadratic factors, the numerator is *linear*:
$$\\frac{P(x)}{(x^2+1)(x-c)} = \\frac{Ax+B}{x^2+1} + \\frac{C}{x-c}$$

**Generating functions.** Sequences encoded as formal power series. Rational generating functions decompose via partial fractions to reveal closed-form expressions for sequences.

The Fibonacci numbers come from
$$\\frac{x}{1 - x - x^2}$$
Partial-fractioning this yields Binet's formula: $F_n = \\dfrac{\\phi^n - \\psi^n}{\\sqrt{5}}$ where $\\phi = \\frac{1+\\sqrt{5}}{2}$ and $\\psi = \\frac{1-\\sqrt{5}}{2}$.

**Fractional indices.** $a^{1/n} = \\sqrt[n]{a}$. Combine with the other index laws — $a^{2/3} = \\sqrt[3]{a^2}$, $a^{-1/2} = \\frac{1}{\\sqrt{a}}$.

**Binomial series for $(1+x)^n$ when $n$ is fractional.** Converges for $|x| < 1$. Used to approximate $\\sqrt{1+x}, \\frac{1}{1+x}, \\sqrt[3]{1+x}$, and more.

*Practice:*
- $\\dfrac{1}{(x-1)(x-2)} = \\dfrac{A}{x-1} + \\dfrac{B}{x-2}$ — find $A$ and $B$. *Answer: $A=-1, B=1$.*
- Expand $(1+x)^{1/2}$ to three terms — *$1 + \\tfrac{1}{2}x - \\tfrac{1}{8}x^2$.*

## Level 5 — University and beyond

**Continued fractions.** Every real number has a unique representation as
$$a_0 + \\cfrac{1}{a_1 + \\cfrac{1}{a_2 + \\cfrac{1}{a_3 + \\cdots}}}$$
where the $a_i$ are positive integers (except possibly $a_0$). $\\sqrt{2} = [1; 2, 2, 2, \\ldots]$. Continued fractions give the **best rational approximations** to irrationals — far more efficient than decimal expansion.

**Stern–Brocot tree.** A way to enumerate every positive rational *exactly once* in lowest terms. Generated by **mediants**: $\\frac{a}{b}$ and $\\frac{c}{d}$ produce $\\frac{a+c}{b+d}$.

**Formal power series.** Algebra over the field of fractions of a polynomial ring. The field of formal Laurent series in $x$ is a kind of "calculus without limits."

**$p$-adic fractions.** A totally different way to measure how "close" two rationals are — based on divisibility by a prime $p$. The completion gives the **$p$-adic numbers** ($\\mathbb{Q}_p$), critical in number theory, cryptography, and modern arithmetic geometry.

**The rationals as a field.** $\\mathbb{Q}$ is the smallest field containing $\\mathbb{Z}$. Every nonzero fraction $\\frac{a}{b}$ has a multiplicative inverse $\\frac{b}{a}$. This is the prototype for what a field *is*. Galois theory ultimately studies *extensions* of $\\mathbb{Q}$ formed by adjoining roots like $\\sqrt{2}$ or $i$.

## How to actually learn this

**Day 1–2 — Concept.** Draw pie charts. Make $\\frac{1}{2}$, $\\frac{1}{3}$, $\\frac{1}{4}$, $\\frac{2}{3}$, $\\frac{3}{4}$ *visual* in your head, not just symbols. Use the in-app **fraction pie widget** in this lesson.

**Day 3–4 — Operations.** All four operations to fluency. No calculator. Drill 30 fraction problems a day for a week.

**Day 5 — Conversions.** Fraction ↔ decimal ↔ percent until automatic. Try the Times Table Sprint for related mental math.

**Week 2 — Algebraic fractions.** Add, simplify, solve rational equations. Get used to factoring before cancelling. Always check for $x$-values that make a denominator zero.

**Week 3 — Partial fractions.** Reverse the add: split a rational expression, find $A$, $B$ (and $C$ if repeated), verify by recombining. This is the integration prep you'll thank yourself for.

**Week 4 — Continued fractions.** Compute the continued fractions of $\\frac{22}{7}$, $\\sqrt{2}$, and the golden ratio $\\phi$ by hand. Read about *convergents*.

**Daily anchor:** the in-app **Fraction Pie** widget (top of this lesson). Slide the numerator and denominator until the fractional value snaps into your head before you even read the label.`
};

// Hand-curated all-levels master guides per topic. Used by Path's "Master all levels" button.
// If a topic is here, it loads instantly (no AI key needed). Otherwise the button falls back to AI generation.
window.TOPIC_MASTERS = {
  arithmetic: `Mathematics begins here. Arithmetic is the toolkit for *quantities* — combining, comparing, and converting numbers. Master it, and everything that follows runs more smoothly.

## Level 1 — Foundation

**Four operations.** Addition, subtraction, multiplication, division. Practice until they're automatic on small numbers. Memorize multiplication tables 1×1 through 12×12 — they save time in every calculation you'll ever do.

**Fractions.** $\\frac{a}{b}$ means "$a$ parts out of $b$ equal pieces." Add or subtract by getting a common denominator. Multiply straight across. Divide by flipping the second and multiplying. Always simplify by dividing top and bottom by their greatest common factor.

**Decimals and percentages.** Decimals are fractions with denominators $10, 100, 1000, \\dots$. Percentages are fractions out of $100$. To find $p\\%$ of $x$: compute $\\frac{p}{100} \\cdot x$.

**Order of operations (PEMDAS).** Parentheses → Exponents → Multiplication/Division (L→R) → Addition/Subtraction (L→R). Without this convention, expressions are ambiguous.

**Negatives.** Live left of zero. Same signs multiply to positive; different signs to negative. Subtracting a negative is the same as adding.

**Powers and roots.** $a^n$ is $a$ multiplied by itself $n$ times. $\\sqrt{x}$ undoes squaring. Key rules: $a^m \\cdot a^n = a^{m+n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$.

*Quick practice:* $\\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4}$. $30\\%$ of $80 = 24$. $(-2)(-3) + 6 \\div (-2) = 3$.

## Level 2 — Intermediate

**Mental shortcuts.** $25\\%$ of $X$ is $X/4$. $10\\%$ is just shifting the decimal. To multiply by $11$: add adjacent digits. Divisibility by $3$: digit sum divisible by $3$.

**Estimation.** Round to friendly numbers and adjust. $497 \\times 19 \\approx 500 \\times 20 = 10{,}000$ (actual: $9{,}443$). Estimation catches calculation errors before they grow.

**Ratios and rates.** A ratio $a:b$ compares two quantities. Rates have different units (km/h, $/kg). Equivalent ratios scale by the same factor on both sides.

**Compound percentages.** "Increases by $20\\%$" means $\\cdot 1.20$. Two consecutive $10\\%$ increases give $1.10 \\cdot 1.10 = 1.21$, *not* $1.20$. Percentages don't add when stacked.

**Scientific notation.** $4 \\times 10^3 = 4000$. To multiply: multiply mantissas, add exponents. $(2 \\times 10^3)(3 \\times 10^4) = 6 \\times 10^7$.

## Level 3 — A-Level Pure (pre-university)

**Surds.** Irrational roots like $\\sqrt{2}, \\sqrt{3}, \\sqrt{5}$. Simplify by pulling out squares: $\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}$. Rationalize denominators by multiplying by the conjugate: $\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$.

**Indices revisited.** $a^{-n} = \\frac{1}{a^n}$. Fractional indices: $a^{1/n} = \\sqrt[n]{a}$, $a^{m/n} = \\sqrt[n]{a^m}$. So $8^{2/3} = \\sqrt[3]{64} = 4$.

**Recurring decimals → fractions.** Let $x = 0.\\overline{3}$. Then $10x = 3.\\overline{3}$, so $9x = 3$, giving $x = \\frac{1}{3}$. Same trick converts any repeating decimal.

**Logarithms (preview).** $\\log_a b$ is the exponent that raises $a$ to $b$. Inverse of exponentiation. Full treatment in the Precalculus chapter.

## Level 4 — A-Level Further / Advanced

**Modular arithmetic.** "Clock math": $a \\equiv b \\pmod{n}$ means $n$ divides $a - b$. So $17 \\equiv 5 \\pmod{12}$. Used in cryptography, hashing, scheduling.

**GCD via the Euclidean algorithm.** $\\gcd(a, b) = \\gcd(b, a \\bmod b)$, ending at $\\gcd(x, 0) = x$. Example: $\\gcd(48, 18) \\to \\gcd(18, 12) \\to \\gcd(12, 6) \\to \\gcd(6, 0) = 6$.

**Sequences and partial sums.** Arithmetic series: $\\sum_{k=1}^n k = \\frac{n(n+1)}{2}$. Geometric: $\\sum_{k=0}^{n-1} a r^k = a \\frac{1 - r^n}{1 - r}$. Both come up in finance, computer science, physics.

## Level 5 — University and beyond

Pure arithmetic at university level branches into:

- **Number theory** — primes, modular forms, the Riemann hypothesis. PhD-level questions about integers.
- **Real analysis** — rigorous foundation for decimals, limits, infinite series. The reals $\\mathbb{R}$ built from the rationals via Dedekind cuts or Cauchy sequences.

Side paths: **$p$-adic numbers** (a different completion of $\\mathbb{Q}$), **Diophantine equations** (integer solutions of polynomials — Fermat's Last Theorem), **algebraic vs. transcendental numbers** (almost every real number is transcendental).

## How to actually learn this

**Week 1 — Foundations.** Drill multiplication tables. Fraction arithmetic until automatic. Tricky PEMDAS expressions every day.

**Week 2 — Decimals & percentages.** Real-world percent problems (interest, discounts, statistics). Scientific notation practice.

**Week 3 — Surds and indices.** Simplify, rationalize, all exponent rules with fractional and negative powers. Recurring decimals to fractions.

**Week 4 — Number theory taste.** Modular arithmetic on small moduli. Euclidean algorithm by hand. A few divisibility puzzles.

**Daily anchor:** 10–15 minutes of **Speed Run** in the Games tab. Mental math is a muscle — it grows with reps.`,

  algebra: `Algebra is what happens when you write *numbers you don't know yet* as letters. Once you can manipulate the unknown, you can solve any quantitative puzzle that involves *finding it*.

## Level 1 — Foundation

Most of algebra is genuinely Level 2 material. At Level 1, you only need to be comfortable with the arithmetic that algebra builds on: PEMDAS, signed numbers, fractions, and powers (see the Arithmetic master).

## Level 2 — Intermediate

**Variables and expressions.** A **variable** stands in for an unknown number. An **expression** combines variables with operations, e.g. $3x + 2$. To **evaluate**, substitute: $3(4) + 2 = 14$ when $x = 4$. Combine **like terms** (same variable, same power): $3x + 5x = 8x$, but $3x + 5x^2$ does not simplify.

**Distributive property.** $a(b + c) = ab + ac$. The single most useful rule in algebra.

**Linear equations.** $ax + b = c$. Use the **balance principle**: whatever you do to one side, do to the other. Isolate $x$ by undoing operations in reverse order — first additions/subtractions, then multiplications/divisions.

**Inequalities.** Solve like equations, with one twist: multiplying or dividing by a *negative* flips the inequality. $-2x < 6 \\Rightarrow x > -3$.

**Systems of two equations.** Solve simultaneously via **substitution** (solve one for a variable, plug into the other) or **elimination** (add or subtract equations so one variable cancels). Geometrically, you're finding where two lines cross.

**Quadratics.** $ax^2 + bx + c = 0$. Three solution methods:
1. **Factoring** — find two numbers that multiply to $ac$ and add to $b$.
2. **Completing the square** — rewrite as $(x + h)^2 = k$.
3. **Quadratic formula** — $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.

The **discriminant** $b^2 - 4ac$ tells you how many real roots: positive (2), zero (1), negative (0).

## Level 3 — A-Level Pure (pre-university)

**Completing the square in detail.** $x^2 + bx = \\left(x + \\frac{b}{2}\\right)^2 - \\frac{b^2}{4}$. Used to derive the quadratic formula and to find the **vertex** of any parabola.

**Sum and product of roots (Vieta's).** For $ax^2 + bx + c = 0$ with roots $\\alpha, \\beta$: $\\alpha + \\beta = -b/a$ and $\\alpha\\beta = c/a$. Lets you build a quadratic from its roots without solving.

**Polynomial behaviour.** End behaviour determined by the leading term. Number of real roots ≤ degree.

**Simultaneous: one linear, one quadratic.** Substitute the linear into the quadratic; reduce to a single-variable quadratic; solve; back-substitute. Geometrically, you're intersecting a line with a curve.

## Level 4 — A-Level Further / Advanced

**Polynomial long division.** Divide $P(x)$ by $D(x)$ to get $P = D \\cdot Q + R$ with $\\deg R < \\deg D$. The procedure is exactly long division, but with $x$.

**Remainder & Factor theorems.** When $P(x)$ is divided by $(x - a)$, the remainder is $P(a)$. Therefore $(x - a)$ is a *factor* iff $P(a) = 0$. The fastest way to hunt for rational roots of higher-degree polynomials.

**Partial fractions.** Split a fraction into simpler pieces. For distinct linear factors:
$$\\frac{1}{(x-a)(x-b)} = \\frac{A}{x-a} + \\frac{B}{x-b}$$
Clear denominators, substitute clever values, solve for $A, B$. Indispensable for integration.

**Binomial expansion.** $(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$. The coefficients form **Pascal's triangle**. For non-integer $n$, the *series* version $(1+x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\dots$ converges for $|x| < 1$ — used to approximate $\\sqrt{1+x}$ and similar.

**Modulus equations.** $|f(x)| = k$ splits into $f(x) = \\pm k$. $|f(x)| < k$ becomes $-k < f(x) < k$. $|f(x)| > k$ becomes two outside regions.

## Level 5 — University and beyond

**Linear algebra** treats algebra over many variables at once, using vectors and matrices. Solving $A\\mathbf{x} = \\mathbf{b}$ generalizes $ax = b$, but with whole systems.

**Abstract algebra** asks: what are the *minimal* structures where algebra makes sense?

- **Groups** — a set with one operation that's associative, has identity, and has inverses (e.g. integers under $+$).
- **Rings** — two operations interacting like $+$ and $\\times$.
- **Fields** — rings where you can also divide (e.g. $\\mathbb{Q}$, $\\mathbb{R}$, $\\mathbb{C}$).

**Galois theory** answers questions like *"which polynomial equations can be solved by radicals?"* (Famous result: in general, degree 5 and above can't be.)

## How to actually learn this

**Week 1 — Linear.** Variables, expressions, linear equations, inequalities, systems. Drill until isolating $x$ is automatic.

**Week 2 — Quadratics.** Factoring, completing the square, quadratic formula. Discriminant. Roots from coefficients (Vieta).

**Week 3 — Polynomials & manipulation.** Long division, factor theorem, partial fractions, binomial expansion.

**Week 4 — Abstract take.** Modulus equations. Read about groups and rings (Khan Academy or *Visual Group Theory*).

**Daily anchor:** the **Equation Builder** and **24** games. Both train fluent manipulation under constraint.`,

  functions: `A function is a *rule* that turns inputs into outputs. Once you can name unknown rules — not just unknown numbers — you can model anything that varies: motion, growth, signals, populations, learning.

## Level 1 — Foundation

Real exposure to functions comes at Level 2. At Level 1, you only need solid arithmetic: substitute a number, get a number back. That's the seed of "evaluating a function."

## Level 2 — Intermediate

**The definition.** A function $f$ takes an input $x$ and produces *exactly one* output $f(x)$. Same input, same output, every time. Write $f(x) = 2x + 1$ and you've defined a machine that doubles and adds 1.

**Evaluation.** Substitute a number for $x$. $f(3) = 2(3) + 1 = 7$.

**Domain and range.** **Domain** = the set of inputs $f$ accepts. **Range** = the outputs $f$ actually produces. Most polynomials accept all of $\\mathbb{R}$. $\\sqrt{x}$ needs $x \\geq 0$. $1/x$ needs $x \\neq 0$. $\\ln x$ needs $x > 0$.

*Quick practice:* If $f(x) = x^2 - 3$, then $f(4) = 13$.

## Level 3 — A-Level Pure (pre-university)

**Composite functions.** $f(g(x))$ — also $(f \\circ g)(x)$ — applies $g$ first, then $f$. Order matters: in general $f \\circ g \\neq g \\circ f$.

**Inverse functions.** $f^{-1}$ undoes $f$: $f^{-1}(f(x)) = x$. To find: write $y = f(x)$, swap $x$ and $y$, solve for $y$. Exists only when $f$ is **one-to-one** (passes the horizontal-line test). Note: $f^{-1}$ does *not* mean $1/f$.

**Transformations of graphs.** Outside the function shifts vertically; inside shifts horizontally (with sign flipped):
- $y = f(x) + a$ — up by $a$
- $y = f(x - a)$ — right by $a$
- $y = a \\cdot f(x)$ — vertical stretch by factor $a$
- $y = -f(x)$ — reflect in x-axis
- $y = f(-x)$ — reflect in y-axis

**Piecewise functions.** Different rules in different regions:
$$f(x) = \\begin{cases} x^2 & x \\geq 0 \\\\ -x & x < 0 \\end{cases}$$
The absolute value $|x|$ is itself piecewise.

## Level 4 — A-Level Further / Advanced

**Modulus function.** $f(x) = |x|$ is V-shaped. Reflecting $f$ in the x-axis below zero produces $|f(x)|$. Translations and stretches still work — combine transformations to sketch any modulus graph.

**Self-inverse functions.** Functions where $f^{-1} = f$. Geometrically, the graph is symmetric about $y = x$. Example: $f(x) = \\dfrac{x+1}{x-1}$.

**Asymptotic behaviour.** Rational functions have vertical asymptotes where the denominator vanishes, and horizontal/oblique ones at $\\pm\\infty$. Determine each by inspection of degrees.

**Inverse-of-composition rule.** $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$ — the inverse of a composition reverses the order. Like undoing socks then shoes.

## Level 5 — University and beyond

**Function spaces.** Sets of functions treated as vectors — *functional analysis*. The function $\\sin x$ lives in a space alongside $\\cos x$, $x^2$, $e^x$.

**Functionals.** Functions whose *input is another function*. Integration $\\int_0^1 f(x)\\,dx$ takes a function and returns a number — that's a functional.

**Continuity, smoothness, measurability.** Increasingly refined ways to classify functions. Real analysis builds these rigorously.

**Category theory** sees a function as an *arrow* between objects. Many of algebra's deepest results live in categorical language.

## How to actually learn this

**Week 1 — Function basics.** Definition, notation, evaluation. Domain and range for the canonical functions ($\\sqrt{}$, $1/x$, $\\ln$, polynomials).

**Week 2 — Composition and inverses.** Build them from scratch. Practice algebraic manipulation when finding inverses. Verify $f^{-1}(f(x)) = x$ by composing.

**Week 3 — Transformations.** Sketch $y = f(x), y = f(x+1), y = 2f(x) - 3$ for each canonical function. Build intuition for the 4 rules.

**Week 4 — Modulus and piecewise.** Sketch graphs by reflecting the negative part of $f$ to get $|f|$. Evaluate piecewise functions by picking the right rule for the input.

**Daily anchor:** use the **Side-rail** lesson layout (TOC on the left) when studying functions — the section structure of each lesson matches how function topics build on each other.`,

  geometry: `Geometry is the math of *shape and space*. It started with Egyptian land surveyors and Greek temple builders, and now powers everything from computer graphics to general relativity.

## Level 1 — Foundation

**Angles.** Measured in degrees ($°$). Acute ($<90°$), right ($=90°$), obtuse ($>90°$), straight ($=180°$), reflex ($>180°$). A full turn is $360°$. Complementary pairs sum to $90°$; supplementary pairs sum to $180°$.

**Triangle facts.** Three interior angles always sum to $180°$. Each side must be less than the sum of the other two (triangle inequality).

**Basic shapes.** Square, rectangle, triangle, circle, cube, sphere. Know their names and rough properties.

**Area and perimeter (basic).** Rectangle: $\\ell w$. Square: $s^2$. Right triangle: half its bounding rectangle.

## Level 2 — Intermediate

**Triangle types.** Equilateral (all equal), isosceles (two equal), scalene (none equal). Right (one $90°$ angle), acute, obtuse.

**Pythagorean theorem.** In a right triangle with legs $a, b$ and hypotenuse $c$: $a^2 + b^2 = c^2$. Classic triples: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$.

**Circles.** Radius $r$, diameter $d = 2r$. **Circumference**: $C = 2\\pi r$. **Area**: $A = \\pi r^2$.

**Standard areas/volumes.**
- Triangle: $\\frac{1}{2}bh$. Parallelogram: $bh$. Trapezium: $\\frac{1}{2}(a+b)h$.
- Cuboid: $\\ell w h$. Cylinder: $\\pi r^2 h$. Cone: $\\frac{1}{3}\\pi r^2 h$. Sphere: $\\frac{4}{3}\\pi r^3$.

**Similarity and congruence.** **Congruent** = same shape *and* size. **Similar** = same shape, possibly different size. Similar triangles have proportional corresponding sides. Scaling by $k$: lengths $\\cdot k$, areas $\\cdot k^2$, volumes $\\cdot k^3$.

**Triangle congruence rules.** SSS, SAS, ASA, AAS, RHS. (Notably, SSA is the *ambiguous* case — not a rule.)

**Transformations.** Translation, reflection, rotation, dilation. The first three preserve size (isometries); dilation scales.

## Level 3 — A-Level Pure (pre-university)

**Coordinate geometry.** Bring algebra into geometry. Distance: $d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$. Midpoint: average each coordinate. Line: $y = mx + c$. Circle: $(x-a)^2 + (y-b)^2 = r^2$.

**Parallel & perpendicular lines.** Parallel: same slope. Perpendicular: slopes multiply to $-1$.

**Radian measure.** A radian is the angle subtended by an arc of length equal to the radius. $360° = 2\\pi$ rad. Arc length: $s = r\\theta$. Sector area: $A = \\frac{1}{2}r^2\\theta$ (with $\\theta$ in radians).

**Trigonometry preview.** Right-triangle trig via SOHCAHTOA links angles to side ratios — the gateway to a whole chapter (Trigonometry).

## Level 4 — A-Level Further / Advanced

**3D geometry.** Lines and planes in 3D, using vectors. Distance from a point to a plane. Angle between lines.

**Vectors.** Magnitude, direction. Dot product measures alignment: $\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$. Cross product (in 3D) gives a perpendicular vector.

**Conic sections.** Slicing a cone with a plane gives a circle, ellipse, parabola, or hyperbola — all describable by quadratic equations in $x, y$.

**Geometric proof.** Trigonometric identities, angle chasing in circles (inscribed angle theorem, alternate segment theorem). Formal Euclidean style.

## Level 5 — University and beyond

**Differential geometry** studies *smoothly curving* spaces (surfaces, manifolds). The language of general relativity.

**Topology** strips geometry down to "what can be deformed into what" — a coffee mug equals a donut. Genus, Euler characteristic, homology.

**Non-Euclidean geometries.** Hyperbolic and spherical geometries break Euclid's parallel postulate. Both are real and useful — spherical geometry is what you do on Earth's surface.

**Algebraic geometry.** Solving polynomial equations geometrically. Varieties, schemes. Some of the deepest math of the last century.

## How to actually learn this

**Week 1 — Foundations.** Angles, basic triangle facts, area/perimeter of standard 2D shapes.

**Week 2 — Pythagoras + circles.** Right triangle problems. Circle area, circumference, and arc length. Practice converting between radius and diameter.

**Week 3 — Coordinate geometry.** Distance, midpoint, slope, equations of lines and circles. Plot, sketch, find intersections.

**Week 4 — Vectors and 3D.** Vector arithmetic. Dot product. Angle between vectors. Lines and planes in 3D.

**Daily anchor:** sketch by hand. Geometry is the most visual chapter — staring at a paper and drawing rough diagrams builds intuition far faster than reading.`
};

// Direct topic links for active lessons. Missing entries fall back to search-based URLs.
window.LESSON_LINKS = {
  // ----- Arithmetic -----
  'fractions': {
    khan: 'https://www.khanacademy.org/math/arithmetic/fraction-arithmetic',
    wiki: 'https://en.wikipedia.org/wiki/Fraction',
    mif:  'https://www.mathsisfun.com/fractions.html'
  },
  'decimals-percent': {
    khan: 'https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-rates-and-percentages',
    wiki: 'https://en.wikipedia.org/wiki/Percentage',
    mif:  'https://www.mathsisfun.com/percentage.html'
  },
  'order-of-ops': {
    khan: 'https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-arithmetic-operations/cc-6th-order-of-operations',
    wiki: 'https://en.wikipedia.org/wiki/Order_of_operations',
    mif:  'https://www.mathsisfun.com/operation-order-pemdas.html'
  },
  'negatives': {
    khan: 'https://www.khanacademy.org/math/arithmetic-home/negatives-and-absolute-value-arith',
    wiki: 'https://en.wikipedia.org/wiki/Negative_number',
    mif:  'https://www.mathsisfun.com/positive-negative-integers.html'
  },
  'powers-roots': {
    khan: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:exponents-radicals',
    wiki: 'https://en.wikipedia.org/wiki/Exponentiation',
    mif:  'https://www.mathsisfun.com/algebra/exponent.html'
  },

  // ----- Algebra -----
  'variables': {
    khan: 'https://www.khanacademy.org/math/algebra-basics/alg-basics-algebraic-expressions',
    wiki: 'https://en.wikipedia.org/wiki/Algebraic_expression',
    mif:  'https://www.mathsisfun.com/algebra/expressions-evaluating.html'
  },
  'linear-eq': {
    khan: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:solve-equations-inequalities',
    wiki: 'https://en.wikipedia.org/wiki/Linear_equation',
    mif:  'https://www.mathsisfun.com/algebra/linear-equations.html'
  },
  'inequalities': {
    khan: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:solve-equations-inequalities/x2f8bb11595b61c86:linear-inequalities',
    wiki: 'https://en.wikipedia.org/wiki/Inequality_(mathematics)',
    mif:  'https://www.mathsisfun.com/algebra/inequality.html'
  },
  'systems': {
    khan: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:systems-of-equations',
    wiki: 'https://en.wikipedia.org/wiki/System_of_linear_equations',
    mif:  'https://www.mathsisfun.com/algebra/systems-linear-equations.html'
  },
  'quadratics': {
    khan: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:quadratic-functions-equations',
    wiki: 'https://en.wikipedia.org/wiki/Quadratic_equation',
    mif:  'https://www.mathsisfun.com/algebra/quadratic-equation.html'
  },
  'alg-poly-div': {
    khan: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:poly-div',
    wiki: 'https://en.wikipedia.org/wiki/Polynomial_long_division',
    mif:  'https://www.mathsisfun.com/algebra/polynomials-division-long.html'
  },
  'alg-factor-thm': {
    khan: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:poly-div',
    wiki: 'https://en.wikipedia.org/wiki/Factor_theorem',
    mif:  'https://www.mathsisfun.com/algebra/polynomials-remainder-factor.html'
  },
  'alg-partial': {
    khan: 'https://www.khanacademy.org/math/ap-calculus-bc/bc-integration-new/bc-6-13/v/partial-fraction-expansion-1',
    wiki: 'https://en.wikipedia.org/wiki/Partial_fraction_decomposition',
    mif:  'https://www.mathsisfun.com/algebra/partial-fractions.html'
  },
  'alg-binomial': {
    khan: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:poly-div/x2ec2f6f830c9fb89:binomial-theorem',
    wiki: 'https://en.wikipedia.org/wiki/Binomial_theorem',
    mif:  'https://www.mathsisfun.com/algebra/binomial-theorem.html'
  },
  'alg-modulus': {
    khan: 'https://www.khanacademy.org/math/algebra-home/alg-absolute-value',
    wiki: 'https://en.wikipedia.org/wiki/Absolute_value',
    mif:  'https://www.mathsisfun.com/numbers/absolute-value.html'
  },

  // ----- Functions -----
  'fn-intro': {
    khan: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:functions',
    wiki: 'https://en.wikipedia.org/wiki/Function_(mathematics)',
    mif:  'https://www.mathsisfun.com/sets/function.html'
  },
  'fn-domain': {
    khan: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:functions/x2f8bb11595b61c86:domain-and-range-of-a-function',
    wiki: 'https://en.wikipedia.org/wiki/Domain_of_a_function',
    mif:  'https://www.mathsisfun.com/sets/domain-range-codomain.html'
  },
  'fn-composite': {
    khan: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:func/x2ec2f6f830c9fb89:composing',
    wiki: 'https://en.wikipedia.org/wiki/Function_composition',
    mif:  'https://www.mathsisfun.com/sets/functions-composition.html'
  },
  'fn-inverse': {
    khan: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:func/x2ec2f6f830c9fb89:inverse-functions-intro',
    wiki: 'https://en.wikipedia.org/wiki/Inverse_function',
    mif:  'https://www.mathsisfun.com/sets/function-inverse.html'
  },
  'fn-transforms': {
    khan: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:transformations',
    wiki: 'https://en.wikipedia.org/wiki/Graph_of_a_function',
    mif:  'https://www.mathsisfun.com/sets/function-transformations.html'
  },
  'fn-piecewise': {
    khan: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:func/x2ec2f6f830c9fb89:piecewise-functions',
    wiki: 'https://en.wikipedia.org/wiki/Piecewise',
    mif:  'https://www.mathsisfun.com/sets/functions-piecewise.html'
  },

  // ----- Geometry -----
  'geo-angles': {
    khan: 'https://www.khanacademy.org/math/basic-geo/basic-geo-angles',
    wiki: 'https://en.wikipedia.org/wiki/Angle',
    mif:  'https://www.mathsisfun.com/angles.html'
  },
  'geo-triangles': {
    khan: 'https://www.khanacademy.org/math/geometry-home/triangle-properties',
    wiki: 'https://en.wikipedia.org/wiki/Triangle',
    mif:  'https://www.mathsisfun.com/triangle.html',
    be:   'https://betterexplained.com/articles/the-pythagorean-theorem-and-its-converse/'
  },
  'geo-circles': {
    khan: 'https://www.khanacademy.org/math/geometry-home/cc-geometry-circles',
    wiki: 'https://en.wikipedia.org/wiki/Circle',
    mif:  'https://www.mathsisfun.com/geometry/circle.html'
  },
  'geo-area-vol': {
    khan: 'https://www.khanacademy.org/math/basic-geo/basic-geo-area-and-perimeter',
    wiki: 'https://en.wikipedia.org/wiki/Area',
    mif:  'https://www.mathsisfun.com/geometry/area.html'
  },
  'geo-similar': {
    khan: 'https://www.khanacademy.org/math/geometry-home/similarity',
    wiki: 'https://en.wikipedia.org/wiki/Similarity_(geometry)',
    mif:  'https://www.mathsisfun.com/geometry/similar.html'
  },
  'geo-transforms': {
    khan: 'https://www.khanacademy.org/math/geometry-home/transformations',
    wiki: 'https://en.wikipedia.org/wiki/Geometric_transformation',
    mif:  'https://www.mathsisfun.com/geometry/transformations.html'
  },

  // ----- Coordinate Geometry -----
  'cg-distance': {
    khan: 'https://www.khanacademy.org/math/geometry/hs-geo-analytic-geometry',
    wiki: 'https://en.wikipedia.org/wiki/Distance',
    mif:  'https://www.mathsisfun.com/algebra/distance-2-points.html'
  },
  'cg-slope': {
    khan: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:linear-equations-graphs/x2f8bb11595b61c86:slope',
    wiki: 'https://en.wikipedia.org/wiki/Slope',
    mif:  'https://www.mathsisfun.com/geometry/slope.html'
  },
  'cg-line-eq': {
    khan: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:linear-equations-graphs',
    wiki: 'https://en.wikipedia.org/wiki/Linear_equation',
    mif:  'https://www.mathsisfun.com/equation_of_line.html'
  },
  'cg-parallel': {
    khan: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:forms-of-linear-equations/x2f8bb11595b61c86:parallel-perpendicular',
    wiki: 'https://en.wikipedia.org/wiki/Parallel_(geometry)',
    mif:  'https://www.mathsisfun.com/algebra/line-parallel-perpendicular.html'
  },
  'cg-circle': {
    khan: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:conics',
    wiki: 'https://en.wikipedia.org/wiki/Circle',
    mif:  'https://www.mathsisfun.com/algebra/circle-equations.html'
  }
};

window.TOPICS = {
  arithmetic:   { name: 'Arithmetic',                icon: '➕',   color: '#22d3ee', desc: 'Numbers and basic operations' },
  algebra:      { name: 'Algebra',                   icon: '𝑥',   color: '#a3e635', desc: 'Letters, equations, polynomials, partial fractions' },
  functions:    { name: 'Functions',                 icon: 'ƒ',   color: '#84cc16', desc: 'Inputs, outputs, composition, inverses' },
  geometry:     { name: 'Geometry',                  icon: '△',   color: '#e879f9', desc: 'Shapes, angles, space' },
  coordgeo:     { name: 'Coordinate Geometry',       icon: '⊕',   color: '#c084fc', desc: 'Lines and circles in the plane' },
  trigonometry: { name: 'Trigonometry',              icon: '∿',   color: '#fb7185', desc: 'Triangles, waves, identities, radians' },
  precalc:      { name: 'Logs, Series & Complex',    icon: '∑',   color: '#60a5fa', desc: 'Logs, exponentials, sequences, complex numbers' },
  probability:  { name: 'Probability & Statistics',  icon: '🎲',  color: '#fcd34d', desc: 'Chance, distributions, hypothesis testing' },
  calculus:     { name: 'Calculus',                  icon: '∫',   color: '#34d399', desc: 'Limits, derivatives, integrals' },
  furthercalc:  { name: 'Further Calculus',          icon: '∂',   color: '#10b981', desc: 'Chain, parts, partial fractions, ODEs' },
  linalg:       { name: 'Vectors & Linear Algebra',  icon: '⟨v⟩', color: '#a78bfa', desc: 'Vectors in 2D/3D, matrices, eigenvalues' },
  numerical:    { name: 'Numerical Methods',         icon: '⊿',   color: '#f59e0b', desc: 'Iteration, Newton-Raphson, trapezium' },
  discrete:     { name: 'Discrete Math',             icon: '{…}', color: '#fb923c', desc: 'Logic, sets, counting, induction, graphs' },
  numtheory:    { name: 'Number Theory',             icon: 'ℤ',   color: '#f472b6', desc: 'Primes, divisibility, modular arithmetic' },
  multivar:     { name: 'Multivariable Calculus',    icon: '∇',   color: '#06b6d4', desc: 'Partial derivatives and multiple integrals' },
  analysis:     { name: 'Real Analysis',             icon: 'ε',   color: '#ec4899', desc: 'Rigorous limits, continuity, convergence' }
};

window.REFERENCE = [
  { section: 'Arithmetic', rows: [
    ['Adding fractions', '$\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}$'],
    ['Multiplying fractions', '$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}$'],
    ['Dividing fractions', '$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{ad}{bc}$'],
    ['Percent of a number', '$p\\% \\text{ of } x = \\frac{p}{100} \\cdot x$'],
    ['Percent change', '$\\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\%$'],
    ['PEMDAS', 'Parens, Exponents, Mult/Div, Add/Sub'],
    ['Absolute value', '$|x| = $ distance from 0'],
    ['Exponent rule (product)', '$a^m \\cdot a^n = a^{m+n}$'],
    ['Exponent rule (power)', '$(a^m)^n = a^{mn}$'],
    ['Zero power', '$a^0 = 1$ (for $a \\neq 0$)']
  ]},
  { section: 'Algebra', rows: [
    ['Distributive property', '$a(b + c) = ab + ac$'],
    ['Linear equation (solve for x)', 'Isolate x using inverse operations'],
    ['Flip the inequality', 'When multiplying/dividing by a negative'],
    ['Quadratic formula', '$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$'],
    ['Difference of squares', '$a^2 - b^2 = (a+b)(a-b)$'],
    ['Perfect square', '$(a+b)^2 = a^2 + 2ab + b^2$'],
    ['Systems: substitution', 'Solve one eq for a variable, plug into the other'],
    ['Systems: elimination', 'Add/subtract equations to cancel a variable'],
    ['Polynomial division', '$P(x) = D(x) \\cdot Q(x) + R(x)$ with $\\deg R < \\deg D$'],
    ['Remainder theorem', 'Remainder of $P(x) \\div (x-a)$ equals $P(a)$'],
    ['Factor theorem', '$(x - a)$ is a factor $\\iff P(a) = 0$'],
    ['Partial fractions (distinct)', '$\\frac{1}{(x-a)(x-b)} = \\frac{A}{x-a} + \\frac{B}{x-b}$'],
    ['Partial fractions (repeated)', '$\\frac{1}{(x-a)^2} = \\frac{A}{x-a} + \\frac{B}{(x-a)^2}$'],
    ['Binomial theorem', '$(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$'],
    ['Binomial coefficient', '$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$'],
    ['Series for $(1+x)^n$', '$1 + nx + \\frac{n(n-1)}{2!}x^2 + \\dots$ (for $|x| < 1$)'],
    ['Modulus equation', '$|f(x)| = k \\iff f(x) = \\pm k$'],
    ['Modulus inequality', '$|f(x)| < k \\iff -k < f(x) < k$']
  ]},
  { section: 'Geometry', rows: [
    ['Triangle area', '$A = \\tfrac{1}{2} b h$'],
    ['Sum of triangle angles', '$180°$'],
    ['Pythagorean theorem', '$a^2 + b^2 = c^2$ (right triangles only)'],
    ['Triangle inequality', 'each side $<$ sum of other two'],
    ['Circle circumference', '$C = 2\\pi r$'],
    ['Circle area', '$A = \\pi r^2$'],
    ['Cylinder volume', '$V = \\pi r^2 h$'],
    ['Cone volume', '$V = \\tfrac{1}{3}\\pi r^2 h$'],
    ['Sphere volume', '$V = \\tfrac{4}{3}\\pi r^3$'],
    ['Sphere surface', '$S = 4\\pi r^2$'],
    ['Trapezium area', '$A = \\tfrac{1}{2}(a+b)h$'],
    ['Similarity scaling', 'lengths $k$ · areas $k^2$ · volumes $k^3$'],
    ['Reflect in x-axis', '$(x,y) \\to (x,-y)$'],
    ['Reflect in y-axis', '$(x,y) \\to (-x,y)$'],
    ['Rotate 90° (origin)', '$(x,y) \\to (-y,x)$']
  ]},
  { section: 'Coordinate Geometry', rows: [
    ['Distance formula', '$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$'],
    ['Midpoint formula', '$M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$'],
    ['Slope', '$m = \\frac{y_2 - y_1}{x_2 - x_1}$'],
    ['Slope-intercept form', '$y = mx + c$'],
    ['Point-slope form', '$y - y_1 = m(x - x_1)$'],
    ['Standard form', '$Ax + By = C$'],
    ['Parallel lines', 'same slope: $m_1 = m_2$'],
    ['Perpendicular lines', '$m_1 \\cdot m_2 = -1$'],
    ['Circle (center origin)', '$x^2 + y^2 = r^2$'],
    ['Circle (general center)', '$(x-a)^2 + (y-b)^2 = r^2$'],
    ['Tangent test', 'Substitute line into circle; discriminant $= 0$']
  ]},
  { section: 'Functions', rows: [
    ['Function notation', '$f(x)$ — apply $f$ to input $x$'],
    ['Composition', '$(f \\circ g)(x) = f(g(x))$ — apply $g$ first, then $f$'],
    ['Inverse', '$f^{-1}(f(x)) = x$ — undoes $f$'],
    ['Find an inverse', 'Swap $x$ and $y$, then solve for $y$'],
    ['Vertical shift', '$y = f(x) + a$ moves up by $a$'],
    ['Horizontal shift', '$y = f(x - a)$ moves right by $a$'],
    ['Vertical stretch', '$y = a \\cdot f(x)$ scales by factor $a$'],
    ['Reflection in x-axis', '$y = -f(x)$'],
    ['Reflection in y-axis', '$y = f(-x)$'],
    ['Domain restrictions', '$\\frac{1}{x}: x \\neq 0$  ·  $\\sqrt{x}: x \\geq 0$  ·  $\\ln x: x > 0$']
  ]}
];
