// Конфигурация Tailwind CSS
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                bgDark: '#0b0f19',
                surface: '#0d1117',
                surfaceCard: '#111622',
                borderSubtle: 'rgba(255, 255, 255, 0.08)',
                accentBlue: '#3b82f6',
                accentIndigo: '#6366f1',
                accentEmerald: '#10b981',
            }
        }
    }
};

// Данные для переключателя примеров кода и эталонных SVG-блок-схем по ГОСТ 19.701-90
const examples = {
    sum: {
        filename: 'sum_array.c → flowchart.svg',
        fnLabel: 'sum_array()',
        nodes: 9,
        code: `<span class="tok-prep">#include &lt;stdio.h&gt;</span>

<span class="tok-type">int</span> <span class="tok-fn">sum_array</span>(<span class="tok-type">const int</span> *arr, <span class="tok-type">size_t</span> n) {
    <span class="tok-type">int</span> sum = <span class="tok-num">0</span>;
    <span class="tok-kw">for</span> (<span class="tok-type">size_t</span> i = <span class="tok-num">0</span>; i &lt; n; i++) {
        sum += arr[i];
    }
    <span class="tok-kw">return</span> sum;
}

<span class="tok-type">int</span> <span class="tok-fn">main</span>(<span class="tok-type">void</span>) {
    <span class="tok-type">int</span> data[] = {<span class="tok-num">3</span>, <span class="tok-num">7</span>, <span class="tok-num">2</span>, <span class="tok-num">9</span>, <span class="tok-num">5</span>};
    <span class="tok-type">size_t</span> n = <span class="tok-kw">sizeof</span>(data) / <span class="tok-kw">sizeof</span>(data[<span class="tok-num">0</span>]);

    <span class="tok-fn">printf</span>(<span class="tok-str">"Sum: %d\n"</span>, <span class="tok-fn">sum_array</span>(data, n));
    <span class="tok-kw">return</span> <span class="tok-num">0</span>;
}`,
        captionMain: 'Точка входа main(): инициализация и вывод результата',
        captionFn: 'Подпрограмма sum_array(arr, n): цикл накопления суммы',
        svgMain: `
        <svg viewBox="0 0 380 330" class="w-full max-w-[380px] h-auto" xmlns="http://www.w3.org/2000/svg">
            <!-- Начало -->
            <rect x="125" y="16" width="130" height="44" rx="22" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="42" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="13">Начало</text>
            <line x1="190" y1="60" x2="190" y2="86" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Процесс (2 строки) -->
            <rect x="40" y="86" width="300" height="62" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="112" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12">data := {3, 7, 2, 9, 5}</text>
            <text x="190" y="132" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="11.5">n := sizeof(data) / sizeof(data[0])</text>
            <line x1="190" y1="148" x2="190" y2="174" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Параллелограмм (ввод/вывод) -->
            <polygon points="56,174 344,174 324,232 36,232" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="207" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="12.5">Вывод "Sum:", sum_array(data, n)</text>
            <line x1="190" y1="232" x2="190" y2="258" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Конец -->
            <rect x="125" y="258" width="130" height="44" rx="22" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="284" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="13">Конец</text>
        </svg>`,
        svgFn: `
        <svg viewBox="0 0 380 410" class="w-full max-w-[380px] h-auto" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="arr-sum" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#ffffff"/>
                </marker>
            </defs>
            <!-- Терминатор sum_array(arr, n) -->
            <rect x="95" y="16" width="190" height="44" rx="22" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="42" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5">sum_array(arr, n)</text>
            <line x1="190" y1="60" x2="190" y2="86" stroke="#ffffff" stroke-width="1.5"/>

            <!-- sum := 0 -->
            <rect x="105" y="86" width="170" height="48" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="114" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5">sum := 0</text>
            <line x1="190" y1="134" x2="190" y2="160" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Шестиугольник цикла i := 0, n - 1 -->
            <polygon points="118,160 262,160 288,188 262,216 118,216 92,188" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="192" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5">i := 0, n - 1</text>
            <line x1="190" y1="216" x2="190" y2="244" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Тело цикла sum := sum + arr[i] -->
            <rect x="85" y="244" width="210" height="48" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="272" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5">sum := sum + arr[i]</text>

            <!-- Возврат цикла в левую вершину шестиугольника -->
            <polyline points="190,292 190,312 48,312 48,188 90,188" fill="none" stroke="#ffffff" stroke-width="1.5" marker-end="url(#arr-sum)"/>

            <!-- Выход из цикла справа -> вниз -> к терминатору -->
            <polyline points="288,188 332,188 332,332 190,332 190,350" fill="none" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Терминатор Возврат sum -->
            <rect x="115" y="350" width="150" height="44" rx="22" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="376" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="13">Возврат sum</text>
        </svg>`
    },
    max: {
        filename: 'find_max.c → flowchart.svg',
        fnLabel: 'find_max()',
        nodes: 11,
        code: `<span class="tok-prep">#include &lt;stdio.h&gt;</span>

<span class="tok-type">int</span> <span class="tok-fn">find_max</span>(<span class="tok-type">const int</span> *arr, <span class="tok-type">size_t</span> n) {
    <span class="tok-type">int</span> max = arr[<span class="tok-num">0</span>];
    <span class="tok-kw">for</span> (<span class="tok-type">size_t</span> i = <span class="tok-num">1</span>; i &lt; n; i++) {
        <span class="tok-kw">if</span> (arr[i] &gt; max) {
            max = arr[i];
        }
    }
    <span class="tok-kw">return</span> max;
}

<span class="tok-type">int</span> <span class="tok-fn">main</span>(<span class="tok-type">void</span>) {
    <span class="tok-type">int</span> data[] = {<span class="tok-num">3</span>, <span class="tok-num">7</span>, <span class="tok-num">2</span>, <span class="tok-num">9</span>, <span class="tok-num">5</span>};
    <span class="tok-type">size_t</span> n = <span class="tok-kw">sizeof</span>(data) / <span class="tok-kw">sizeof</span>(data[<span class="tok-num">0</span>]);

    <span class="tok-fn">printf</span>(<span class="tok-str">"Max: %d\n"</span>, <span class="tok-fn">find_max</span>(data, n));
    <span class="tok-kw">return</span> <span class="tok-num">0</span>;
}`,
        captionMain: 'Точка входа main(): инициализация и вывод результата',
        captionFn: 'Подпрограмма find_max(arr, n): цикл с ветвлением if',
        svgMain: `
        <svg viewBox="0 0 380 330" class="w-full max-w-[380px] h-auto" xmlns="http://www.w3.org/2000/svg">
            <!-- Начало -->
            <rect x="125" y="16" width="130" height="44" rx="22" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="42" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="13">Начало</text>
            <line x1="190" y1="60" x2="190" y2="86" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Процесс (2 строки) -->
            <rect x="40" y="86" width="300" height="62" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="112" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12">data := {3, 7, 2, 9, 5}</text>
            <text x="190" y="132" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="11.5">n := sizeof(data) / sizeof(data[0])</text>
            <line x1="190" y1="148" x2="190" y2="174" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Параллелограмм (ввод/вывод) -->
            <polygon points="56,174 344,174 324,232 36,232" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="207" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="12.5">Вывод "Max:", find_max(data, n)</text>
            <line x1="190" y1="232" x2="190" y2="258" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Конец -->
            <rect x="125" y="258" width="130" height="44" rx="22" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="190" y="284" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="13">Конец</text>
        </svg>`,
        svgFn: `
        <svg viewBox="0 0 420 500" class="w-full max-w-[420px] h-auto" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="arr-max" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#ffffff"/>
                </marker>
            </defs>
            <!-- Терминатор find_max(arr, n) -->
            <rect x="105" y="14" width="190" height="42" rx="21" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="200" y="39" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5">find_max(arr, n)</text>
            <line x1="200" y1="56" x2="200" y2="80" stroke="#ffffff" stroke-width="1.5"/>

            <!-- max := arr[0] -->
            <rect x="120" y="80" width="160" height="44" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="200" y="106" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5">max := arr[0]</text>
            <line x1="200" y1="124" x2="200" y2="148" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Шестиугольник цикла i := 1, n - 1 -->
            <polygon points="128,148 272,148 296,174 272,200 128,200 104,174" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="200" y="178" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5">i := 1, n - 1</text>
            <line x1="200" y1="200" x2="200" y2="226" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Ромб условия arr[i] > max -->
            <polygon points="200,226 290,262 200,298 110,262" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="200" y="266" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12">arr[i] &gt; max</text>

            <!-- Правая ветка "+" -->
            <text x="298" y="254" fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="600">+</text>
            <polyline points="290,262 315,262 315,316" fill="none" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Блок max := arr[i] -->
            <rect x="242" y="316" width="146" height="44" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="315" y="342" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12">max := arr[i]</text>

            <!-- Левая ветка (нет) и слияние -->
            <polyline points="110,262 84,262 84,380 315,380 315,360" fill="none" stroke="#ffffff" stroke-width="1.5"/>

            <!-- От точки слияния обратно к левой вершине цикла -->
            <polyline points="200,380 200,400 44,400 44,174 102,174" fill="none" stroke="#ffffff" stroke-width="1.5" marker-end="url(#arr-max)"/>

            <!-- Выход из цикла справа -> вниз -> к терминатору -->
            <polyline points="296,174 402,174 402,424 200,424 200,444" fill="none" stroke="#ffffff" stroke-width="1.5"/>

            <!-- Терминатор Возврат max -->
            <rect x="125" y="444" width="150" height="42" rx="21" fill="#0c0c0d" stroke="#ffffff" stroke-width="1.5"/>
            <text x="200" y="469" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="13">Возврат max</text>
        </svg>`
    }
};

