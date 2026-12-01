import {
  Container,
  Grid,
  Box,
  Text,
  Title,
  Group,
  Stack,
  Image,
  Flex,
  SimpleGrid,
} from '@mantine/core';
import {
  IconArrowRight,
  IconSearch,
  IconHeadset,
  IconGauge,
  IconThermometer,
  IconSettings,
  IconCpu,
  IconPlayerPlayFilled,
  IconFileDescription,
  IconLayoutGrid,
  IconUsers,
  IconBriefcase,
} from '@tabler/icons-react';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';

// Reusable DRY component for the right-side features
const FeatureItem = ({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) => (
  <Group
    wrap="nowrap"
    gap="xs"
    className="p-2.5 sm:p-3 rounded-xl bg-slate-50/80 border border-slate-100 lg:p-0 lg:bg-transparent lg:border-0 lg:gap-4 transition-transform duration-200 hover:translate-x-0.5"
  >
    <Box
      w={{ base: 36, sm: 44, lg: 58 }}
      h={{ base: 36, sm: 44, lg: 58 }}
      style={{
        borderRadius: '50%',
        backgroundColor: 'white',
        boxShadow: '0 6px 18px rgba(0,0,0,0.06)',
        border: '1px solid #F3F4F6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {icon}
    </Box>
    <Box className="min-w-0">
      <Text fw={600} className="text-xs sm:text-sm lg:text-base text-slate-900 leading-tight">
        {title}
      </Text>
      <Text className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5 leading-snug">
        {subtitle}
      </Text>
    </Box>
  </Group>
);

// Scaled down version for the bottom statistics bar
const StatItem = ({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) => (
  <Group wrap="nowrap" gap="xs" className="lg:gap-3">
    <Box
      w={{ base: 38, sm: 46 }}
      h={{ base: 38, sm: 46 }}
      style={{
        borderRadius: '50%',
        backgroundColor: 'white',
        boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
        border: '1px solid #F3F4F6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {icon}
    </Box>
    <Box className="min-w-0">
      <Text fw={700} className="text-sm sm:text-base text-slate-900 leading-tight">
        {title}
      </Text>
      <Text className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5 leading-snug">
        {subtitle}
      </Text>
    </Box>
  </Group>
);

// Reusable DRY component for the bottom-right actions
const MediaAction = ({
  icon,
  title,
  subtitle,
  href,
  download,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  href?: string;
  download?: string | boolean;
}) => {
  const content = (
    <Group
      wrap="nowrap"
      gap="xs"
      className="cursor-pointer transition-opacity duration-200 hover:opacity-75 p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 lg:p-0 lg:bg-transparent lg:border-0 lg:gap-3"
    >
      <Box
        w={{ base: 38, lg: 48 }}
        h={{ base: 38, lg: 48 }}
        style={{
          borderRadius: '50%',
          backgroundColor: 'white',
          border: '1.5px solid #50B861',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Box className="min-w-0">
        <Text fw={600} className="text-xs sm:text-sm text-slate-900 leading-tight">
          {title}
        </Text>
        <Text className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5 leading-snug">
          {subtitle}
        </Text>
      </Box>
    </Group>
  );

  if (href) {
    return (
      <Box
        component="a"
        href={href}
        download={download}
        style={{ textDecoration: 'none', color: 'inherit' }}
      >
        {content}
      </Box>
    );
  }

  return content;
};

export function Hero() {
  return (
    <Box
      component="section"
      style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#ffffff' }}
      pt={{ base: 18, sm: 32, md: 44, lg: 56 }}
      pb={{ base: 24, sm: 36, md: 48 }}
    >
      <Container size="xl" px={{ base: 'md', sm: 'xl' }} className="max-w-7xl mx-auto">
        <Grid align="center" gap={{ base: 18, lg: 0 }}>
          {/* Left Text Box */}
          <Grid.Col
            span={{ base: 12, lg: 5 }}
            style={{ zIndex: 2, position: 'relative' }}
            className="animate-fade-in-up"
          >
            <Stack gap="xs">
              <Box>
                <Text
                  c="#50B861"
                  tt="uppercase"
                  style={{ letterSpacing: '0.08em' }}
                  size="xs"
                  fw={600}
                  mb={6}
                >
                  <span>ENGINEERED TO SEAL.</span>{' '}
                  <span style={{ fontWeight: 500 }}>BUILT TO PERFORM.</span>
                </Text>
                <Title
                  order={1}
                  style={{
                    fontSize: 'clamp(1.95rem, 4.8vw, 3.25rem)',
                    lineHeight: 1.1,
                    fontWeight: 600,
                    color: '#111827',
                    letterSpacing: '-0.025em',
                  }}
                >
                  PRECISION
                  <br />
                  THAT
                  <br />
                  <span style={{ color: '#50B861' }}>PERFORMS.</span>
                </Title>
                <Text
                  mt={{ base: 10, sm: 14 }}
                  className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-[440px]"
                >
                  High-performance sealing solutions engineered for extreme conditions and
                  mission-critical applications.
                </Text>

                {/* Mobile Above-the-Fold CTAs (< lg) */}
                <div className="mt-4 flex flex-col gap-2.5 lg:hidden">
                  <Link to="/products" style={{ textDecoration: 'none' }} className="w-full">
                    <Button
                      variant="green"
                      rightSection={<IconArrowRight size={18} />}
                      className="w-full"
                    >
                      Explore Products
                    </Button>
                  </Link>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link to="/products" style={{ textDecoration: 'none' }} className="w-full">
                      <Button
                        variant="white"
                        leftSection={<IconSearch color="#50B861" size={16} />}
                        className="w-full px-2 text-xs sm:text-sm"
                        miw={0}
                      >
                        Seal Finder
                      </Button>
                    </Link>
                    <Link to="/contact" style={{ textDecoration: 'none' }} className="w-full">
                      <Button
                        variant="white"
                        leftSection={<IconHeadset color="#50B861" size={16} />}
                        className="w-full px-2 text-xs sm:text-sm"
                        miw={0}
                      >
                        Talk to Engineer
                      </Button>
                    </Link>
                  </div>
                </div>
              </Box>
            </Stack>
          </Grid.Col>

          {/* Center Image (Laptop/Desktop only; hidden on mobile/tablet for clean responsiveness) */}
          <Grid.Col
            span={{ base: 12, lg: 4 }}
            visibleFrom="lg"
            style={{ zIndex: 1, position: 'relative' }}
          >
            <Box
              className="animate-float-gentle"
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100%',
                pointerEvents: 'none',
              }}
            >
              <Box className="w-full">
                <Image
                  src="/hero_image.png"
                  alt="Sealox Precision Seals"
                  style={{
                    width: '100%',
                    objectFit: 'contain',
                    transform: 'scale(1.68) translateX(-14%)',
                    maxWidth: 'none',
                    mixBlendMode: 'multiply',
                  }}
                />
              </Box>
            </Box>
          </Grid.Col>

          {/* Right Features Box (Compact 2x2 Grid on Mobile, Vertical Stack on Laptop) */}
          <Grid.Col
            span={{ base: 12, lg: 3 }}
            style={{ zIndex: 2, position: 'relative', animationDelay: '100ms' }}
            className="animate-fade-in-up"
          >
            <SimpleGrid
              cols={{ base: 2, lg: 1 }}
              spacing={{ base: 10, sm: 12, lg: 18 }}
              pl={{ base: 0, lg: 16 }}
            >
              <FeatureItem
                icon={<IconGauge color="#50B861" size={22} stroke={1.6} />}
                title="High Pressure"
                subtitle="Up to 1000 Bar"
              />
              <FeatureItem
                icon={<IconThermometer color="#50B861" size={22} stroke={1.6} />}
                title="Temperature"
                subtitle="-200°C to 280°C"
              />
              <FeatureItem
                icon={<IconSettings color="#50B861" size={22} stroke={1.6} />}
                title="Materials"
                subtitle="Global Standard"
              />
              <FeatureItem
                icon={<IconCpu color="#50B861" size={22} stroke={1.6} />}
                title="Custom Seals"
                subtitle="Tailor-Made"
              />
            </SimpleGrid>
          </Grid.Col>
        </Grid>

        {/* Mobile Media Actions (2-column compact row on < lg) */}
        <div className="grid grid-cols-2 gap-2.5 mt-4 lg:hidden">
          <MediaAction
            icon={<IconPlayerPlayFilled color="#50B861" size={16} />}
            title="Watch Video"
            subtitle="Manufacturing"
          />
          <MediaAction
            icon={<IconFileDescription color="#50B861" size={18} stroke={1.6} />}
            title="Catalogue"
            subtitle="Download PDF"
            href="/SEALOX CATALOG 2026 PRINT.pdf"
            download="SEALOX CATALOG 2026 PRINT.pdf"
          />
        </div>

        {/* Desktop Bottom Actions Row (lg+ only; mobile CTAs are placed above the fold) */}
        <Flex
          visibleFrom="lg"
          justify="space-between"
          align="center"
          mt={52}
          wrap="wrap"
          gap={28}
          className="animate-fade-in-up relative z-10"
          style={{ animationDelay: '160ms' }}
        >
          <Group gap="sm" wrap="wrap">
            <Link to="/products" style={{ textDecoration: 'none' }}>
              <Button variant="green" rightSection={<IconArrowRight size={18} />}>
                Explore Products
              </Button>
            </Link>
            <Link to="/products" style={{ textDecoration: 'none' }}>
              <Button variant="white" leftSection={<IconSearch color="#50B861" size={18} />}>
                Seal Finder
              </Button>
            </Link>
            <Link to="/contact" style={{ textDecoration: 'none' }}>
              <Button variant="white" leftSection={<IconHeadset color="#50B861" size={18} />}>
                Talk to Engineer
              </Button>
            </Link>
          </Group>

          <Group gap={24} wrap="wrap">
            <MediaAction
              icon={<IconPlayerPlayFilled color="#50B861" size={20} />}
              title="Watch Video"
              subtitle="Precision Manufacturing"
            />
            <MediaAction
              icon={<IconFileDescription color="#50B861" size={20} stroke={1.6} />}
              title="Download"
              subtitle="Product Catalogue"
              href="/SEALOX CATALOG 2026 PRINT.pdf"
              download="SEALOX CATALOG 2026 PRINT.pdf"
            />
          </Group>
        </Flex>

        {/* Statistics Bar */}
        <Box
          mt={{ base: 18, md: 32 }}
          px={{ base: 12, sm: 24, lg: 32 }}
          py={{ base: 14, lg: 18 }}
          w={{ base: '100%', md: 'fit-content' }}
          className="animate-fade-in-up"
          style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            border: '1px solid #E5E7EB',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
            position: 'relative',
            zIndex: 2,
            animationDelay: '220ms',
          }}
        >
          <SimpleGrid
            cols={{ base: 2, sm: 4 }}
            spacing={{ base: 14, sm: 24, lg: 40 }}
            style={{ alignItems: 'center' }}
          >
            <StatItem
              icon={<IconLayoutGrid color="#50B861" size={20} stroke={1.6} />}
              title="500+"
              subtitle="Custom Tooling"
            />
            <StatItem
              icon={<IconUsers color="#50B861" size={20} stroke={1.6} />}
              title="25+"
              subtitle="Export Markets"
            />
            <StatItem
              icon={<IconBriefcase color="#50B861" size={20} stroke={1.6} />}
              title="100%"
              subtitle="Inspection Tested"
            />
            <StatItem
              icon={
                <Text fw={700} size="xs" c="#50B861" style={{ letterSpacing: '-0.5px' }}>
                  ISO
                </Text>
              }
              title="ISO 9001:2015"
              subtitle="Certified Quality"
            />
          </SimpleGrid>
        </Box>
      </Container>
    </Box>
  );
}
