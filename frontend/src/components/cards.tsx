'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert, Activity, Bug, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import type { DashboardSummary } from '@/services/api';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
};

export function DashboardCards({ data }: { data: DashboardSummary }) {
  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
    >
      <motion.div variants={itemVariants} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
        <Card className="relative overflow-hidden group border-border/50 bg-card/60 backdrop-blur-xl shadow-lg hover:shadow-primary/5 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">Threats Classified</CardTitle>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
              <ShieldAlert className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tighter text-foreground">
              {data.threats.toLocaleString()}
            </div>
            <p className="text-xs text-primary/80 font-medium mt-1">Phishing, malware and ransomware</p>
          </CardContent>
        </Card>
      </motion.div>
      
      <motion.div variants={itemVariants} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
        <Card className="relative overflow-hidden group border-destructive/20 bg-card/60 backdrop-blur-xl shadow-lg hover:shadow-destructive/10 transition-all duration-300">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-destructive to-transparent opacity-50" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">High Risk Alerts</CardTitle>
            <div className="relative">
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full bg-destructive"
              />
              <div className="relative h-8 w-8 rounded-full bg-destructive/10 flex items-center justify-center">
                <Activity className="h-4 w-4 text-destructive" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tighter text-destructive drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">
              {data.high_risk.toLocaleString()}
            </div>
            <p className="text-xs text-destructive/80 font-medium mt-1 flex items-center gap-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-destructive"></span>
              </span>
              High or critical severity
            </p>
          </CardContent>
        </Card>
      </motion.div>
      
      <motion.div variants={itemVariants} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
        <Card className="relative overflow-hidden group border-border/50 bg-card/60 backdrop-blur-xl shadow-lg hover:shadow-secondary/5 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">CVEs Looked Up</CardTitle>
            <div className="h-8 w-8 rounded-full bg-secondary/10 flex items-center justify-center">
              <Bug className="h-4 w-4 text-secondary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tighter text-foreground">
              {data.cves.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Different CVE numbers</p>
          </CardContent>
        </Card>
      </motion.div>
      
      <motion.div variants={itemVariants} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
        <Card className="relative overflow-hidden group border-emerald-500/20 bg-card/60 backdrop-blur-xl shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">Document Queries</CardTitle>
            <div className="h-8 w-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <FileText className="h-4 w-4 text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tighter text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">
              {data.queries.toLocaleString()}
            </div>
            <p className="text-xs text-emerald-500/80 font-medium mt-1">Questions in your history</p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
