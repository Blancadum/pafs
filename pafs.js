// Definición de las 14 personas con sus colores diferenciados
const people = [
    {
        id: 'blanca',
        name: 'BLANCA',
        cycle: 'DAW',
        accent: '#0284c7',
        bg: '#e0f2fe',
        border: '#7dd3fc',
        text: '#0c4a6e',
        isDark: false,
        avatar: '👩‍💻'
    },
    {
        id: 'miriam',
        name: 'MIRIAM',
        cycle: 'ASIX',
        accent: '#eab308',
        bg: '#fef9c3',
        border: '#fde047',
        text: '#713f12',
        isDark: false,
        avatar: '👩‍💼'
    },
    {
        id: 'paula',
        name: 'PAULA',
        cycle: 'ASIX',
        accent: '#16a34a',
        bg: '#dcfce7',
        border: '#86efac',
        text: '#14532d',
        isDark: false,
        avatar: '👩‍🔬'
    },
    {
        id: 'josep',
        name: 'JOSEP',
        cycle: 'DAW',
        accent: '#18181b',
        bg: '#27272a',
        border: '#3f3f46',
        text: '#f4f4f5',
        isDark: true,
        avatar: '🧑‍💻'
    },
    {
        id: 'isamar',
        name: 'ISAMAR',
        cycle: 'DAW',
        accent: '#7e22ce',
        bg: '#f3e8ff',
        border: '#d8b4fe',
        text: '#4c1d95',
        isDark: false,
        avatar: '👩‍🎓'
    },
    {
        id: 'andy',
        name: 'ANDY',
        cycle: 'DAM',
        accent: '#ea580c',
        bg: '#ffedd5',
        border: '#fdba74',
        text: '#7c2d12',
        isDark: false,
        avatar: '🧑‍🚀'
    },
    {
        id: 'lore',
        name: 'LÖRO',
        cycle: 'DAM',
        accent: '#db2777',
        bg: '#fce7f3',
        border: '#f9a8d4',
        text: '#831843',
        isDark: false,
        avatar: '👩‍🎨'
    },
    {
        id: 'helia',
        name: 'HELIA',
        cycle: 'DAW/DAM',
        accent: '#0d9488',
        bg: '#ccfbf1',
        border: '#5eead4',
        text: '#134e4a',
        isDark: false,
        avatar: '👩‍💻'
    },
    {
        id: 'noe',
        name: 'NOE',
        cycle: 'DAW/DAM',
        accent: '#4f46e5',
        bg: '#e0e7ff',
        border: '#a5b4fc',
        text: '#312e81',
        isDark: false,
        avatar: '🧑‍🎓'
    },
    {
        id: 'david',
        name: 'DAVID',
        cycle: 'LOE24',
        accent: '#dc2626',
        bg: '#fee2e2',
        border: '#fca5a5',
        text: '#7f1d1d',
        isDark: false,
        avatar: '👨‍🎓'
    },
    {
        id: 'esther',
        name: 'ESTHER',
        cycle: 'DAM',
        accent: '#0891b2',
        bg: '#cffafe',
        border: '#67e8f9',
        text: '#164e63',
        isDark: false,
        avatar: '👩‍💻'
    },
    {
        id: 'lola',
        name: 'LOLA',
        cycle: 'DAW',
        accent: '#b45309',
        bg: '#fef3c7',
        border: '#fcd34d',
        text: '#78350f',
        isDark: false,
        avatar: '👩‍💻'
    },
    {
        id: 'georgi',
        name: 'GEORGI',
        cycle: 'ASIX',
        accent: '#65a30d',
        bg: '#ecfccb',
        border: '#bef264',
        text: '#365314',
        isDark: false,
        avatar: '👨‍💻'
    },
    {
        id: 'matias',
        name: 'MATÍAS',
        cycle: 'DAW',
        accent: '#0284c7',
        bg: '#e0f2fe',
        border: '#7dd3fc',
        text: '#0c4a6e',
        isDark: false,
        avatar: '🧑‍💻'
    }
];

