export const LANGUAGES = [
    { code: 'es-MX', name: 'Español (México)', flag: '🇲🇽' },
    { code: 'es-ES', name: 'Español (España)', flag: '🇪🇸' },
    { code: 'en-US', name: 'English (US)', flag: '🇺🇸' },
    { code: 'en-GB', name: 'English (UK)', flag: '🇬🇧' },
    { code: 'fr-FR', name: 'Français', flag: '🇫🇷' },
    { code: 'de-DE', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it-IT', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt-BR', name: 'Português (Brasil)', flag: '🇧🇷' },
    { code: 'zh-CN', name: '中文 (Simp)', flag: '🇨🇳' },
    { code: 'ja-JP', name: '日本語', flag: '🇯🇵' },
    { code: 'ko-KR', name: '한국어', flag: '🇰🇷' },
    { code: 'ru-RU', name: 'Русский', flag: '🇷🇺' },
    { code: 'hi-IN', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'ar-SA', name: 'العربية', flag: '🇸🇦' },
];

export const INCOME_KEYWORDS = [
    'ingreso', 'gané', 'recibí', 'nómina', 'depósito', 'deposit', 'income', 'salary', 'earned', 'received', 'pagaron', 'pago',
    'me regalaron', 'me dieron', 'encontré', 'cobré', 'reembolso', 'devolución', 'premio', 'win', 'won', 'found', 'gifted me',
    'me transfirieron', 'cayó la quincena', 'me pagaron', 'me depositaron', 'vendí', 'saqué'
];

export const EXPENSE_KEYWORDS = [
    'gasto', 'gasté', 'compré', 'pagué', 'spent', 'paid', 'bought', 'expense', 'cost',
    'regalé', 'di', 'perdí', 'presté', 'doné', 'invité', 'gave', 'lost', 'lent', 'donated', 'pagar', 'comprar',
    'se me fue', 'le metí', 'cagaste', 'le puse', 'eché', 'chingué', 'chingue'
];

const STOP_WORDS = [
    'de', 'un', 'una', 'el', 'la', 'los', 'las', 'mis', 'mi', 'my', 'the', 'a', 'an',
    'pesos', 'dolares', 'euros', 'mxn', 'usd', 'y', 'and', 'del', 'con', 'para', 'por',
    'varos', 'lucas', 'lanas', 'bolas', 'pavos'
];

const MONTHS_ES = {
    'enero': 0, 'febrero': 1, 'marzo': 2, 'abril': 3, 'mayo': 4, 'junio': 5,
    'julio': 6, 'agosto': 7, 'septiembre': 8, 'octubre': 9, 'noviembre': 10, 'diciembre': 11
};

const MONTHS_EN = {
    'january': 0, 'february': 1, 'march': 2, 'april': 3, 'may': 4, 'june': 5,
    'july': 6, 'august': 7, 'september': 8, 'october': 9, 'november': 10, 'december': 11
};

