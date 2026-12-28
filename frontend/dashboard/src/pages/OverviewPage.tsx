import { ArrowUpRight, BrainCircuit, GitPullRequest, ShieldAlert, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/Badge'
import { Card } from '@/components/Card'
import { Panel } from '@/components/Panel'

const capabilities = [
  {
    icon: GitPullRequest,
    title: 'Pull request context',
    description: 'Changed files and review activity give each workflow its starting point.',
    link: '/flow',
    linkLabel: 'View flow',
  },
  {
    icon: BrainCircuit,
    title: 'Team expertise',
    description: 'File level familiarity helps surface people close to the work.',
    link: '/knowledge',
    linkLabel: 'Explore knowledge',
  },
  {
    icon: ShieldAlert,
    title: 'Review follow up',
    description: 'Escalation rules make stalled reviews easier to spot and act on.',
    link: '/escalations',
    linkLabel: 'See escalations',
  },
]

export function OverviewPage() {
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-success" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted">Review operations</span>
          </div>
          <h1 className="font-display text-text-primary">Make reviews move.</h1>
          <p className="mt-3 max-w-xl text-body text-text-secondary">
            MergeMap brings pull request context, team knowledge, and review follow up into one clear workspace.
          </p>
        </div>
        <Badge variant="primary">WORKSPACE READY</Badge>
      </section>

      <Panel className="overflow-hidden !p-0">
        <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="p-7 sm:p-9">
            <div className="mb-5 flex items-center gap-2 text-text-muted">
              <UsersRound className="h-4 w-4 text-accent" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em]">The review loop</span>
            </div>
            <h2 className="font-heading text-text-primary">From change to the right conversation.</h2>
            <p className="mt-2 max-w-lg text-caption text-text-secondary">
              Follow the signals that help teams route work with context and keep reviews visible.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2">
              {['Pull request', 'Complexity', 'Expertise', 'Assignment', 'Follow up'].map((step, index) => (
                <div className="flex items-center gap-2" key={step}>
                  <span className="rounded-lg border border-border bg-surface-elevated/70 px-3 py-2 text-[11px] font-medium text-text-secondary">
                    <span className="mr-2 font-mono text-accent">0{index + 1}</span>{step}
                  </span>
                  {index < 4 && <span className="hidden text-text-muted sm:inline">→</span>}
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-border bg-accent/[0.045] p-7 sm:p-9 lg:border-l lg:border-t-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">Workspace at a glance</p>
            <div className="mt-5 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-accent/10 p-2 text-accent"><GitPullRequest className="h-4 w-4" /></div>
                <div><p className="text-caption font-semibold text-text-primary">Understand the change</p><p className="mt-1 text-[11px] text-text-secondary">Files and PR signals provide workflow context.</p></div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-success/10 p-2 text-success"><BrainCircuit className="h-4 w-4" /></div>
                <div><p className="text-caption font-semibold text-text-primary">Find relevant experience</p><p className="mt-1 text-[11px] text-text-secondary">Expertise helps inform reviewer decisions.</p></div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-warning/10 p-2 text-warning"><ArrowUpRight className="h-4 w-4" /></div>
                <div><p className="text-caption font-semibold text-text-primary">Keep work moving</p><p className="mt-1 text-[11px] text-text-secondary">Escalation visibility supports timely follow up.</p></div>
              </div>
            </div>
          </div>
        </div>
      </Panel>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <div><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">Explore workspace</p><h2 className="mt-1 font-subheading text-text-primary">Tools for a healthier review loop</h2></div>
          <span className="hidden text-[11px] text-text-muted sm:block">Choose a view to continue</span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {capabilities.map(({ icon: Icon, title, description, link, linkLabel }) => (
            <Link to={link} key={title} className="group rounded-card outline-none focus-visible:ring-2 focus-visible:ring-accent">
              <Card hoverable className="h-full !p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div className="rounded-xl bg-accent/10 p-2.5 text-accent"><Icon className="h-4 w-4" /></div>
                  <ArrowUpRight className="h-4 w-4 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>
                <h3 className="text-caption font-semibold text-text-primary">{title}</h3>
                <p className="mt-2 min-h-12 text-[11px] leading-relaxed text-text-secondary">{description}</p>
                <span className="mt-4 inline-block text-[11px] font-semibold text-accent">{linkLabel}</span>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
export default OverviewPage