// Datos actualizados por franja horaria para las 14 personas
const scheduleData = [
    {
        time: '08:30 – 10:20',
        label: '1ª Franja • Mañana',
        isLunch: false,
        summary: {
            title: 'Entrada de 9 • 2 en Interfícies y 2 en Sistemes',
            desc: 'Andy y Löro coinciden en Desenvolupament d\'Interfícies (DAM_0488); Helia y Noe en Sistemes (DA2_0483); entran también Blanca, Miriam, David, Esther y Georgi (ISO). Paula, Josep, Isamar, Lola y Matías libres.',
            type: 'exam'
        },
        slots: {
            blanca: {
                subject: "Desplegament d'Aplicacions Web",
                code: 'DAW_0614',
                free: false,
                badge: '⏰ Mismo turno: 9 personas entran a las 08:30',
                badgeType: 'time'
            },
            miriam: {
                subject: 'Seguretat i Alta Disponibilitat',
                code: 'ASX_0378',
                free: false,
                badge: '⏰ Mismo turno: 9 personas entran a las 08:30',
                badgeType: 'time'
            },
            paula: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Paula, Josep, Isamar, Lola y Matías', badgeType: 'free' },
            josep: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Paula, Josep, Isamar, Lola y Matías', badgeType: 'free' },
            isamar: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Paula, Josep, Isamar, Lola y Matías', badgeType: 'free' },
            andy: {
                subject: "Desenvolupament d'Interfícies",
                code: 'DAM_0488',
                free: false,
                badge: '🤝 Mismo examen: Andy y Löro',
                badgeType: 'exam-pair'
            },
            lore: {
                subject: "Desenvolupament d'Interfícies",
                code: 'DAM_0488',
                free: false,
                badge: '🤝 Mismo examen: Andy y Löro',
                badgeType: 'exam-pair'
            },
            helia: {
                subject: 'Sistemes Informàtics',
                code: 'DA2_0483',
                free: false,
                badge: '🤝 Mismo examen: Helia y Noe',
                badgeType: 'exam'
            },
            noe: {
                subject: 'Sistemes Informàtics',
                code: 'DA2_0483',
                free: false,
                badge: '🤝 Mismo examen: Helia y Noe',
                badgeType: 'exam'
            },
            david: {
                subject: 'Examen (Asignatura por confirmar)',
                code: 'Turno 08:30',
                free: false,
                badge: '⏰ Mismo turno: 9 personas entran a las 08:30',
                badgeType: 'time'
            },
            esther: {
                subject: 'Programació Multimèdia i Dispositius Mòbils',
                code: 'DAM_0489',
                free: false,
                badge: '⏰ Mismo turno: 9 personas entran a las 08:30',
                badgeType: 'time'
            },
            lola: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Paula, Josep, Isamar, Lola y Matías', badgeType: 'free' },
            georgi: {
                subject: 'Implantació de Sistemes Operatius',
                code: 'ASX_0369',
                free: false,
                badge: '⏰ Mismo turno: 9 personas entran a las 08:30',
                badgeType: 'time'
            },
            matias: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Paula, Josep, Isamar, Lola y Matías', badgeType: 'free' }
        }
    },
    {
        time: '10:30 – 12:20',
        label: '2ª Franja • Media mañana',
        isLunch: false,
        summary: {
            title: 'Paula en examen • 13 libres',
            desc: 'Paula hace Sistemes Operatius (ASIX); los 9 de primera hora (Blanca, Miriam, Andy, Löro, Helia, Noe, David, Esther y Georgi) salen juntos a las 10:20, y Josep, Isamar, Lola y Matías siguen libres.',
            type: 'free'
        },
        slots: {
            blanca: { subject: 'Libre (desde 10:20)', code: '', free: true, badge: '☕ Libres juntos (13 personas)', badgeType: 'free' },
            miriam: { subject: 'Libre (desde 10:20)', code: '', free: true, badge: '☕ Libres juntos (13 personas)', badgeType: 'free' },
            paula: {
                subject: 'Administració de Sistemes Operatius',
                code: 'ASX_0374',
                free: false,
                badge: 'Examen individual (ASIX)',
                badgeType: 'solo'
            },
            josep: { subject: 'Libre', code: '', free: true, badge: '☕ Libre (13 personas)', badgeType: 'free' },
            isamar: { subject: 'Libre', code: '', free: true, badge: '☕ Libre (13 personas)', badgeType: 'free' },
            andy: { subject: 'Libre (desde 10:20)', code: '', free: true, badge: '☕ Libres juntos (13 personas)', badgeType: 'free' },
            lore: { subject: 'Libre (desde 10:20)', code: '', free: true, badge: '☕ Libres juntos (13 personas)', badgeType: 'free' },
            helia: { subject: 'Libre (desde 10:20)', code: '', free: true, badge: '☕ Libres juntos (13 personas)', badgeType: 'free' },
            noe: { subject: 'Libre (desde 10:20)', code: '', free: true, badge: '☕ Libres juntos (13 personas)', badgeType: 'free' },
            david: { subject: 'Libre (desde 10:20)', code: '', free: true, badge: '☕ Libres juntos (13 personas)', badgeType: 'free' },
            esther: { subject: 'Libre (desde 10:20)', code: '', free: true, badge: '☕ Libres juntos (13 personas)', badgeType: 'free' },
            lola: { subject: 'Libre', code: '', free: true, badge: '☕ Libre (13 personas)', badgeType: 'free' },
            georgi: { subject: 'Libre (desde 10:20)', code: '', free: true, badge: '☕ Libres juntos (13 personas)', badgeType: 'free' },
            matias: { subject: 'Libre', code: '', free: true, badge: '☕ Libre (13 personas)', badgeType: 'free' }
        }
    },
    {
        time: '12:30 – 14:00',
        label: '3ª Franja • Mediodía',
        isLunch: false,
        summary: {
            title: '5 en IPO2 • 2 en IPO1 • 6 libres juntos',
            desc: 'Mismo examen IPO2 (Blanca, Paula, Isamar, Andy y Esther); Josep y Matías coinciden en IPO1, y Lola hace Sostenibilitat (TRX_SASP). Miriam, Löro, Helia, Noe, David y Georgi libres juntos.',
            type: 'exam'
        },
        slots: {
            blanca: {
                subject: "Itinerari Personal per a l'Ocupabilitat II",
                code: 'TRS_IPO2',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Paula, Isamar, Andy y Esther',
                badgeType: 'exam'
            },
            miriam: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Miriam, Löro, Helia, Noe, David y Georgi', badgeType: 'free' },
            paula: {
                subject: "Itinerari Personal per a l'Ocupabilitat II",
                code: 'TRS_IPO2',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Paula, Isamar, Andy y Esther',
                badgeType: 'exam'
            },
            josep: {
                subject: "Itinerari Personal per a l'Ocupabilitat I",
                code: 'TRS_IPO1',
                free: false,
                badge: '🤝 Mismo examen: Josep y Matías',
                badgeType: 'exam-pair'
            },
            isamar: {
                subject: "Itinerari Personal per a l'Ocupabilitat II",
                code: 'TRS_IPO2',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Paula, Isamar, Andy y Esther',
                badgeType: 'exam'
            },
            andy: {
                subject: "Itinerari Personal per a l'Ocupabilitat II",
                code: 'TRS_IPO2',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Paula, Isamar, Andy y Esther',
                badgeType: 'exam'
            },
            lore: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Miriam, Löro, Helia, Noe, David y Georgi', badgeType: 'free' },
            helia: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Miriam, Löro, Helia, Noe, David y Georgi', badgeType: 'free' },
            noe: { subject: 'Libre (termina a las 10:20)', code: '', free: true, badge: '☕ Libres: Miriam, Löro, Helia, Noe, David y Georgi', badgeType: 'free' },
            david: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Miriam, Löro, Helia, Noe, David y Georgi', badgeType: 'free' },
            esther: {
                subject: "Itinerari Personal per a l'Ocupabilitat II",
                code: 'TRS_IPO2',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Paula, Isamar, Andy y Esther',
                badgeType: 'exam'
            },
            lola: {
                subject: 'Sostenibilitat Aplicada al Sistema Productiu',
                code: 'TRX_SASP',
                free: false,
                badge: '⏰ Mismo turno (Sostenibilitat)',
                badgeType: 'time'
            },
            georgi: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Miriam, Löro, Helia, Noe, David y Georgi', badgeType: 'free' },
            matias: {
                subject: "Itinerari Personal per a l'Ocupabilitat I",
                code: 'TRS_IPO1',
                free: false,
                badge: '🤝 Mismo examen: Josep y Matías',
                badgeType: 'exam-pair'
            }
        }
    },
    {
        time: '14:00 – 15:00',
        label: 'Pausa Comida',
        isLunch: true,
        summary: {
            title: '¡LOS 14 JUNTOS!',
            desc: 'Pausa para comer de todo el grupo. Es la única hora en la que coincidís los 14 libres a la vez.',
            type: 'lunch'
        },
        slots: {
            blanca: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            miriam: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            paula: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            josep: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            isamar: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            andy: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            lore: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            helia: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            noe: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            david: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            esther: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            lola: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            georgi: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' },
            matias: { subject: 'Libre / Pausa comida', code: '', free: true, badge: '🍕 Comida: ¡LOS 14 JUNTOS!', badgeType: 'lunch' }
        }
    },
    {
        time: '15:00 – 16:50',
        label: '4ª Franja • Tarde 1',
        isLunch: false,
        summary: {
            title: '¡11 en examen • 3 libres juntos!',
            desc: '5 en Entorns (Blanca, Josep, Isamar, Andy, Löro), 2 en Programació (Helia, Lola), 2 en Xarxes (Miriam, Georgi), Paula en Python y David en examen. Noe, Esther y Matías libres juntos.',
            type: 'exam'
        },
        slots: {
            blanca: {
                subject: 'Entorns de Desenvolupament',
                code: 'DA2_0487',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Josep, Isamar, Andy y Löro',
                badgeType: 'exam'
            },
            miriam: {
                subject: 'Planificació i Administració de Xarxes',
                code: 'ASX_0370',
                free: false,
                badge: '🤝 Mismo examen: Miriam y Georgi',
                badgeType: 'exam-pair'
            },
            paula: {
                subject: 'Programació en Python',
                code: 'ASX_OA01',
                free: false,
                badge: '⏰ Pleno: 11 en examen a la vez',
                badgeType: 'time'
            },
            josep: {
                subject: 'Entorns de Desenvolupament',
                code: 'DA2_0487',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Josep, Isamar, Andy y Löro',
                badgeType: 'exam'
            },
            isamar: {
                subject: 'Entorns de Desenvolupament',
                code: 'DA2_0487',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Josep, Isamar, Andy y Löro',
                badgeType: 'exam'
            },
            andy: {
                subject: 'Entorns de Desenvolupament',
                code: 'DA2_0487',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Josep, Isamar, Andy y Löro',
                badgeType: 'exam'
            },
            lore: {
                subject: 'Entorns de Desenvolupament',
                code: 'DA2_0487',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Josep, Isamar, Andy y Löro',
                badgeType: 'exam'
            },
            helia: {
                subject: 'Programació',
                code: 'DA2_0485',
                free: false,
                badge: '🤝 Mismo examen: Helia y Lola',
                badgeType: 'exam-pair'
            },
            noe: { subject: 'Libre (termina a las 10:20)', code: '', free: true, badge: '☕ Libres juntos: Noe, Esther y Matías', badgeType: 'free' },
            david: {
                subject: 'Examen (Asignatura por confirmar)',
                code: 'Turno 15:00',
                free: false,
                badge: '⏰ Pleno: 11 en examen a la vez',
                badgeType: 'time'
            },
            esther: { subject: 'Libre', code: '', free: true, badge: '☕ Libres juntos: Noe, Esther y Matías', badgeType: 'free' },
            lola: {
                subject: 'Programació',
                code: 'DA2_0485',
                free: false,
                badge: '🤝 Mismo examen: Helia y Lola',
                badgeType: 'exam-pair'
            },
            georgi: {
                subject: 'Planificació i Administració de Xarxes',
                code: 'ASX_0370',
                free: false,
                badge: '🤝 Mismo examen: Miriam y Georgi',
                badgeType: 'exam-pair'
            },
            matias: { subject: 'Libre', code: '', free: true, badge: '☕ Libres juntos: Noe, Esther y Matías', badgeType: 'free' }
        }
    },
    {
        time: '17:00 – 18:50',
        label: '5ª Franja • Tarde 2',
        isLunch: false,
        summary: {
            title: '2 en Interfícies Web • 2 en Anglès • 2 en Marques • Georgi en Fonaments',
            desc: '2 en Interfícies Web DAW (Blanca, Josep), 2 en Anglès (Löro, Esther), 2 en Llenguatges de Marques (Helia, Lola) y Georgi en Fonaments de Maquinari (ASIX). Miriam, Paula, Isamar, Andy, Noe, David y Matías libres juntos.',
            type: 'exam'
        },
        slots: {
            blanca: {
                subject: "Disseny d'Interfícies Web",
                code: 'DAW_0615',
                free: false,
                badge: '🤝 Mismo examen: Blanca y Josep',
                badgeType: 'exam-pair'
            },
            miriam: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Miriam, Paula, Isamar, Andy, Noe, David y Matías', badgeType: 'free' },
            paula: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Miriam, Paula, Isamar, Andy, Noe, David y Matías', badgeType: 'free' },
            josep: {
                subject: "Disseny d'Interfícies Web",
                code: 'DAW_0615',
                free: false,
                badge: '🤝 Mismo examen: Blanca y Josep',
                badgeType: 'exam-pair'
            },
            isamar: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Miriam, Paula, Isamar, Andy, Noe, David y Matías', badgeType: 'free' },
            andy: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Miriam, Paula, Isamar, Andy, Noe, David y Matías', badgeType: 'free' },
            lore: {
                subject: 'Anglès Professional (GS)',
                code: 'ADD_0179',
                free: false,
                badge: '🤝 Mismo examen: Löro y Esther',
                badgeType: 'exam-pair'
            },
            helia: {
                subject: "Llenguatges de Marques i Sistemes de Gestió d'Informació",
                code: 'ADD_0373',
                free: false,
                badge: '🤝 Mismo examen: Helia y Lola',
                badgeType: 'exam-pair'
            },
            noe: { subject: 'Libre (termina a las 10:20)', code: '', free: true, badge: '☕ Libres: Miriam, Paula, Isamar, Andy, Noe, David y Matías', badgeType: 'free' },
            david: { subject: 'Libre (termina a las 16:50)', code: '', free: true, badge: '☕ Libres: Miriam, Paula, Isamar, Andy, Noe, David y Matías', badgeType: 'free' },
            esther: {
                subject: 'Anglès Professional (GS)',
                code: 'ADD_0179',
                free: false,
                badge: '🤝 Mismo examen: Löro y Esther',
                badgeType: 'exam-pair'
            },
            lola: {
                subject: "Llenguatges de Marques i Sistemes de Gestió d'Informació",
                code: 'ADD_0373',
                free: false,
                badge: '🤝 Mismo examen: Helia y Lola',
                badgeType: 'exam-pair'
            },
            georgi: {
                subject: 'Fonaments de Maquinari',
                code: 'ASX_0371',
                free: false,
                badge: 'Examen individual (ASIX)',
                badgeType: 'solo'
            },
            matias: { subject: 'Libre', code: '', free: true, badge: '☕ Libres: Miriam, Paula, Isamar, Andy, Noe, David y Matías', badgeType: 'free' }
        }
    },
    {
        time: '19:00 – 20:20',
        subtime: '(Paula, Andy, Löro, Esther y Matías hasta 20:50)',
        label: '6ª Franja • Cierre',
        isLunch: false,
        summary: {
            title: '5 en Digitalització • 3 en Accés a Dades',
            desc: '5 en Digitalització (Blanca, Miriam, Josep, Isamar y Lola hasta 20:20); 3 en Accés a Dades (Andy, Löro y Esther), Paula en BBDD y Matías en Bases de Dades hasta 20:50. Helia, Noe, David y Georgi ya terminaron.',
            type: 'exam'
        },
        slots: {
            blanca: {
                subject: 'Digitalització Aplicada als Sectors Productius',
                code: 'TRS_DIGI',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Miriam, Josep, Isamar y Lola',
                badgeType: 'exam'
            },
            miriam: {
                subject: 'Digitalització Aplicada als Sectors Productius',
                code: 'TRS_DIGI',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Miriam, Josep, Isamar y Lola',
                badgeType: 'exam'
            },
            paula: {
                subject: 'Administració de Sistemes Gestors de BBDD',
                code: 'ASX_0377 • Hasta 20:50',
                free: false,
                badge: '⏳ Sale a las 20:50 (con Andy, Löro, Esther y Matías)',
                badgeType: 'late'
            },
            josep: {
                subject: 'Digitalització Aplicada als Sectors Productius',
                code: 'TRS_DIGI',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Miriam, Josep, Isamar y Lola',
                badgeType: 'exam'
            },
            isamar: {
                subject: 'Digitalització Aplicada als Sectors Productius',
                code: 'TRS_DIGI',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Miriam, Josep, Isamar y Lola',
                badgeType: 'exam'
            },
            andy: {
                subject: 'Accés a Dades',
                code: 'DAM_0486 • Hasta 20:50',
                free: false,
                badge: '🤝 Mismo examen: Andy, Löro y Esther (20:50)',
                badgeType: 'exam-pair'
            },
            lore: {
                subject: 'Accés a Dades',
                code: 'DAM_0486 • Hasta 20:50',
                free: false,
                badge: '🤝 Mismo examen: Andy, Löro y Esther (20:50)',
                badgeType: 'exam-pair'
            },
            helia: {
                subject: 'Libre (termina a las 18:50)',
                code: '',
                free: true,
                badge: '🏁 Jornada terminada a las 18:50',
                badgeType: 'finished'
            },
            noe: {
                subject: 'Libre (termina a las 10:20)',
                code: '',
                free: true,
                badge: '🏁 Jornada terminada a las 10:20',
                badgeType: 'finished'
            },
            david: {
                subject: 'Libre (termina a las 16:50)',
                code: '',
                free: true,
                badge: '🏁 Jornada terminada a las 16:50',
                badgeType: 'finished'
            },
            esther: {
                subject: 'Accés a Dades',
                code: 'DAM_0486 • Hasta 20:50',
                free: false,
                badge: '🤝 Mismo examen: Andy, Löro y Esther (20:50)',
                badgeType: 'exam-pair'
            },
            lola: {
                subject: 'Digitalització Aplicada als Sectors Productius',
                code: 'TRS_DIGI',
                free: false,
                badge: '🤝 Mismo examen: Blanca, Miriam, Josep, Isamar y Lola',
                badgeType: 'exam'
            },
            georgi: {
                subject: 'Libre (termina a las 18:50)',
                code: '',
                free: true,
                badge: '🏁 Jornada terminada a las 18:50',
                badgeType: 'finished'
            },
            matias: {
                subject: 'Bases de Dades',
                code: 'DA2_0484 • Hasta 20:50',
                free: false,
                badge: '⏳ Sale a las 20:50 (con Paula, Andy, Löro y Esther)',
                badgeType: 'late'
            }
        }
    }
];