// CATEGORY INTELLIGENCE
const CATEGORY_MAP = {
    'Auto': ['gasolina', 'gasolinera', 'magna', 'premium', 'litros', 'tanque', 'llantas', 'servicio', 'taller', 'mecanico', 'refacciones', 'coche', 'carro', 'multa', 'estacionamiento', 'parking', 'uber', 'taxi', 'didi', 'peaje', 'caseta', 'auto', 'car'],
    'Comer afuera': ['restaurante', 'tacos', 'pizza', 'sushi', 'hamburguesa', 'cena', 'bar', 'antro', 'mcdonalds', 'starbucks', 'dominos', 'boneless', 'alitas', 'comer', 'desayuno', 'comida corrida', 'torta'],
    'Comida': ['oxxo', 'seven', 'super', 'walmart', 'soriana', 'costco', 'chedraui', 'mercado', 'frutas', 'verduras', 'leche', 'pan', 'huevo', 'tortillas', 'despensa', 'sams', 'groceries'],
    'Ropa': ['ropa', 'pantalon', 'pantalón', 'camisa', 'playera', 'vestido', 'zapatos', 'tenis', 'jeans', 'chamarra', 'sudadera', 'calcetines', 'underwear', 'zara', 'h&m', 'shein'],
    'Casa': ['luz', 'agua', 'internet', 'cfe', 'telmex', 'izzi', 'totalplay', 'gas', 'mantenimiento', 'limpieza', 'renta', 'alquiler', 'infonavit', 'hipoteca', 'mueble'],
    'Salud': ['doctor', 'medicina', 'farmacia', 'consulta', 'dentista', 'hospital', 'simi', 'pastillas', 'jarabe', 'venda'],
    'Mascotas': ['perro', 'gato', 'veterinario', 'croquetas', 'alimento perro', 'whiskas', 'pedigree', 'arena'],
    'Café': ['cafe', 'café', 'starbucks', 'cafetera', 'nespresso', 'capsulas'],
    'Entretenimiento': ['cine', 'netflix', 'spotify', 'juego', 'steam', 'xbox', 'playstation', 'nintendo', 'disney', 'hbomax', 'concierto', 'cinepolis', 'cinemex'],
    'Lujo': ['reloj', 'joya', 'anillo', 'collar', 'perfume', 'bolsa de marca', 'liverpool', 'palacio de hierro'],
};

/**
 * Intelligent categorization based on keywords
 */
const categorize = (rawText) => {
    const lower = rawText.toLowerCase();

    // Check strict mapping first
    for (const [category, keywords] of Object.entries(CATEGORY_MAP)) {
        if (keywords.some(k => lower.includes(k))) {
            return category;
        }
    }

    // Fallback: If no match, return original text capitalized
    if (!rawText || rawText.length < 2) return 'Varios';
    return rawText.charAt(0).toUpperCase() + rawText.slice(1);
};


const normalizeText = (text) => {
    let t = text.toLowerCase();
    t = t.replace(/me eché/g, 'compré');
    t = t.replace(/le metí/g, 'gasté en');
    t = t.replace(/le puse/g, 'gasté en');
    t = t.replace(/me chingué/g, 'compré');
    t = t.replace(/cayó/g, 'recibí');
    t = t.replace(/varos/g, 'pesos');
    t = t.replace(/lanas/g, 'pesos');
    t = t.replace(/bolas/g, 'pesos');
    return t;
};

const detectDate = (text) => {
    const lower = text;
    const today = new Date();
    let detectedDate = new Date();

    const monthNames = [...Object.keys(MONTHS_ES), ...Object.keys(MONTHS_EN)].join('|');
    const absoluteRegex = new RegExp(`(\\d{1,2})\\s(?:de|of)?\\s(${monthNames})`);

    const absMatch = lower.match(absoluteRegex);
    if (absMatch) {
        const day = parseInt(absMatch[1]);
        const monthName = absMatch[2];
        const monthIndex = MONTHS_ES[monthName] !== undefined ? MONTHS_ES[monthName] : MONTHS_EN[monthName];

        if (monthIndex !== undefined) {
            detectedDate.setMonth(monthIndex);
            detectedDate.setDate(day);
            if (detectedDate > today) detectedDate.setFullYear(today.getFullYear() - 1);
            return detectedDate;
        }
    }

    if (lower.includes('ayer') || lower.includes('yesterday')) {
        detectedDate.setDate(today.getDate() - 1);
        return detectedDate;
    }
    if (lower.includes('antier') || lower.includes('anteayer')) {
        detectedDate.setDate(today.getDate() - 2);
        return detectedDate;
    }

    const haceMatch = lower.match(/hace\s(\d+)\s(días|dias|days)/);
    if (haceMatch && haceMatch[1]) {
        const days = parseInt(haceMatch[1]);
        detectedDate.setDate(today.getDate() - days);
        return detectedDate;
    }

    return detectedDate;
};


