'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Zap, Users, Globe, Lock, Rocket } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  sectionTitle: 'Why Choose TestSite',
  sectionSubtitle: 'Everything you need to succeed in one powerful platform',
  ctaText: 'Get Started Today',
  ctaHref: '/signup',
  features: [
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-level encryption and security protocols to keep your data safe and compliant with industry standards.',
    },
    {
      icon: 'Zap',
      title: 'Lightning Fast',
      description:
        'Optimized performance with sub-second response times and 99.9% uptime guarantee for maximum productivity.',
    },
    {
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Seamless collaboration tools that bring your team together with real-time updates and shared workspaces.',
    },
    {
      icon: 'Globe',
      title: 'Global Scale',
      description:
        'Deploy worldwide with our global infrastructure, ensuring fast access for users anywhere on the planet.',
    },
    {
      icon: 'Lock',
      title: 'Privacy First',
      description:
        'Your data stays yours. We never sell or share your information with third parties, guaranteed.',
    },
    {
      icon: 'Rocket',
      title: 'Easy Integration',
      description:
        'Connect with your existing tools in minutes with our comprehensive API and pre-built integrations.',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Shield: Shield,
      Zap: Zap,
      Users: Users,
      Globe: Globe,
      Lock: Lock,
      Rocket: Rocket,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Shield;
    return <IconComponent className="h-8 w-8 text-primary" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-200"
            >
              <CardContent className="p-8">
                <div className="mb-6">{getIcon(feature.icon)}</div>
                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold rounded-lg transition-colors duration-200"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