// Estilos de etiquetas internas por tipo
function getBadgeStyle(type, isDarkPerson) {
    if (isDarkPerson) {
        switch (type) {
            case 'exam':
                return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
            case 'exam-pair':
                return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
            case 'lunch':
                return 'bg-amber-500/25 text-amber-200 border-amber-400/50';
            case 'time':
                return 'bg-sky-500/20 text-sky-300 border-sky-500/40';
            default:
                return 'bg-zinc-700/80 text-zinc-300 border-zinc-600';
        }
    } else {
        switch (type) {
            case 'exam':
                return 'bg-emerald-600 text-white border-emerald-700 shadow-xs';
            case 'exam-pair':
                return 'bg-rose-600 text-white border-rose-700 shadow-xs';
            case 'lunch':
                return 'bg-amber-500 text-white border-amber-600 shadow-xs';
            case 'time':
                return 'bg-white/95 text-slate-800 border-slate-300/80';
            case 'late':
                return 'bg-red-100 text-red-800 border-red-300';
            case 'finished':
                return 'bg-teal-100 text-teal-900 border-teal-300';
            default:
                return 'bg-white/85 text-slate-600 border-slate-200/90';
        }
    }
}

// Estado de visualización responsivo
const state = {
    view: document.body.dataset.view || 'grid',
    selectedPeople: new Set(),
    hideFree: false
};