document.addEventListener('DOMContentLoaded', () => {
    let currentExample = 'sum';
    let currentSubview = 'fn';

    const codePreview = document.getElementById('code-preview');
    const flowchartContainer = document.getElementById('flowchart-container');
    const demoFilename = document.getElementById('demo-filename');
    const nodeCount = document.getElementById('node-count');
    const subviewCaption = document.getElementById('subview-caption');
    const demoTabs = document.querySelectorAll('.demo-tab');
    const subviewTabs = document.querySelectorAll('.subview-tab');

    function renderExample(key, subview = currentSubview) {
        const ex = examples[key];
        if (!ex) return;

        currentExample = key;
        currentSubview = subview;

        codePreview.innerHTML = ex.code;
        flowchartContainer.innerHTML = subview === 'main' ? ex.svgMain : ex.svgFn;
        demoFilename.textContent = ex.filename;
        nodeCount.textContent = ex.nodes;
        subviewCaption.textContent = subview === 'main' ? ex.captionMain : ex.captionFn;

        demoTabs.forEach(btn => {
            const isActive = btn.dataset.example === key;
            btn.classList.toggle('bg-indigo-600', isActive);
            btn.classList.toggle('text-white', isActive);
            btn.classList.toggle('shadow', isActive);
            btn.classList.toggle('text-slate-400', !isActive);
        });

        subviewTabs.forEach(btn => {
            if (btn.dataset.subview === 'fn') {
                btn.textContent = ex.fnLabel;
            }
            const isActive = btn.dataset.subview === subview;
            btn.classList.toggle('bg-white/10', isActive);
            btn.classList.toggle('text-white', isActive);
            btn.classList.toggle('text-slate-400', !isActive);
        });
    }

    demoTabs.forEach(btn => {
        btn.addEventListener('click', () => renderExample(btn.dataset.example, currentSubview));
    });

    subviewTabs.forEach(btn => {
        btn.addEventListener('click', () => renderExample(currentExample, btn.dataset.subview));
    });

    // Мобильное меню
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIconOpen = document.getElementById('menu-icon-open');
    const menuIconClose = document.getElementById('menu-icon-close');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            menuIconOpen.classList.toggle('hidden');
            menuIconClose.classList.toggle('hidden');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuIconOpen.classList.remove('hidden');
                menuIconClose.classList.add('hidden');
            });
        });
    }

    // Инициализация первого примера
    renderExample('sum', 'fn');
});