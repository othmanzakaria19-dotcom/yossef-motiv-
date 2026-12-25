import React, { useState } from 'react';
import { Check, Copy, Loader2, Sparkles, Wand2 } from 'lucide-react';
import type { BioAiSuggestion, SiteConfig } from '../types';
import { CATEGORIES } from '../data/catalog';

interface BioAiPanelProps {
  config: SiteConfig;
  onApplyAll: (suggestion: BioAiSuggestion) => void;
  onApplyInstagramOnly: (instagramBio: string) => void;
}

const TONES = ['Pro & Moderne', 'Dynamique & Vente', 'Minimaliste', 'Chaleureux & Local'];
const LANGUAGES = ['Français', 'Darija', 'Arabe', 'Anglais'];

export const BioAiPanel: React.FC<BioAiPanelProps> = ({
  config,
  onApplyAll,
  onApplyInstagramOnly,
}) => {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState(TONES[0]);
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [suggestion, setSuggestion] = useState<BioAiSuggestion | null>(null);
  const [copied, setCopied] = useState(false);
  const [applied, setApplied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setApplied(false);

    try {
      const response = await fetch('/api/ai/bio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          brandName: config.brandName,
          currentSubtitle: config.welcomeSubtitle,
          currentBioAbout: config.bioAbout,
          tone,
          language,
          cities: config.stores.map((s) => s.city),
          categories: CATEGORIES.map((c) => c.label),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(
          typeof data?.error === 'string'
            ? data.error
            : "Impossible de contacter l'assistant IA."
        );
        return;
      }

      if (data?.suggestion) {
        setSuggestion(data.suggestion as BioAiSuggestion);
      } else {
        setError("Réponse invalide de l'assistant IA.");
      }
    } catch {
      setError("Erreur réseau lors de la génération. Vérifiez la connexion.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyIg = async () => {
    if (!suggestion?.instagramBio) return;
    try {
      await navigator.clipboard.writeText(suggestion.instagramBio);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#0A1D37] to-[#132E54] text-white rounded-[22px] p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[12px] bg-[#FF6B00] flex items-center justify-center shrink-0">
            <Sparkles className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <h3 className="text-[15px] font-extrabold leading-tight">
              Assistant IA pour votre Bio
            </h3>
            <p className="text-xs text-white/75">
              Générez un titre, une présentation, vos textes de liens et une bio Instagram.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="ai-bio-lang" className="block text-[11px] font-bold uppercase tracking-[0.06em] text-white/70 mb-1.5">
            Langue
          </label>
          <select
            id="ai-bio-lang"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full h-10 px-3 rounded-[12px] bg-white/10 border border-white/15 text-xs font-semibold text-white outline-none focus:border-[#FF6B00]"
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l} className="text-[#0A1D37]">
                {l}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="ai-bio-tone" className="block text-[11px] font-bold uppercase tracking-[0.06em] text-white/70 mb-1.5">
            Style / Ton
          </label>
          <select
            id="ai-bio-tone"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full h-10 px-3 rounded-[12px] bg-white/10 border border-white/15 text-xs font-semibold text-white outline-none focus:border-[#FF6B00]"
          >
            {TONES.map((t) => (
              <option key={t} value={t} className="text-[#0A1D37]">
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="ai-bio-prompt" className="block text-[11px] font-bold uppercase tracking-[0.06em] text-white/70 mb-1.5">
          Dites à l’IA ce que vous voulez mettre en avant
        </label>
        <textarea
          id="ai-bio-prompt"
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ex. Boutique d'accessoires iPhone & écouteurs QCY, livraison rapide à Casablanca et partout au Maroc, ambiance jeune et motivante..."
          className="w-full p-3 rounded-[12px] bg-white/10 border border-white/15 text-xs text-white placeholder:text-white/45 outline-none focus:border-[#FF6B00]"
        />
      </div>

      <button
        type="button"
        disabled={loading}
        onClick={handleGenerate}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FF6B00] hover:bg-[#E85E00] disabled:opacity-60 text-white text-xs font-bold transition-colors"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Génération en cours...</span>
          </>
        ) : (
          <>
            <Wand2 className="w-4 h-4" />
            <span>Générer ma Bio avec l’IA</span>
          </>
        )}
      </button>

      {error && (
        <div
          role="alert"
          className="rounded-[12px] bg-red-500/20 border border-red-300/40 px-3.5 py-2.5 text-xs text-red-100"
        >
          {error}
        </div>
      )}

      {suggestion && (
        <div className="bg-white text-[#0A1D37] rounded-[18px] p-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#FF6B00]">
              Proposition IA prête à appliquer
            </p>
            <button
              type="button"
              onClick={() => {
                onApplyAll(suggestion);
                setApplied(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0A1D37] hover:bg-[#16315A] text-white text-xs font-bold transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{applied ? 'Appliqué au Bio !' : 'Appliquer tout au Bio'}</span>
            </button>
          </div>

          <div className="space-y-1.5 text-xs">
            <p>
              <span className="font-bold text-[#475467]">Titre :</span>{' '}
              <span className="font-extrabold text-[#0A1D37]">{suggestion.welcomeTitle}</span>
            </p>
            <p>
              <span className="font-bold text-[#475467]">Sous-titre :</span>{' '}
              {suggestion.welcomeSubtitle}
            </p>
            <p className="leading-relaxed">
              <span className="font-bold text-[#475467]">À propos :</span>{' '}
              {suggestion.bioAbout}
            </p>
          </div>

          <div className="rounded-[14px] bg-[#F5F5F7] p-3">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-bold text-[#475467]">
                Bio Instagram (prête à copier)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onApplyInstagramOnly(suggestion.instagramBio)}
                  className="text-[11px] font-bold text-[#0A1D37] hover:text-[#FF6B00]"
                >
                  Enregistrer
                </button>
                <button
                  type="button"
                  onClick={handleCopyIg}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF6B00]"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copié' : 'Copier'}</span>
                </button>
              </div>
            </div>
            <p className="text-xs text-[#0A1D37] whitespace-pre-line leading-relaxed">
              {suggestion.instagramBio}
            </p>
          </div>

          {Array.isArray(suggestion.tips) && suggestion.tips.length > 0 && (
            <div className="pt-1 border-t border-[#E6E8EC]">
              <p className="text-[11px] font-bold text-[#475467] mb-1">Conseils rapides</p>
              <ul className="space-y-1 text-xs text-[#344054] list-disc pl-4">
                {suggestion.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