function getActivePeople() {
    if (state.selectedPeople.size === 0) return people;
    return people.filter(p => state.selectedPeople.has(p.id));
}

function getSummaryMeta(type) {
    switch (type) {
        case 'lunch':
            return { bg: 'bg-amber-100', titleColor: 'text-amber-900', icon: '🎉' };
        case 'exam':
            return { bg: 'bg-emerald-50', titleColor: 'text-emerald-900', icon: '🤝' };
        case 'time':
            return { bg: 'bg-sky-50', titleColor: 'text-sky-900', icon: '⏰' };
        default:
            return { bg: 'bg-slate-50', titleColor: 'text-slate-800', icon: '📌' };
    }
}

function getCellBg(person, row, slot) {
    if (row.isLunch) return person.isDark ? '#27272a' : '#fffbeb';
    if (slot.free) return person.isDark ? '#1f1f23' : '#f8fafc';
    return person.bg;
}

function renderSlotContent(person, row, slot) {
    const badgeClasses = getBadgeStyle(slot.badgeType, person.isDark);
    const subjectStyle = `color: ${person.text};`;

    return `
        <div class="relative z-10">
            ${slot.free ? `
                <div class="flex items-center gap-1.5 mt-0.5">
                    <span class="text-xs font-semibold italic px-1.5 py-0.5 rounded ${person.isDark ? 'text-zinc-300 bg-zinc-900/70' : (row.isLunch ? 'text-amber-800' : 'text-slate-500 bg-slate-50/85')}">
                        ${slot.subject}
                    </span>
                </div>
            ` : `
                <div class="font-bold text-xs leading-snug mt-0.5" style="${subjectStyle}">
                    ${slot.subject}
                </div>
                ${slot.code ? `
                    <span class="inline-block mt-1.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold tracking-tight ${person.isDark ? 'bg-zinc-800 text-zinc-300 border border-zinc-600' : 'bg-white/85 text-slate-700 border border-black/10'}">
                        ${slot.code}
                    </span>
                ` : ''}
            `}
        </div>
        <div class="mt-auto pt-1 relative z-10">
            <span class="inline-block w-full text-left px-2 py-1 rounded-md text-[10px] font-semibold leading-tight border ${badgeClasses}">
                ${slot.badge}
            </span>
        </div>
    `;
}

