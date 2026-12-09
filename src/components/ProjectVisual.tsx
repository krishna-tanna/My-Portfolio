import { ProjectItem } from '../data/projects';

interface ProjectVisualProps {
  visualType: ProjectItem['visualType'];
}

export function ProjectVisual({ visualType }: ProjectVisualProps) {
  switch (visualType) {
    case 'seva':
      return (
        <div className="rounded-xl border border-taupe/35 bg-espresso p-4 text-cream">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-taupe">
            Pipeline Architecture · 23-Language AI Notice Simplification, TTS &amp; STT
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">1. simplify_notice()</p>
              <p className="mt-1 text-xs text-beige/80">
                AI simplification across 23 languages with TTS &amp; STT accessibility
              </p>
            </div>
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">2. check_preserved_details()</p>
              <p className="mt-1 text-xs text-beige/80">
                Regex &amp; entity check for dates, fees, times, names
              </p>
            </div>
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">3. process_notice()</p>
              <p className="mt-1 text-xs text-beige/80">
                Validated parent-friendly output ready for delivery
              </p>
            </div>
          </div>
        </div>
      );

    case 'scholarship':
      return (
        <div className="rounded-xl border border-taupe/35 bg-espresso p-4 text-cream">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-taupe">
            SIH System Concept · Web &amp; Mobile Scholarship Access Flow
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">Discovery &amp; Eligibility</p>
              <p className="mt-1 text-xs text-beige/80">
                Centralized SC/ST scheme catalog, search, and eligibility criteria
              </p>
            </div>
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">Guided Application</p>
              <p className="mt-1 text-xs text-beige/80">
                Step-by-step instructions, documents checklist, and multilingual help
              </p>
            </div>
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">Deadlines &amp; Tracking</p>
              <p className="mt-1 text-xs text-beige/80">
                Student dashboard, deadline reminders, and parent access view
              </p>
            </div>
          </div>
        </div>
      );

    case 'spotify':
      return (
        <div className="rounded-xl border border-taupe/35 bg-espresso p-4 text-cream">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-taupe">
            Application Flow · Java &amp; Machine Learning Recommendations
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">Mood &amp; Preferences</p>
              <p className="mt-1 text-xs text-beige/80">
                Captures user mood and listening activity inputs
              </p>
            </div>
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">ML Recommendation</p>
              <p className="mt-1 text-xs text-beige/80">
                Matches listening preferences with mood-aligned song suggestions
              </p>
            </div>
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">Java Playback</p>
              <p className="mt-1 text-xs text-beige/80">
                Spotify-inspired music listening and discovery interface
              </p>
            </div>
          </div>
        </div>
      );

    case 'snmp':
      return (
        <div className="rounded-xl border border-taupe/35 bg-espresso p-4 text-cream">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-taupe">
            Lab Topology · Local SNMP Polling &amp; Visualization
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">Ubuntu / VirtualBox</p>
              <p className="mt-1 text-xs text-beige/80">
                Net-SNMP local agent exposing interface counters
              </p>
            </div>
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">collect_traffic.py</p>
              <p className="mt-1 text-xs text-beige/80">
                Python SNMP polling &amp; before/after delta capture
              </p>
            </div>
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">Matplotlib Output</p>
              <p className="mt-1 text-xs text-beige/80">
                Generated plot_traffic.png &amp; plot_rates.png
              </p>
            </div>
          </div>
        </div>
      );

    case 'studenthub':
      return (
        <div className="rounded-xl border border-taupe/35 bg-espresso p-4 text-cream">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-taupe">
            Full-Stack Flow · PHP, MySQL, RBAC &amp; Audit-Logged Portal
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">Client Layer</p>
              <p className="mt-1 text-xs text-beige/80">
                HTML, CSS, JS + dynamic navigation across 9 portal views
              </p>
            </div>
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">PHP &amp; JSON API</p>
              <p className="mt-1 text-xs text-beige/80">
                Session auth, Role-Based Access Control &amp; CRUD logic
              </p>
            </div>
            <div className="rounded-lg border border-taupe/30 bg-mocha/65 p-3">
              <p className="font-mono text-[11px] text-beige">MySQL &amp; XAMPP</p>
              <p className="mt-1 text-xs text-beige/80">
                Structured schema, portal records &amp; audit logs
              </p>
            </div>
          </div>
        </div>
      );
  }
}
