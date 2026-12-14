import { useEffect } from "react";

declare global {
  interface Window {
    TakatakScamWarning?: { show: () => void; hide: () => void };
  }
}

/**
 * Official owner-approved Po Poulet fraud-warning snippet (2026-10-30).
 * The web cannot detect an active phone call; show the warning on sensitive
 * account, checkout and order-confirmation routes instead.
 */
const MARKUP = String.raw`<style>
  .tk-scam-overlay { position: fixed; inset: 0; z-index: 99999; background: rgba(20,20,25,.55); display: none; align-items: flex-end; justify-content: center; font-family: -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  .tk-scam-overlay.tk-open { display: flex; }
  .tk-scam-card { background: #fff; color: #141419; width: 100%; max-width: 560px; max-height: 92vh; overflow-y: auto; border-radius: 20px 20px 0 0; padding: 28px 24px 32px; box-sizing: border-box; position: relative; }
  @media (min-width: 640px) { .tk-scam-overlay { align-items: center; } .tk-scam-card { border-radius: 20px; } }
  .tk-scam-close-x { position: absolute; top: 14px; right: 16px; background: none; border: none; font-size: 26px; line-height: 1; color: #141419; cursor: pointer; padding: 6px; }
  .tk-scam-brand { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #5a2d82; margin: 0 0 10px; }
  .tk-scam-title { font-size: 30px; font-weight: 800; line-height: 1.15; margin: 0 0 14px; }
  .tk-scam-text { font-size: 16.5px; line-height: 1.45; margin: 0 0 12px; }
  .tk-scam-list { margin: 0 0 18px; padding-left: 22px; }
  .tk-scam-list li { font-size: 16.5px; line-height: 1.4; margin-bottom: 7px; }
  .tk-scam-snooze { display: flex; align-items: center; gap: 10px; font-size: 15.5px; margin: 20px 0 16px; cursor: pointer; }
  .tk-scam-snooze input { width: 20px; height: 20px; accent-color: #5a2d82; cursor: pointer; }
  .tk-scam-btn { display: block; width: 100%; border: none; cursor: pointer; border-radius: 999px; padding: 17px 20px; font-size: 17px; font-weight: 700; box-sizing: border-box; text-align: center; }
  .tk-scam-btn-report { background: #4b1d96; color: #fff; margin-bottom: 12px; }
  .tk-scam-btn-safe { background: #eeeef1; color: #141419; }
  .tk-scam-report-panel { display: none; background: #f6f2fb; border: 1px solid #ddd0f2; border-radius: 14px; padding: 16px; margin-bottom: 14px; font-size: 15.5px; line-height: 1.45; }
  .tk-scam-report-panel.tk-open { display: block; }
  .tk-scam-report-panel a { color: #4b1d96; font-weight: 700; }
</style>
<div class="tk-scam-overlay" id="tk-scam-call" role="alertdialog" aria-modal="true" aria-labelledby="tk-scam-title">
  <div class="tk-scam-card">
    <button class="tk-scam-close-x" id="tk-scam-x" aria-label="Fermer">&times;</button>
    <p class="tk-scam-brand">Po Poulet — Sécurité</p>
    <h2 class="tk-scam-title" id="tk-scam-title">Attends — tu es en appel</h2>
    <p class="tk-scam-text">Est-ce que quelqu'un te demande d'agir dans ton compte ou de payer ?</p>
    <p class="tk-scam-text">Les fraudeurs appellent souvent en se faisant passer pour :</p>
    <ul class="tk-scam-list">
      <li>Po Poulet ou un membre de notre équipe</li>
      <li>Ta banque ou ta compagnie de carte de crédit</li>
      <li>Un organisme gouvernemental (ARC, Service Canada)</li>
      <li>Le soutien technique ou un service de sécurité</li>
      <li>Un conseiller en placement ou un gestionnaire de patrimoine</li>
    </ul>
    <p class="tk-scam-text">Raccroche immédiatement s'ils te demandent de :</p>
    <ul class="tk-scam-list">
      <li>Déplacer de l'argent ou faire un paiement</li>
      <li>Partager tes mots de passe, NIP ou codes de sécurité</li>
      <li>Télécharger une application ou partager ton écran</li>
      <li>Agir vite ou subir des conséquences</li>
    </ul>
    <div class="tk-scam-report-panel" id="tk-scam-report-panel">
      <strong>Signale l'appel :</strong> Centre antifraude du Canada —
      <a href="tel:+18884958501">1-888-495-8501</a> ou
      <a href="https://www.antifraudcentre-centreantifraude.ca" target="_blank" rel="noopener">antifraudcentre-centreantifraude.ca</a>.
      <br>Rappel : Po Poulet ne te demandera <strong>jamais</strong> ton mot de passe, ton NIP ou un code de sécurité au téléphone.
    </div>
    <label class="tk-scam-snooze">
      <input type="checkbox" id="tk-scam-snooze-check">
      Ne plus afficher pendant 30 jours
    </label>
    <button class="tk-scam-btn tk-scam-btn-report" id="tk-scam-report">Signaler un appel frauduleux</button>
    <button class="tk-scam-btn tk-scam-btn-safe" id="tk-scam-safe">Je suis en sécurité, fermer</button>
  </div>
</div>`;

export function PoPouletFraudAlert() {
  useEffect(() => {
    const overlay = document.getElementById("tk-scam-call");
    const snooze = document.getElementById("tk-scam-snooze-check") as HTMLInputElement | null;
    const reportPanel = document.getElementById("tk-scam-report-panel");
    const report = document.getElementById("tk-scam-report");
    const safe = document.getElementById("tk-scam-safe");
    const close = document.getElementById("tk-scam-x");
    if (!overlay || !snooze || !reportPanel || !report || !safe || !close) return;

    const key = "tk_scam_call_snooze_until";
    const isSnoozed = () => {
      try {
        const until = Number.parseInt(window.localStorage.getItem(key) ?? "0", 10);
        return Boolean(until && Date.now() < until);
      } catch {
        return false;
      }
    };
    const show = () => overlay.classList.add("tk-open");
    const hide = () => {
      if (snooze.checked) {
        try {
          window.localStorage.setItem(key, String(Date.now() + 30 * 24 * 60 * 60 * 1000));
        } catch {
          // The warning still closes when storage is unavailable.
        }
      }
      overlay.classList.remove("tk-open");
    };
    const toggleReport = () => reportPanel.classList.toggle("tk-open");
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && overlay.classList.contains("tk-open")) hide();
    };

    safe.addEventListener("click", hide);
    close.addEventListener("click", hide);
    report.addEventListener("click", toggleReport);
    document.addEventListener("keydown", onKeyDown);
    const api = { show, hide };
    window.TakatakScamWarning = api;
    if (!isSnoozed()) show();

    return () => {
      safe.removeEventListener("click", hide);
      close.removeEventListener("click", hide);
      report.removeEventListener("click", toggleReport);
      document.removeEventListener("keydown", onKeyDown);
      if (window.TakatakScamWarning === api) delete window.TakatakScamWarning;
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: MARKUP }} />;
}