// Renderizado de filtros y controles
function renderControls() {
    document.querySelectorAll('[data-view-btn]').forEach(btn => {
        const isActive = btn.dataset.viewBtn === state.view;
        btn.className = `view-btn flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
            isActive
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
        }`;
    });

    const hideFreeWrap = document.getElementById('hide-free-wrap');
    if (hideFreeWrap) {
        hideFreeWrap.classList.toggle('hidden', state.view === 'grid' || state.view === 'summary');
    }

    const filtersEl = document.getElementById('person-filters');
    if (!filtersEl) return;
    if (state.view === 'summary') {
        filtersEl.classList.add('hidden');
        return;
    }
    filtersEl.classList.remove('hidden');
    const allSelected = state.selectedPeople.size === 0;

    let html = `
        <button type="button" onclick="clearPeopleFilter()"
                class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                    allSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }">
            Todos (${people.length})
        </button>
    `;

    people.forEach(person => {
        const isSelected = state.selectedPeople.has(person.id);
        html += `
            <button type="button" onclick="togglePersonFilter('${person.id}')"
                    class="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer"
                    style="${isSelected
                        ? `background-color: ${person.accent}; color: #ffffff; border-color: ${person.accent};`
                        : `background-color: #ffffff; color: #334155; border-color: #e2e8f0;`}">
                <span>${person.avatar}</span>
                <span>${person.name}</span>
            </button>
        `;
    });

    filtersEl.innerHTML = html;
}

// Renderizado de la cuadrícula completa (Desktop / Impresión)
function renderGrid(forceAll = false) {
    const grid = document.getElementById('schedule-grid');
    const activePeople = forceAll ? people : getActivePeople();
    const count = activePeople.length;

    if (forceAll || count === people.length) {
        grid.style.minWidth = '2400px';
        grid.style.gridTemplateColumns = '130px repeat(14, minmax(145px, 1fr)) 240px';
    } else {
        const minWidth = Math.max(620, 120 + count * 170 + 220);
        grid.style.minWidth = `${minWidth}px`;
        grid.style.gridTemplateColumns = `120px repeat(${count}, minmax(160px, 1fr)) 220px`;
    }

    let html = `
        <div class="bg-slate-900 text-white p-3.5 flex flex-col justify-center items-center border-b border-r border-slate-800 sticky left-0 z-20">
            <span class="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Horario</span>
            <span class="text-sm font-extrabold mt-0.5">Franjas PAF</span>
        </div>
    `;

    activePeople.forEach(person => {
        html += `
            <div data-person-header="${person.id}"
                 class="person-col p-3 border-b border-r flex flex-col items-center justify-center text-center relative"
                 style="background-color: ${person.accent}; border-color: rgba(0,0,0,0.08); color: #ffffff;">
                <div class="text-lg mb-1 bg-white/20 w-8 h-8 rounded-full flex items-center justify-center shadow-inner">
                    ${person.avatar}
                </div>
                <div class="font-extrabold text-xs sm:text-sm tracking-wide leading-tight">${person.name}</div>
                <span class="mt-1 inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/25 text-white">
                    ${person.cycle}
                </span>
            </div>
        `;
    });

    html += `
        <div class="bg-slate-800 text-white p-3.5 flex flex-col justify-center items-center text-center border-b border-l border-slate-700 md:sticky md:right-0 z-20 shadow-[-4px_0_10px_-4px_rgba(0,0,0,0.18)]">
            <span class="text-[11px] uppercase tracking-wider text-amber-400 font-bold">Resumen</span>
            <span class="text-sm font-extrabold mt-0.5">Coincidencias</span>
        </div>
    `;

    scheduleData.forEach((row, rowIndex) => {
        const isLast = rowIndex === scheduleData.length - 1;
        const borderBottomClass = isLast ? '' : 'border-b border-slate-200';

        html += `
            <div class="p-3 ${borderBottomClass} border-r border-slate-200 flex flex-col justify-center items-center text-center sticky left-0 z-10 ${row.isLunch ? 'bg-amber-50' : 'bg-slate-50'}">
                <span class="text-[10px] font-bold uppercase tracking-wider ${row.isLunch ? 'text-amber-600' : 'text-slate-400'} mb-1">
                    ${row.label}
                </span>
                <span class="text-xs sm:text-sm font-extrabold text-slate-900 whitespace-nowrap">
                    ${row.time}
                </span>
                ${row.subtime ? `<span class="text-[10px] font-semibold text-red-600 mt-1 leading-tight">${row.subtime}</span>` : ''}
            </div>
        `;

        activePeople.forEach(person => {
            const slot = row.slots[person.id];
            const showBigX = slot.free && !row.isLunch;
            const cellBg = getCellBg(person, row, slot);

            html += `
                <div data-row="${rowIndex}"
                     data-person="${person.id}"
                     data-free="${slot.free}"
                     class="slot-cell person-col p-2.5 ${borderBottomClass} border-r flex flex-col justify-between gap-2 relative overflow-hidden"
                     style="background-color: ${cellBg}; border-right-color: ${person.isDark ? '#3f3f46' : '#e2e8f0'};">
                    <div class="absolute top-0 left-0 right-0 h-1 opacity-80 z-10" style="background-color: ${person.accent};"></div>
                    ${showBigX ? `
                        <svg class="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                            <line x1="8" y1="10" x2="92" y2="90" stroke="${person.isDark ? '#52525b' : '#cbd5e1'}" stroke-width="3.2" stroke-linecap="round" opacity="0.75" />
                            <line x1="92" y1="10" x2="8" y2="90" stroke="${person.isDark ? '#52525b' : '#cbd5e1'}" stroke-width="3.2" stroke-linecap="round" opacity="0.75" />
                        </svg>
                    ` : ''}
                    ${renderSlotContent(person, row, slot)}
                </div>
            `;
        });

        const summaryMeta = getSummaryMeta(row.summary.type);
        html += `
            <div class="p-3 ${borderBottomClass} border-l border-slate-200 ${summaryMeta.bg} flex flex-col justify-center md:sticky md:right-0 z-10 shadow-[-4px_0_10px_-4px_rgba(0,0,0,0.08)]">
                <div class="flex items-center gap-1.5 font-extrabold text-xs ${summaryMeta.titleColor}">
                    <span>${summaryMeta.icon}</span>
                    <span>${row.summary.title}</span>
                </div>
                <p class="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    ${row.summary.desc}
                </p>
            </div>
        `;
    });

    grid.innerHTML = html;
}

// Vista responsiva por franja horaria
function renderCardsBySlot() {
    const container = document.getElementById('cards-view');
    const activePeople = getActivePeople();

    const html = scheduleData.map(row => {
        const summaryMeta = getSummaryMeta(row.summary.type);
        const visiblePeople = activePeople.filter(p => !(state.hideFree && row.slots[p.id].free && !row.isLunch));

        const cardsHtml = visiblePeople.length === 0
            ? `<p class="text-xs text-slate-500 italic py-2">Todas las personas filtradas tienen esta franja libre.</p>`
            : `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
                ${visiblePeople.map(person => {
                    const slot = row.slots[person.id];
                    const cellBg = getCellBg(person, row, slot);
                    return `
                        <div class="rounded-xl border p-3 flex flex-col justify-between gap-2 relative overflow-hidden"
                             style="background-color: ${cellBg}; border-color: ${person.isDark ? '#3f3f46' : person.border};">
                            <div class="absolute top-0 left-0 right-0 h-1" style="background-color: ${person.accent};"></div>
                            <div class="flex items-center justify-between gap-2 pt-0.5">
                                <div class="flex items-center gap-2 min-w-0">
                                    <span class="w-7 h-7 rounded-full flex items-center justify-center text-sm shrink-0 shadow-xs"
                                          style="background-color: ${person.accent}; color: #ffffff;">
                                        ${person.avatar}
                                    </span>
                                    <span class="font-extrabold text-xs tracking-wide truncate"
                                          style="color: ${person.isDark ? '#f4f4f5' : '#0f172a'};">
                                        ${person.name}
                                    </span>
                                </div>
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0"
                                      style="background-color: ${person.accent}; color: #ffffff;">
                                    ${person.cycle}
                                </span>
                            </div>
                            ${renderSlotContent(person, row, slot)}
                        </div>
                    `;
                }).join('')}
            </div>`;

        return `
            <article class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="p-3.5 sm:p-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 ${row.isLunch ? 'bg-amber-50/70' : 'bg-slate-50/80'}">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-extrabold tracking-tight">
                            ${row.time}
                        </span>
                        <span class="text-xs font-bold uppercase tracking-wider ${row.isLunch ? 'text-amber-700' : 'text-slate-500'}">
                            ${row.label}
                        </span>
                        ${row.subtime ? `<span class="text-[11px] font-semibold text-red-600">${row.subtime}</span>` : ''}
                    </div>
                    <div class="rounded-xl px-3 py-2 ${summaryMeta.bg} border border-black/5 lg:max-w-2xl">
                        <div class="flex items-center gap-1.5 font-extrabold text-xs ${summaryMeta.titleColor}">
                            <span>${summaryMeta.icon}</span>
                            <span>${row.summary.title}</span>
                        </div>
                        <p class="text-[11px] text-slate-600 mt-0.5 leading-relaxed">${row.summary.desc}</p>
                    </div>
                </div>
                <div class="p-3 sm:p-4">
                    ${cardsHtml}
                </div>
            </article>
        `;
    }).join('');

    container.innerHTML = html;
}

// Vista responsiva por persona
function renderCardsByPerson() {
    const container = document.getElementById('cards-view');
    const activePeople = getActivePeople();

    const html = `
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            ${activePeople.map(person => {
                const visibleRows = scheduleData.filter(row => !(state.hideFree && row.slots[person.id].free && !row.isLunch));

                return `
                    <article class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                        <div class="p-3.5 flex items-center justify-between gap-3 text-white"
                             style="background-color: ${person.accent};">
                            <div class="flex items-center gap-2.5 min-w-0">
                                <span class="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-lg shadow-inner shrink-0">
                                    ${person.avatar}
                                </span>
                                <div class="min-w-0">
                                    <h2 class="font-extrabold text-sm tracking-wide truncate">${person.name}</h2>
                                    <p class="text-[11px] text-white/85">Horario completo PAF</p>
                                </div>
                            </div>
                            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/25 shrink-0">
                                ${person.cycle}
                            </span>
                        </div>
                        <div class="p-3 space-y-2.5 flex-1">
                            ${visibleRows.map(row => {
                                const slot = row.slots[person.id];
                                const cellBg = getCellBg(person, row, slot);
                                return `
                                    <div class="rounded-xl border p-2.5 flex flex-col gap-1.5"
                                         style="background-color: ${cellBg}; border-color: ${person.isDark ? '#3f3f46' : person.border};">
                                        <div class="flex items-center justify-between gap-2 text-[11px]">
                                            <span class="font-extrabold ${person.isDark ? 'text-zinc-200' : 'text-slate-900'}">${row.time}</span>
                                            <span class="font-semibold ${person.isDark ? 'text-zinc-400' : 'text-slate-500'}">${row.label}</span>
                                        </div>
                                        ${renderSlotContent(person, row, slot)}
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </article>
                `;
            }).join('')}
        </div>
    `;

    container.innerHTML = html;
}

// Vista Home: Resumen y Coincidencias por Franja
function renderSummaryView() {
    const container = document.getElementById('cards-view');

    const html = `
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-4 py-3.5 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div>
                    <span class="text-[11px] uppercase tracking-wider text-amber-400 font-bold">Resumen del Grupo</span>
                    <h2 class="text-base sm:text-lg font-extrabold tracking-tight">Coincidencias por Franja Horaria</h2>
                </div>
                <span class="text-xs text-slate-300 font-medium">${people.length} compañeros • ${scheduleData.length} franjas</span>
            </div>
            <div class="divide-y divide-slate-200">
                ${scheduleData.map(row => {
                    const summaryMeta = getSummaryMeta(row.summary.type);
                    const inExam = people.filter(p => !row.slots[p.id].free);
                    const freePeople = people.filter(p => row.slots[p.id].free);

                    return `
                        <article class="p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-3.5 md:gap-5 ${row.isLunch ? 'bg-amber-50/40' : 'bg-white'}">
                            <div class="md:w-44 shrink-0 flex flex-row md:flex-col items-center md:items-start justify-between gap-2">
                                <div>
                                    <span class="text-[11px] font-bold uppercase tracking-wider ${row.isLunch ? 'text-amber-600' : 'text-slate-400'} block">
                                        ${row.label}
                                    </span>
                                    <span class="text-base sm:text-lg font-extrabold text-slate-900 whitespace-nowrap">
                                        ${row.time}
                                    </span>
                                    ${row.subtime ? `<span class="block text-[11px] font-semibold text-red-600 mt-0.5">${row.subtime}</span>` : ''}
                                </div>
                                <div class="flex md:mt-2 gap-1.5 flex-wrap">
                                    ${inExam.length > 0 ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-900 text-white">📝 ${inExam.length} examen</span>` : ''}
                                    <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${row.isLunch ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700 border border-slate-200'}">
                                        ${row.isLunch ? '🍕' : '☕'} ${freePeople.length} ${row.isLunch ? 'juntos' : 'libres'}
                                    </span>
                                </div>
                            </div>
                            <div class="flex-1 rounded-xl p-3.5 sm:p-4 border border-black/5 ${summaryMeta.bg}">
                                <div class="flex items-center gap-2 font-extrabold text-sm sm:text-base ${summaryMeta.titleColor}">
                                    <span>${summaryMeta.icon}</span>
                                    <span>${row.summary.title}</span>
                                </div>
                                <p class="text-xs sm:text-sm text-slate-700 mt-1.5 leading-relaxed">
                                    ${row.summary.desc}
                                </p>
                            </div>
                        </article>
                    `;
                }).join('')}
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderApp() {
    renderControls();

    const cardsView = document.getElementById('cards-view');
    const gridView = document.getElementById('grid-view');

    if (state.view === 'grid') {
        cardsView.classList.add('hidden');
        gridView.classList.remove('hidden');
        renderGrid(false);
    } else {
        cardsView.classList.remove('hidden');
        gridView.classList.add('hidden');
        renderGrid(true); // Mantiene la cuadrícula lista para impresión
        if (state.view === 'summary') {
            renderSummaryView();
        } else if (state.view === 'slots') {
            renderCardsBySlot();
        } else {
            renderCardsByPerson();
        }
    }
}

function setView(view) {
    state.view = view;
    renderApp();
}

function togglePersonFilter(personId) {
    if (state.selectedPeople.has(personId)) {
        state.selectedPeople.delete(personId);
    } else {
        state.selectedPeople.add(personId);
    }
    renderApp();
}

function clearPeopleFilter() {
    state.selectedPeople.clear();
    renderApp();
}

function toggleHideFree(checked) {
    state.hideFree = checked;
    renderApp();
}

// Asegurar que al imprimir siempre salgan las 14 personas completas
window.addEventListener('beforeprint', () => renderGrid(true));
window.addEventListener('afterprint', () => {
    if (state.view === 'grid') renderGrid(false);
});

// Inicializar al cargar la página
window.addEventListener('DOMContentLoaded', renderApp);
