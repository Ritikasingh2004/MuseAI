import {
  House,
  FileText,
  Wand2,
  BarChart3,
  Briefcase,
  SquarePen,
  Linkedin,
  Send,
  Brain,
} from 'lucide-react';

export const navSections = [
  {
    label: 'Overview',
    items: [{ to: '/ai', label: 'Dashboard', Icon: House }],
  },
  {
    label: 'Documents',
    items: [
      { to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
      { to: '/ai/resume-tailor', label: 'Resume Tailor', Icon: Wand2 },
      { to: '/ai/career-score', label: 'Career Score', Icon: BarChart3 },
      { to: '/ai/job-tracker', label: 'Job Application Tracker', Icon: Briefcase },
    ],
  },
  {
    label: 'Outreach & practice',
    items: [
      { to: '/ai/write-email', label: 'Write Email', Icon: SquarePen },
      { to: '/ai/linkedin-optimizer', label: 'LinkedIn Optimizer', Icon: Linkedin },
      { to: '/ai/recruiter-outreach', label: 'Recruiter Outreach', Icon: Send },
      { to: '/ai/interview-coach', label: 'AI Interview Coach', Icon: Brain },
    ],
  },
];