const parseSingleSegment = (segment) => {
    if (!segment || segment.length < 3) return null;

    const lower = normalizeText(segment.toLowerCase().trim());

    let type = 'expense';
    let amount = 0;
    let category = '';
    let date = detectDate(lower);

    // 1. Detect Type
    const isIncome = INCOME_KEYWORDS.some(k => lower.includes(k));
    const isExpense = EXPENSE_KEYWORDS.some(k => lower.includes(k));

    if (isIncome) type = 'income';
    else if (isExpense) type = 'expense';

    // 2. Detect Amount
    const numberPattern = /[\d]+[.,]?\d*/g;

    let textForAmount = lower;
    const monthNames = [...Object.keys(MONTHS_ES), ...Object.keys(MONTHS_EN)].join('|');
    const dateRegex = new RegExp(`\\d{1,2}\\s(?:de|of)?\\s(?:${monthNames})`, 'gi');
    textForAmount = textForAmount.replace(dateRegex, '');
    textForAmount = textForAmount.replace(/hace\s\d+\s(días|dias)/gi, '');

    const matches = textForAmount.match(numberPattern);
    if (matches) {
        const validNumber = matches.find(m => !isNaN(parseFloat(m.replace(',', '.'))));
        if (validNumber) amount = parseFloat(validNumber.replace(',', '.'));
    }

    if (amount === 0) return null;

    // 3. Detect Category RAW
    const separators = [' en ', ' por ', ' para ', ' on ', ' for '];
    let separatorFound = false;
    let rawCategory = '';

    for (const sep of separators) {
        if (lower.includes(sep)) {
            const parts = lower.split(sep);
            if (parts.length > 1) {
                rawCategory = parts[1].trim();
                separatorFound = true;
                break;
            }
        }
    }

    if (!separatorFound) {
        let cleanText = lower;
        cleanText = cleanText.replace(amount.toString(), '').replace(amount.toLocaleString(), '');
        [...INCOME_KEYWORDS, ...EXPENSE_KEYWORDS].sort((a, b) => b.length - a.length).forEach(k => {
            cleanText = cleanText.replace(k, '');
        });
        cleanText = cleanText.replace(dateRegex, '').replace(/hace\s\d+\s(días|dias)/g, '').replace(/ayer/g, '').replace(/antier/g, '');

        const words = cleanText.split(' ').filter(w => {
            return w.length > 1 && !STOP_WORDS.includes(w) && isNaN(parseFloat(w));
        });

        if (words.length > 0) {
            rawCategory = words.join(' ');
        }
    }

    // Cleanup raw category
    if (separatorFound) {
        rawCategory = rawCategory.replace(amount.toString(), '').replace(amount.toLocaleString(), '').trim();
        rawCategory = rawCategory.replace(dateRegex, '').replace(/hace\s\d+\s(días|dias)/g, '').replace(/ayer/g, '').replace(/antier/g, '').trim();
    }

    // 4. INTELLIGENT CATEGORIZATION
    // Use the categorize function to standardize
    if (type === 'income') {
        category = categorize(rawCategory) === 'Varios' ? 'Ingreso' : categorize(rawCategory); // Could map incomes too
        if (rawCategory && categorize(rawCategory) === 'Varios') category = rawCategory.charAt(0).toUpperCase() + rawCategory.slice(1);
    } else {
        // Try to map to standard category
        const standardCat = categorize(rawCategory);
        if (standardCat !== 'Varios') {
            category = standardCat;
        } else {
            // If no standard map found, use the raw text prettified
            category = rawCategory.charAt(0).toUpperCase() + rawCategory.slice(1);
        }
    }

    if (!category || category.length < 2) category = 'Varios';
    category = category.replace(/[.,;]+$/, '');

    return {
        id: Date.now() + Math.random(),
        type,
        amount,
        category,
        date: date.toISOString()
    };
};

export const parseTransaction = (text) => {
    if (!text) return null;
    const lower = text.toLowerCase();

    const segments = lower.split(/\s+(?:y|e|and|,|\.|;|además|también|luego)\s+/);

    const transactions = [];

    segments.forEach(seg => {
        let parsed = parseSingleSegment(seg);
        if (parsed) {
            transactions.push(parsed);
        }
    });

    if (transactions.length === 0) {
        const single = parseSingleSegment(text);
        if (single) return [single];
    }

    return transactions;
};
