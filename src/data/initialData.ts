import { Lesson, DocumentItem, QuizQuestion, PasscodeItem, StudentProfile } from '../types';

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  name: 'សុខ ពិសិដ្ឋ',
  grade: '12',
  school: 'វិទ្យាល័យ ព្រះស៊ីសុវត្ថិ',
  avatar: '👨‍🎓',
  xp: 240,
};

export const INITIAL_PASSCODES: PasscodeItem[] = [
  {
    code: 'VISAL0975494667',
    type: 'Master Admin (ដោះសោទាំងអស់)',
    status: 'Active',
    isMaster: true,
    appliesTo: 'all',
    usedBy: null,
    usedAt: null,
  },
  {
    code: 'MATH-2026-DOC1',
    type: 'កូដសៀវភៅទី១ (១ ក្បាលគត់)',
    status: 'Active',
    isMaster: false,
    appliesTo: 'doc-1',
    usedBy: null,
    usedAt: null,
  },
  {
    code: 'MATH-2026-DOC2',
    type: 'កូដសៀវភៅទី២ (១ ក្បាលគត់)',
    status: 'Active',
    isMaster: false,
    appliesTo: 'doc-2',
    usedBy: null,
    usedAt: null,
  },
  {
    code: 'MATH-2026-DOC3',
    type: 'កូដសៀវភៅទី៣ (១ ក្បាលគត់)',
    status: 'Active',
    isMaster: false,
    appliesTo: 'doc-3',
    usedBy: null,
    usedAt: null,
  },
];

