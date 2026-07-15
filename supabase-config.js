// ============================================================
// CONFIGURATION SUPABASE
// Remplacez les deux valeurs ci-dessous par celles de votre projet
// Supabase : Project Settings > API > Project URL / anon public key
// ============================================================
const SUPABASE_URL = "https://supabase.com/dashboard/project/hvfkjrwmnptzfsfbdqpy/settings/api-keys";
const SUPABASE_ANON_KEY = "sb_publishable__Ov30VYzAhxMxD126KcA_Q_7ThnTrte";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const SUIVI_ETAPES = [
    "Démolition & Préparation",
    "Gros Œuvre",
    "Plomberie & Électricité",
    "Finitions & Peinture",
    "Ameublement & Décoration",
    "Livraison"
];
