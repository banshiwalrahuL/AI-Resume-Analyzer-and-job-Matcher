import { Briefcase, Compass, FileText, LayoutDashboard, Settings, SquareKanban, UserRound } from 'lucide-react'
import type { GlassNavItem } from '@/components/glass'
import { paths } from '@/routes/paths'

export const appNavItems: GlassNavItem[] = [
  { to: paths.dashboard, label: 'Dashboard', icon: LayoutDashboard },
  { to: paths.resumeAnalyzer, label: 'Resume Analyzer', icon: FileText },
  { to: paths.jobMatcher, label: 'Job Matcher', icon: Briefcase },
  { to: paths.applicationTracker, label: 'Application Tracker', icon: SquareKanban },
  { to: paths.careerRecommendations, label: 'Career Recommendations', icon: Compass },
  { to: paths.profile, label: 'Profile', icon: UserRound },
  { to: paths.settings, label: 'Settings', icon: Settings },
]