export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-1',
    title: 'វិញ្ញាសាគណិតវិទ្យាត្រៀមប្រឡងបាក់ឌុប (Bac II Practice 2026)',
    level: 'bacii',
    levelName: 'ថ្នាក់ទី១២ (បាក់ឌុប)',
    category: 'exam',
    categoryName: 'វិញ្ញាសាប្រឡង',
    author: 'លោកគ្រូ ជ្រុន វិសាល',
    desc: 'កម្រងវិញ្ញាសាជ្រើសរើសពិសេសសម្រាប់ត្រៀមប្រឡងបាក់ឌុប រួមមាន គណិតវិភាគ ធរណីមាត្រក្នុងលំហ និងប្រូបាប៊ីលីតេ ស្របតាម MoEYS។',
    fileType: 'pdf',
    fileSize: '2.4 MB',
    price: 2,
    priceFormatted: '2.00$ (8,000 ៛)',
    dateAdded: '2026-01-15',
    pages: [
      {
        title: 'ផ្នែកទី១៖ គណិតវិភាគ និងអាំងតេក្រាល (Calculus & Integrals)',
        content: `
          <div class="space-y-4">
            <div class="p-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/50">
              <span class="text-xs font-bold text-indigo-700 dark:text-indigo-300 block mb-1">📌 លំហាត់ទី១ (ពិន្ទុ ២០)៖</span>
              <p class="text-xs sm:text-sm">១. គណនាអាំងតេក្រាលមិនកំណត់ខាងក្រោម៖</p>
              <div class="my-2 p-2.5 bg-white dark:bg-slate-900 rounded-lg text-center font-mono text-sm border border-slate-200 dark:border-slate-800">
                $$I = \\int \\left( 4x^3 - 6x^2 + 2x - 5 \\right) dx$$
              </div>
              <p class="text-xs sm:text-sm">២. គណនាអាំងតេក្រាលកំនត់ដោយប្រើវិធីអាំងតេក្រាលដោយផ្នែក៖</p>
              <div class="my-2 p-2.5 bg-white dark:bg-slate-900 rounded-lg text-center font-mono text-sm border border-slate-200 dark:border-slate-800">
                $$J = \\int_{0}^{1} x e^{2x} dx$$
              </div>
            </div>

            <div class="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 space-y-2">
              <span class="text-xs font-bold text-emerald-700 dark:text-emerald-300 block">💡 ដំណោះស្រាយគំរូ និងគន្លឹះដោះស្រាយ៖</span>
              <div class="text-xs sm:text-sm space-y-2">
                <p><b>១. រកអាំងតេក្រាល \\( I \\)៖</b></p>
                <p>\\( I = 4\\frac{x^4}{4} - 6\\frac{x^3}{3} + 2\\frac{x^2}{2} - 5x + C = x^4 - 2x^3 + x^2 - 5x + C \\)</p>
                <p><b>២. រកអាំងតេក្រាល \\( J \\) ដោយផ្នែក៖</b></p>
                <p>តាង \\( u = x \\Rightarrow du = dx \\) និង \\( dv = e^{2x}dx \\Rightarrow v = \\frac{1}{2}e^{2x} \\)</p>
                <p>\\( J = \\left[ \\frac{x}{2}e^{2x} \\right]_0^1 - \\int_0^1 \\frac{1}{2}e^{2x}dx = \\frac{e^2}{2} - \\left[ \\frac{1}{4}e^{2x} \\right]_0^1 = \\frac{e^2 + 1}{4} \\) ។</p>
              </div>
            </div>
          </div>
        `,
      },
      {
        title: 'ផ្នែកទី២៖ ធរណីមាត្រក្នុងលំហ (Space Geometry & Vectors)',
        content: `
          <div class="space-y-4">
            <div class="p-4 rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/50">
              <span class="text-xs font-bold text-purple-700 dark:text-purple-300 block mb-1">📌 លំហាត់ទី២ (ពិន្ទុ ២៥)៖</span>
              <p class="text-xs sm:text-sm">ក្នុងតម្រុយអរតូណរម៉ាល់មានទិសដៅវិជ្ជមាន \\( (O, \\vec{i}, \\vec{j}, \\vec{k}) \\) គេមានចំណុច \\( A(1, 2, 0) \\), \\( B(0, 3, 1) \\), និង \\( C(2, 0, 1) \\)។</p>
              <div class="my-2 p-2.5 bg-white dark:bg-slate-900 rounded-lg text-center font-mono text-sm border border-slate-200 dark:border-slate-800">
                $$\\vec{AB} = (-1, 1, 1), \\quad \\vec{AC} = (1, -2, 1)$$
              </div>
              <p class="text-xs sm:text-sm">ក. គណនាផលគុណខ្វែង \\( \\vec{AB} \\times \\vec{AC} \\) រួចទាញរកផ្ទៃក្រឡាត្រីកោណ \\( ABC \\)។</p>
              <p class="text-xs sm:text-sm">ខ. សរសេរសមីការប្លង់ \\( (ABC) \\)។</p>
            </div>

            <div class="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 space-y-2">
              <span class="text-xs font-bold text-emerald-700 dark:text-emerald-300 block">💡 ដំណោះស្រាយ៖</span>
              <div class="text-xs sm:text-sm space-y-2">
                <p>\\( \\vec{AB} \\times \\vec{AC} = (3, 2, 1) \\)</p>
                <p>ផ្ទៃក្រឡា \\( S_{ABC} = \\frac{1}{2} |\\vec{AB} \\times \\vec{AC}| = \\frac{\\sqrt{3^2 + 2^2 + 1^2}}{2} = \\frac{\\sqrt{14}}{2} \\text{ (ឯកតាផ្ទៃ)} \\)</p>
                <p>សមីការប្លង់ \\( (ABC): 3(x-1) + 2(y-2) + 1(z-0) = 0 \\Leftrightarrow 3x + 2y + z - 7 = 0 \\) ។</p>
              </div>
            </div>
          </div>
        `,
      },
      {
        title: 'ផ្នែកទី៣៖ ប្រូបាប៊ីលីតេ និងបន្សំ (Probability)',
        content: `
          <div class="space-y-4">
            <div class="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50">
              <span class="text-xs font-bold text-amber-700 dark:text-amber-300 block mb-1">📌 លំហាត់ទី៣ (ពិន្ទុ ១៥)៖</span>
              <p class="text-xs sm:text-sm">ក្នុងប្រអប់មួយមានបាល់ក្រហម ៥ គ្រាប់ និងបាល់ស ៣ គ្រាប់។ គេចាប់យកបាល់ ៣ គ្រាប់ព្រមគ្នាដោយចៃដន្យ។</p>
              <div class="my-2 p-2.5 bg-white dark:bg-slate-900 rounded-lg text-center font-mono text-sm border border-slate-200 dark:border-slate-800">
                $$P(A) = \\frac{n(A)}{n(S)} = \\frac{C_5^2 \\times C_3^1}{C_8^3}$$
              </div>
              <p class="text-xs sm:text-sm">រកប្រូបាបដែលទទួលបានបាល់ក្រហម ២ គ្រាប់ និងបាល់ស ១ គ្រាប់។</p>
            </div>

            <div class="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 space-y-2">
              <span class="text-xs font-bold text-emerald-700 dark:text-emerald-300 block">💡 ដំណោះស្រាយ៖</span>
              <div class="text-xs sm:text-sm space-y-1">
                <p>ចំនួនករណីអាច៖ \\( n(S) = C_8^3 = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56 \\)</p>
                <p>ចំនួនករណីស្រប៖ \\( n(A) = C_5^2 \\times C_3^1 = 10 \\times 3 = 30 \\)</p>
                <p>ប្រូបាបដែលត្រូវរក៖ \\( P(A) = \\frac{30}{56} = \\frac{15}{28} \\approx 0.5357 \\) ។</p>
              </div>
            </div>
          </div>
        `,
      },
    ],
  },
  {
    id: 'doc-2',
    title: 'សៀវភៅរូបមន្តសង្ខេបគណិតវិទ្យា ថ្នាក់ទី១០-១១-១២ (MoEYS Standard)',
    level: 'high',
    levelName: 'វិទ្យាល័យ',
    category: 'textbook',
    categoryName: 'សៀវភៅពុម្ព & រូបមន្ត',
    author: 'លោកគ្រូ ជ្រុន វិសាល',
    desc: 'បណ្តុំរូបមន្តគ្រឹះ ត្រីកោណមាត្រ វ៉ិចទ័រ អាំងតេក្រាល លីមីត និងដេរីវេ ងាយស្រួលរំលឹកមុនពេលប្រឡង។',
    fileType: 'pdf',
    fileSize: '3.8 MB',
    price: 2,
    priceFormatted: '2.00$ (8,000 ៛)',
    dateAdded: '2026-02-10',
    pages: [
      {
        title: 'ជំពូកទី១៖ រូបមន្តត្រីកោណមាត្រសង្ខេប',
        content: `
          <div class="space-y-3 text-xs sm:text-sm">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="p-3.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <span class="font-bold text-indigo-600 dark:text-indigo-400 block mb-1">រូបមន្តគ្រឹះ</span>
                $$\\sin^2 x + \\cos^2 x = 1$$
                $$\\tan x = \\frac{\\sin x}{\\cos x}, \\quad 1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$$
              </div>
              <div class="p-3.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <span class="font-bold text-indigo-600 dark:text-indigo-400 block mb-1">រូបមន្តមុំទ្វេ</span>
                $$\\sin 2x = 2\\sin x \\cos x$$
                $$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1$$
              </div>
            </div>
          </div>
        `,
      },
      {
        title: 'ជំពូកទី២៖ រូបមន្តដេរីវេ និងលីមីតគ្រឹះ',
        content: `
          <div class="space-y-3 text-xs sm:text-sm">
            <div class="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
              <span class="font-bold text-emerald-600 dark:text-emerald-400 block">ដេរីវេនៃអនុគមន៍សំខាន់ៗ</span>
              $$(x^n)' = n x^{n-1}, \\quad (e^u)' = u' e^u, \\quad (\\ln |u|)' = \\frac{u'}{u}$$
              $$(\\sin u)' = u' \\cos u, \\quad (\\cos u)' = -u' \\sin u$$
            </div>
          </div>
        `,
      },
    ],
  },
  {
    id: 'doc-3',
    title: 'សន្លឹកកិច្ចការអនុវត្តសមីការដឺក្រេទី២ ថ្នាក់ទី៩ (Grade 9 Algebra Worksheet)',
    level: 'junior',
    levelName: 'ថ្នាក់ទី៩',
    category: 'worksheet',
    categoryName: 'សន្លឹកកិច្ចការ',
    author: 'លោកគ្រូ ជ្រុន វិសាល',
    desc: 'សន្លឹកលំហាត់សម្រាប់សិស្សអនុវត្តគណនាឌីសគ្រីមីណង់ ដីលតា (Delta) និងការដោះស្រាយបញ្ហាជាក់ស្តែង។',
    fileType: 'pdf',
    fileSize: '1.2 MB',
    price: 2,
    priceFormatted: '2.00$ (8,000 ៛)',
    dateAdded: '2026-03-01',
    pages: [
      {
        title: 'សន្លឹកកិច្ចការ៖ ឌីសគ្រីមីណង់ និងការដោះស្រាយសមីការ',
        content: `
          <div class="space-y-3 text-xs sm:text-sm">
            <div class="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <h4 class="font-bold text-indigo-600 mb-2">ទម្រង់ទូទៅ៖ \\( ax^2 + bx + c = 0 \\quad (a \\neq 0) \\)</h4>
              $$\\Delta = b^2 - 4ac$$
              <ul class="list-disc list-inside space-y-1 mt-2 text-slate-600 dark:text-slate-300">
                <li>បើ \\( \\Delta > 0 \\) ៖ សមីការមានឫសពីរផ្សេងគ្នា \\( x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} \\)</li>
                <li>បើ \\( \\Delta = 0 \\) ៖ សមីការមានឫសឌុប \\( x_0 = -\\frac{b}{2a} \\)</li>
                <li>បើ \\( \\Delta < 0 \\) ៖ សមីការគ្មានឫសក្នុងសំណុំ \\( \\mathbb{R} \\) ទេ</li>
              </ul>
            </div>
          </div>
        `,
      },
    ],
  },
];

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'les-1',
    title: 'អាំងតេក្រាល និងការគណនាផ្ទៃក្រឡា (Integrals & Area Calculation)',
    level: 'high',
    levelName: 'ថ្នាក់ទី១២',
    topic: 'calculus',
    topicName: 'គណិតវិភាគ',
    author: 'លោកគ្រូ ជ្រុន វិសាល',
    desc: 'សិក្សាពីរូបមន្តអាំងតេក្រាលមិនកំណត់ អាំងតេក្រាលដោយផ្នែក និងការគណនាផ្ទៃក្រឡាដែលខណ្ឌដោយខ្សែកោង និងបន្ទាត់។',
    formulas: [
      '\\int x^n dx = \\frac{x^{n+1}}{n+1} + C, \\quad (n \\neq -1)',
      '\\int u\'(x) e^{u(x)} dx = e^{u(x)} + C',
      '\\int u dv = uv - \\int v du',
    ],
    example: '<b>លំហាត់គំរូ៖</b> គណនា \\( I = \\int_0^1 (3x^2 + 2x + 1) dx \\)<br><b>ដំណោះស្រាយ៖</b> \\( F(x) = x^3 + x^2 + x \\Rightarrow I = F(1) - F(0) = (1+1+1) - 0 = 3 \\)។',
  },
  {
    id: 'les-2',
    title: 'សមីការដឺក្រេទី២ និងទ្រឹស្តីបទវ្យែត (Quadratic Equations & Viète)',
    level: 'junior',
    levelName: 'ថ្នាក់ទី៩',
    topic: 'algebra',
    topicName: 'ពិជគណិត',
    author: 'លោកគ្រូ ជ្រុន វិសាល',
    desc: 'ការដោះស្រាយសមីការទម្រង់ ax² + bx + c = 0 តាមរយៈឌីសគ្រីមីណង់ ដីលតា (Delta) និងផលបូក ផលគុណឫស។',
    formulas: [
      '\\Delta = b^2 - 4ac',
      'x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}',
      'S = x_1 + x_2 = -\\frac{b}{a}, \\quad P = x_1 x_2 = \\frac{c}{a}',
    ],
    example: '<b>លំហាត់គំរូ៖</b> ដោះស្រាយ \\( x^2 - 5x + 6 = 0 \\)<br><b>ដំណោះស្រាយ៖</b> \\( \\Delta = (-5)^2 - 4(1)(6) = 25 - 24 = 1 > 0 \\Rightarrow x_1 = \\frac{5+1}{2} = 3, x_2 = \\frac{5-1}{2} = 2 \\)។',
  },
  {
    id: 'les-3',
    title: 'រូបមន្តត្រីកោណមាត្រគ្រឹះ និងមុំផ្គុំ (Trigonometry Fundamentals)',
    level: 'high',
    levelName: 'ថ្នាក់ទី១១',
    topic: 'trigonometry',
    topicName: 'ត្រីកោណមាត្រ',
    author: 'លោកគ្រូ ជ្រុន វិសាល',
    desc: 'ទំនាក់ទំនងមូលដ្ឋានរវាង Sin, Cos, Tan, និងរូបមន្តបំប្លែងផលបូកទៅផលគុណសម្រាប់គណនាកន្សោមត្រីកោណមាត្រ។',
    formulas: [
      '\\sin^2 x + \\cos^2 x = 1',
      '\\tan x = \\frac{\\sin x}{\\cos x}, \\quad 1 + \\tan^2 x = \\frac{1}{\\cos^2 x}',
      '\\cos(a \\pm b) = \\cos a \\cos b \\mp \\sin a \\sin b',
      '\\sin(a \\pm b) = \\sin a \\cos b \\pm \\cos a \\sin b',
    ],
    example: '<b>លំហាត់គំរូ៖</b> បង្ហាញថា \\( (\\sin x + \\cos x)^2 = 1 + \\sin 2x \\)<br><b>ដំណោះស្រាយ៖</b> \\( \\sin^2 x + \\cos^2 x + 2\\sin x \\cos x = 1 + \\sin 2x \\) (ពិត)។',
  },
  {
    id: 'les-4',
    title: 'វ៉ិចទ័រ និងផលគុណស្កាលែក្នុងប្លង់ (Vectors & Dot Product)',
    level: 'high',
    levelName: 'ថ្នាក់ទី១០',
    topic: 'geometry',
    topicName: 'ធរណីមាត្រ',
    author: 'លោកគ្រូ ជ្រុន វិសាល',
    desc: 'ការគណនាប្រវែងវ៉ិចទ័រ ផលគុណស្កាលែ មុំរវាងវ៉ិចទ័រពីរ និងលក្ខខណ្ឌកែងគ្នាក្នុងតម្រុយអរតូណរម៉ាល់។',
    formulas: [
      '\\vec{u} \\cdot \\vec{v} = x x\' + y y\'',
      '\\vec{u} \\cdot \\vec{v} = |\\vec{u}| |\\vec{v}| \\cos(\\vec{u}, \\vec{v})',
      '|\\vec{u}| = \\sqrt{x^2 + y^2}',
    ],
    example: '<b>លំហាត់គំរូ៖</b> គណនាផលគុណស្កាលែនៃ \\( \\vec{u}(2, 3) \\) និង \\( \\vec{v}(4, -1) \\)<br><b>ដំណោះស្រាយ៖</b> \\( \\vec{u} \\cdot \\vec{v} = (2)(4) + (3)(-1) = 8 - 3 = 5 \\)។',
  },
  {
    id: 'les-5',
    title: 'ទ្រឹស្តីបទពីតាក័រ និងត្រីកោណកែង (Pythagorean Theorem)',
    level: 'junior',
    levelName: 'ថ្នាក់ទី៨',
    topic: 'geometry',
    topicName: 'ធរណីមាត្រ',
    author: 'លោកគ្រូ ជ្រុន វិសាល',
    desc: 'ទំនាក់ទំនងរវាងអ៊ីប៉ូតេនុស និងជ្រុងជាប់មុំកែងក្នុងត្រីកោណកែង ព្រមទាំងការគណនាចម្ងាយរវាងចំណុចពីរ។',
    formulas: [
      'c^2 = a^2 + b^2 \\quad \\Longleftrightarrow \\quad c = \\sqrt{a^2 + b^2}',
      'a = \\sqrt{c^2 - b^2}, \\quad b = \\sqrt{c^2 - a^2}',
    ],
    example: '<b>លំហាត់គំរូ៖</b> ត្រីកោណកែងមួយមានជ្រុង \\( a = 3\\text{cm}, b = 4\\text{cm} \\)។ គណនាអ៊ីប៉ូតេនុស \\( c \\)។<br><b>ដំណោះស្រាយ៖</b> \\( c = \\sqrt{3^2 + 4^2} = \\sqrt{9+16} = \\sqrt{25} = 5\\text{cm} \\)។',
  },
  {
    id: 'les-6',
    title: 'ប្រូបាប៊ីលីតេ និងការគណនាបន្សំ (Combinations & Probability)',
    level: 'bacii',
    levelName: 'ថ្នាក់ទី១២ (បាក់ឌុប)',
    topic: 'statistics',
    topicName: 'ស្ថិតិ & ប្រូបាប',
    author: 'លោកគ្រូ ជ្រុន វិសាល',
    desc: 'រូបមន្តបន្សំ ចម្លាស់ និងការគណនាប្រូបាបនៃព្រឹត្តិការណ៍ចៃដន្យសម្រាប់វិញ្ញាសាត្រៀមប្រឡងបាក់ឌុប។',
    formulas: [
      'C_n^p = \\frac{n!}{p!(n-p)!}',
      'A_n^p = \\frac{n!}{(n-p)!}',
      'P(A) = \\frac{n(A)}{n(S)} = \\frac{\\text{ចំនួនករណីស្រប}}{\\text{ចំនួនករណីអាច}}',
    ],
    example: '<b>លំហាត់គំរូ៖</b> គណនា \\( C_5^2 \\)<br><b>ដំណោះស្រាយ៖</b> \\( C_5^2 = \\frac{5!}{2!(5-2)!} = \\frac{5 \\times 4}{2 \\times 1} = 10 \\)។',
  },
];

