'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  HeartPulse,
  FileScan,
  CircleDollarSign,
  BookHeart,
  Tent,
  ArrowRight,
  MessageSquare,
  Siren,
  ScanSearch,
  Scale,
  BrainCircuit,
  Feather,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const primaryFeatures = [
  {
    title: 'Symptom Analyzer',
    description: 'Get AI-powered insights into your symptoms.',
    href: '/symptom-analyzer',
    icon: HeartPulse,
    color: 'text-rose-500',
    bg: 'bg-rose-50',
  },
  {
    title: 'Stree Swasthya',
    description: "A woman's wellness companion for cycle tracking.",
    href: '/stree-swasthya',
    icon: Feather,
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
  {
    title: 'Visual Scanner',
    description: 'Analyze skin or oral images for insights.',
    href: '/visual-scanner',
    icon: ScanSearch,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    title: 'Prescription Reader',
    description: 'Digitize handwritten prescriptions instantly.',
    href: '/prescription-reader',
    icon: FileScan,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
];

const secondaryFeatures = [
  {
    title: 'Nutrition Analyzer',
    description: 'Get analysis of your meals and local diet tips.',
    href: '/nutrition-analyzer',
    icon: Scale,
    color: 'text-green-500',
    bg: 'bg-green-50',
  },
  {
    title: 'Mental Wellness',
    description: 'Talk to an AI companion for emotional support.',
    href: '/mental-wellness',
    icon: BrainCircuit,
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
  },
  {
    title: 'Medication Prices',
    description: 'Track and compare local medication prices.',
    href: '/price-tracker',
    icon: CircleDollarSign,
    color: 'text-teal-500',
    bg: 'bg-teal-50',
  },
  {
    title: 'Health Hub',
    description: 'Daily tips & reminders.',
    href: '/health-hub',
    icon: BookHeart,
    color: 'text-red-500',
    bg: 'bg-red-50',
  },
  {
    title: 'Health Camps',
    description: 'Find free checkups in Raipur.',
    href: '/health-camps',
    icon: Tent,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
  {
    title: 'Emergency Contacts',
    description: 'Quick access to help.',
    href: '/emergency-contacts',
    icon: Siren,
    color: 'text-slate-900',
    bg: 'bg-slate-100',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-teal-50 p-6 md:p-12 font-sans text-slate-800">
      <motion.div
        className="max-w-6xl mx-auto flex flex-col gap-10"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Welcome Section */}
        <motion.div variants={itemVariants}>
          <Card className="border-0 shadow-xl bg-white/70 backdrop-blur-lg overflow-hidden relative">
            <div className="absolute top-0 right-0 p-32 bg-gradient-to-br from-indigo-100/50 to-transparent rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
            <CardHeader className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
                    <Sparkles className="w-3 h-3 mr-1.5" /> AI-Powered Health Companion
                  </div>
                  <CardTitle className="font-extrabold text-4xl text-slate-900 mb-2">
                    Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Anmol</span>
                  </CardTitle>
                  <CardDescription className="text-lg text-slate-600">
                    How can Swasthya Sahayak help you today?
                  </CardDescription>
                </div>
                <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20 rounded-xl px-8 h-12 text-base">
                  <Link href="/ai-chat">
                    <MessageSquare className="mr-2 h-5 w-5" /> Ask AI Health Chat
                  </Link>
                </Button>
              </div>
            </CardHeader>
          </Card>
        </motion.div>

        {/* Primary Features */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <h2 className="text-2xl font-bold tracking-tight text-slate-800 flex items-center gap-2">
              <HeartPulse className="w-6 h-6 text-rose-500" />
              Your Health Tools
            </h2>
          </motion.div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {primaryFeatures.map((feature, index) => (
              <motion.div key={feature.title} variants={itemVariants}>
                <Card className="h-full flex flex-col border-0 shadow-lg bg-white/70 backdrop-blur-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-white/90 group">
                  <CardHeader className="flex-row items-start gap-4 pb-2">
                    <div className={cn("p-4 rounded-2xl transition-transform duration-300 group-hover:scale-110", feature.bg)}>
                      <feature.icon className={cn("w-8 h-8", feature.color)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="font-bold text-lg text-slate-900 mb-1 leading-tight">
                        {feature.title}
                      </CardTitle>
                      <CardDescription className="text-sm text-slate-500 line-clamp-2">
                        {feature.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-end mt-auto pt-4">
                    <Link href={feature.href} passHref className="w-full">
                      <Button className="w-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 group-hover:border-slate-300 transition-colors rounded-xl" variant="outline">
                        Open <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Secondary Features */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
             <h2 className="text-2xl font-bold tracking-tight text-slate-800 flex items-center gap-2">
              <ScanSearch className="w-6 h-6 text-teal-500" />
              Explore & Discover
            </h2>
          </motion.div>
         
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {secondaryFeatures.map((feature, index) => (
              <motion.div key={feature.title} variants={itemVariants}>
                <Link href={feature.href} className="block h-full cursor-pointer">
                  <Card className="h-full border-0 shadow-md bg-white/60 backdrop-blur-sm hover:bg-white hover:shadow-lg transition-all duration-200 rounded-xl group">
                    <CardHeader className="flex-row items-center gap-4 py-6">
                      <div className={cn("p-3 rounded-xl transition-colors", feature.bg)}>
                        <feature.icon className={cn("w-6 h-6", feature.color)} />
                      </div>
                      <div>
                        <CardTitle className="font-bold text-base text-slate-800 group-hover:text-slate-900 transition-colors">
                          {feature.title}
                        </CardTitle>
                        <CardDescription className="text-xs text-slate-500 group-hover:text-slate-600 transition-colors mt-0.5">
                          {feature.description}
                        </CardDescription>
                      </div>
                      <ArrowRight className="ml-auto w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors" />
                    </CardHeader>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
