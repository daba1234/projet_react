
export function Header() {
  return (
    <header className="app-header">
      <div className="header-content">
        <a className="brand" href="#top" aria-label="TaskFlow, accueil">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>task<span className="brand-accent">flow</span></span>
        </a>
        <div className="workspace-chip">
          <span className="workspace-dot" />
          Espace d’équipe
        </div>
        <div className="profile-avatar" aria-label="Profil de l’équipe">TF</div>
      </div>
    </header>
  );
}