export const INITIAL_QUIZ: QuizQuestion[] = [
  {
    id: 'quiz-1',
    level: 'ថ្នាក់ទី១២ (បាក់ឌុប)',
    topic: 'អាំងតេក្រាល',
    question: 'គណនាអាំងតេក្រាលមិនកំណត់ \\( \\int (3x^2 + 2x) dx \\) តើស្មើនឹងប៉ុន្មាន?',
    options: [
      { text: 'A. \\( x^3 + x^2 + C \\)', correct: true },
      { text: 'B. \\( 6x + 2 + C \\)', correct: false },
      { text: 'C. \\( 3x^3 + 2x^2 + C \\)', correct: false },
      { text: 'D. \\( x^3 + 2x^2 + C \\)', correct: false },
    ],
    explanation: 'តាមរូបមន្ត \\( \\int x^n dx = \\frac{x^{n+1}}{n+1} \\) យើងបាន \\( 3 \\cdot \\frac{x^3}{3} + 2 \\cdot \\frac{x^2}{2} + C = x^3 + x^2 + C \\)។',
  },
  {
    id: 'quiz-2',
    level: 'ថ្នាក់ទី៩',
    topic: 'ពិជគណិត',
    question: 'រកផលបូកឫស \\( S = x_1 + x_2 \\) នៃសមីការ \\( 2x^2 - 8x + 6 = 0 \\) ៖',
    options: [
      { text: 'A. 3', correct: false },
      { text: 'B. 4', correct: true },
      { text: 'C. -4', correct: false },
      { text: 'D. 8', correct: false },
    ],
    explanation: 'តាមរូបមន្តវ្យែត (Viète): \\( S = -\\frac{b}{a} = -\\frac{-8}{2} = 4 \\)។',
  },
  {
    id: 'quiz-3',
    level: 'ថ្នាក់ទី១១',
    topic: 'ត្រីកោណមាត្រ',
    question: 'ប្រសិនបើ \\( \\sin x = \\frac{3}{5} \\) និង \\( 0 < x < \\frac{\\pi}{2} \\) តើតម្លៃ \\( \\cos x \\) ស្មើប៉ុន្មាន?',
    options: [
      { text: 'A. \\( \\frac{4}{5} \\)', correct: true },
      { text: 'B. \\( \\frac{2}{5} \\)', correct: false },
      { text: 'C. \\( -\\frac{4}{5} \\)', correct: false },
      { text: 'D. \\( \\frac{5}{4} \\)', correct: false },
    ],
    explanation: 'តាមរូបមន្ត \\( \\cos^2 x = 1 - \\sin^2 x = 1 - \\left(\\frac{3}{5}\\right)^2 = 1 - \\frac{9}{25} = \\frac{16}{25} \\Rightarrow \\cos x = \\frac{4}{5} \\) (ព្រោះក្នុងកាដ្រង់ទី១)។',
  },
  {
    id: 'quiz-4',
    level: 'ថ្នាក់ទី១០',
    topic: 'ធរណីមាត្រ',
    question: 'រកប្រវែងនៃវ៉ិចទ័រ \\( \\vec{u} = (6, 8) \\) ៖',
    options: [
      { text: 'A. 14', correct: false },
      { text: 'B. 10', correct: true },
      { text: 'C. 100', correct: false },
      { text: 'D. 7', correct: false },
    ],
    explanation: 'តាមរូបមន្តម៉ូឌុលវ៉ិចទ័រ៖ \\( |\\vec{u}| = \\sqrt{x^2 + y^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10 \\)។',
  },
  {
    id: 'quiz-5',
    level: 'ថ្នាក់ទី១២ (បាក់ឌុប)',
    topic: 'ប្រូបាប៊ីលីតេ',
    question: 'គណនាតម្លៃនៃបន្សំ \\( C_6^2 \\) ៖',
    options: [
      { text: 'A. 30', correct: false },
      { text: 'B. 15', correct: true },
      { text: 'C. 12', correct: false },
      { text: 'D. 36', correct: false },
    ],
    explanation: 'តាមរូបមន្ត៖ \\( C_6^2 = \\frac{6 \\times 5}{2 \\times 1} = 15 \\)។',
  },
];

export const INITIAL_STUDENTS: StudentProfile[] = [
  { name: 'ចាន់ សុភា', school: 'វិទ្យាល័យ បាក់ទូក', grade: '12', avatar: '👩‍🎓', xp: 580 },
  { name: 'ហេង ពិសិដ្ឋ', school: 'វិទ្យាល័យ ហ៊ុនសែន តាខ្មៅ', grade: '12', avatar: '👨‍🎓', xp: 460 },
  { name: 'លី ម៉េងហុង', school: 'វិទ្យាល័យ ទួលទំពូង', grade: '11', avatar: '🧑‍🔬', xp: 390 },
  { name: 'សុខ ពិសិដ្ឋ', school: 'វិទ្យាល័យ ព្រះស៊ីសុវត្ថិ', grade: '12', avatar: '👨‍🎓', xp: 240 },
  { name: 'គង់ ចិន្តា', school: 'វិទ្យាល័យ ជា ស៊ីម សាមគ្គី', grade: '10', avatar: '👩‍🎓', xp: 220 },
  { name: 'វណ្ណ ពិសី', school: 'វិទ្យាល័យ ព្រះយុគន្ធរ', grade: '9', avatar: '⭐', xp: 180 },
];
