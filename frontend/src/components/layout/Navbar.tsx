import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, type Location } from 'react-router-dom';
import {
  Box,
  Group,
  Menu,
  Text,
  Image,
  UnstyledButton,
  Burger,
  Drawer,
  Stack,
  Divider,
  Collapse,
  ActionIcon,
  Badge,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconArrowRight,
  IconChevronDown,
  IconChevronRight,
  IconPhone,
  IconMail,
  IconMapPin,
  IconShieldLock,
} from '@tabler/icons-react';
import Button from '../ui/Button';
import { useProducts } from '../../api/productsApi';

interface NavChild {
  title: string;
  link: string;
}

interface NavItem {
  title: string;
  link: string;
  hash?: string;
  children?: NavChild[];
}

function HoverMenuItem({
  child,
  location,
  onNavigate,
}: Readonly<{
  child: NavChild;
  location: Location;
  onNavigate: (link: string) => void;
}>) {
  const [hovered, setHovered] = useState(false);
  const isActive = location.pathname === child.link;

  return (
    <Menu.Item
      onClick={() => onNavigate(child.link)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: '8px',
        padding: '10px 14px',
        marginTop: '2px',
        marginBottom: '2px',
        backgroundColor: hovered ? '#F3FAF5' : 'transparent',
        color: hovered || isActive ? '#50B861' : '#1F2937',
        fontWeight: isActive ? 600 : 500,
        fontSize: '13.5px',
        transition: 'all 0.2s ease',
      }}
    >
      {child.title}
    </Menu.Item>
  );
}

function ActiveDotUnderline() {
  return (
    <span
      aria-hidden="true"
      className="absolute -bottom-[10px] left-0 right-0 flex items-center justify-center pointer-events-none"
    >
      <span className="h-[1.5px] w-full bg-[#50B861] rounded-full" />
      <span className="absolute w-[7px] h-[7px] rounded-full bg-[#50B861] shadow-[0_0_0_2px_#ffffff]" />
    </span>
  );
}

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { products } = useProducts();
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const productChildren: NavChild[] = [
    ...products.slice(0, 6).map((p) => ({
      title: p.name,
      link: `/products/${p.slug}`,
    })),
    { title: 'All Products Catalog', link: '/products' },
  ];

  const links: NavItem[] = [
    { title: 'Home', link: '/' },
    { title: 'About Us', link: '/about' },
    {
      title: 'Products',
      link: '/products',
      children: productChildren,
    },
    { title: 'Industries', link: '/#industries', hash: 'industries' },
    { title: 'Quality', link: '/#process', hash: 'process' },
    { title: 'Contact Us', link: '/contact' },
    {
      title: 'Resources',
      link: '/#resources',
      hash: 'resources',
      children: [
        { title: 'Technical Articles', link: '/#resources' },
        { title: 'CAD Downloads', link: '/#resources' },
        { title: 'Datasheets', link: '/#resources' },
        { title: 'Installation Guides', link: '/#resources' },
        { title: 'Video Tutorials', link: '/#resources' },
        { title: 'FAQs', link: '/#resources' },
      ],
    },
  ];

  const handleLinkNavigation = (to: string) => {
    closeDrawer();
    if (to.startsWith('/#')) {
      const hashId = to.slice(2);
      if (location.pathname === '/') {
        const el = document.getElementById(hashId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      navigate('/');
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    navigate(to);
  };

  const isNavActive = (itm: NavItem) => {
    if (itm.link === '/') {
      return location.pathname === '/' && !location.hash;
    }
    if (itm.link.startsWith('/#')) {
      return location.pathname === '/' && location.hash === `#${itm.hash}`;
    }
    if (itm.link === '/products') {
      return location.pathname.startsWith('/products');
    }
    return location.pathname === itm.link;
  };

  return (
    <Box
      component="header"
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'shadow-[0_6px_24px_-10px_rgba(0,0,0,0.1)] border-b border-slate-100'
          : 'border-b border-transparent'
      }`}
      style={{
        paddingTop: 'max(10px, env(safe-area-inset-top))',
        paddingBottom: '10px',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-4 h-[54px] sm:h-[64px]">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={closeDrawer}
            aria-label="Sealox Engineering Home"
            className="flex items-center shrink-0 no-underline group"
          >
            <Image
              src="/logo.png"
              alt="Sealox Engineering"
              h={{ base: 38, sm: 50 }}
              w="auto"
              fit="contain"
              className="max-h-[50px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Center Navigation (matching exact 7 Figma items) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {links.map((itm) => {
              const active = isNavActive(itm);

              if (itm.children) {
                return (
                  <Menu
                    key={itm.title}
                    trigger="hover"
                    openDelay={40}
                    closeDelay={180}
                    shadow="lg"
                    radius="md"
                    offset={16}
                    withArrow
                    arrowPosition="center"
                  >
                    <Menu.Target>
                      <button
                        type="button"
                        onClick={() => handleLinkNavigation(itm.link)}
                        className={`relative inline-flex items-center gap-1.5 py-1 text-[14.5px] font-medium bg-transparent border-0 cursor-pointer transition-colors duration-200 ${
                          active
                            ? 'text-[#50B861] font-semibold'
                            : 'text-[#111827] hover:text-[#50B861]'
                        }`}
                      >
                        <span>{itm.title}</span>
                        <IconChevronDown
                          size={14}
                          stroke={2}
                          className={`mt-0.5 transition-transform duration-200 ${
                            active ? 'text-[#50B861]' : 'text-[#111827]/70'
                          }`}
                        />
                        {active && <ActiveDotUnderline />}
                      </button>
                    </Menu.Target>

                    <Menu.Dropdown
                      bg="white"
                      bd="1px solid #EEF2F6"
                      p="xs"
                      className="min-w-[240px] shadow-xl"
                    >
                      {itm.children.map((child) => (
                        <HoverMenuItem
                          key={child.title}
                          child={child}
                          location={location}
                          onNavigate={handleLinkNavigation}
                        />
                      ))}
                    </Menu.Dropdown>
                  </Menu>
                );
              }

              return (
                <button
                  key={itm.title}
                  type="button"
                  onClick={() => handleLinkNavigation(itm.link)}
                  className={`relative inline-flex items-center py-1 text-[14.5px] font-medium bg-transparent border-0 cursor-pointer transition-colors duration-200 ${
                    active
                      ? 'text-[#50B861] font-semibold'
                      : 'text-[#111827] hover:text-[#50B861]'
                  }`}
                >
                  <span>{itm.title}</span>
                  {active && <ActiveDotUnderline />}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Gradient CTA ("Get a Quote ->") */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              to="/contact"
              className="sealox-btn-gradient inline-flex items-center justify-center gap-2.5 h-[46px] px-6 rounded-[10px] text-white text-[14px] font-medium no-underline"
            >
              <span>Get a Quote</span>
              <IconArrowRight size={16} stroke={2} />
            </Link>
          </div>

          {/* Mobile Action Controls (< 1024px) */}
          <Group gap="xs" hiddenFrom="lg" align="center" wrap="nowrap" className="shrink-0">
            <ActionIcon
              component="a"
              href="tel:+912012345678"
              size={40}
              radius="md"
              variant="light"
              color="teal"
              aria-label="Direct Phone Call"
              className="active:scale-95 transition-transform"
            >
              <IconPhone size={18} />
            </ActionIcon>

            <Box
              className="flex items-center justify-center min-w-[40px] min-h-[40px] cursor-pointer"
              onClick={toggleDrawer}
            >
              <Burger
                opened={drawerOpened}
                onClick={toggleDrawer}
                size="sm"
                color="#111827"
                aria-label="Toggle mobile navigation menu"
              />
            </Box>
          </Group>
        </div>
      </div>

      {/* Mobile Slide-over Drawer */}
      <Drawer
        opened={drawerOpened}
        onClose={closeDrawer}
        position="right"
        size="84%"
        padding="md"
        hiddenFrom="lg"
        lockScroll
        withCloseButton
        title={
          <Group gap="xs" align="center">
            <Image src="/logo.png" alt="Sealox Engineering" h={34} w="auto" fit="contain" />
          </Group>
        }
        styles={{
          content: { display: 'flex', flexDirection: 'column' },
          body: {
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            paddingTop: 12,
            paddingBottom: 'max(20px, env(safe-area-inset-bottom))',
          },
        }}
      >
        <Stack gap="xs" style={{ flex: 1 }} className="overflow-y-auto">
          {links.map((itm) => {
            const active = isNavActive(itm);

            if (itm.children) {
              const isOpen =
                itm.title === 'Products' ? mobileProductsOpen : mobileResourcesOpen;
              const toggleOpen = () =>
                itm.title === 'Products'
                  ? setMobileProductsOpen((v) => !v)
                  : setMobileResourcesOpen((v) => !v);

              return (
                <Box key={itm.title}>
                  <UnstyledButton
                    onClick={toggleOpen}
                    className="active:bg-slate-100 transition-colors"
                    style={{
                      width: '100%',
                      minHeight: 48,
                      padding: '12px 14px',
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: active ? '#EEF8F0' : 'transparent',
                      color: active ? '#50B861' : '#1F2937',
                      fontWeight: 600,
                      fontSize: '15px',
                    }}
                  >
                    <Text inherit>{itm.title}</Text>
                    <IconChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease',
                        color: '#6B7280',
                      }}
                    />
                  </UnstyledButton>

                  <Collapse expanded={isOpen}>
                    <Stack gap={4} pl={14} pt={4} pb={4}>
                      {itm.children.map((child) => (
                        <UnstyledButton
                          key={child.title}
                          onClick={() => handleLinkNavigation(child.link)}
                          className="active:bg-slate-100 transition-colors"
                          style={{
                            minHeight: 44,
                            padding: '10px 14px',
                            borderRadius: 6,
                            fontSize: '14px',
                            fontWeight: location.pathname === child.link ? 600 : 500,
                            color: location.pathname === child.link ? '#50B861' : '#4B5563',
                            backgroundColor:
                              location.pathname === child.link ? '#F0FDF4' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          <IconChevronRight size={14} color="#9CA3AF" />
                          {child.title}
                        </UnstyledButton>
                      ))}
                    </Stack>
                  </Collapse>
                </Box>
              );
            }

            return (
              <UnstyledButton
                key={itm.title}
                onClick={() => handleLinkNavigation(itm.link)}
                className="active:bg-slate-100 transition-colors"
                style={{
                  width: '100%',
                  minHeight: 48,
                  padding: '12px 14px',
                  borderRadius: 8,
                  fontSize: '15px',
                  fontWeight: active ? 600 : 500,
                  backgroundColor: active ? '#EEF8F0' : 'transparent',
                  color: active ? '#50B861' : '#1F2937',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {itm.title}
              </UnstyledButton>
            );
          })}

          <UnstyledButton
            component={Link}
            to="/admin"
            onClick={closeDrawer}
            className="active:bg-slate-100 transition-colors mt-2"
            style={{
              width: '100%',
              minHeight: 44,
              padding: '10px 14px',
              borderRadius: 8,
              fontSize: '13px',
              fontWeight: 500,
              color: '#64748B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#F8FAFC',
              border: '1px solid #E2E8F0',
            }}
          >
            <Group gap="xs">
              <IconShieldLock size={15} color="#64748B" />
              <Text size="xs" fw={600} inherit>
                Staff Admin Console
              </Text>
            </Group>
            <Badge size="xs" variant="light" color="gray">
              Auth
            </Badge>
          </UnstyledButton>
        </Stack>

        <Divider my="md" />

        <Box pt="xs">
          <Link
            to="/contact"
            onClick={closeDrawer}
            style={{ textDecoration: 'none', display: 'block', width: '100%' }}
          >
            <Button variant="green" style={{ width: '100%', minHeight: 48 }}>
              Get a Quote <IconArrowRight size={18} />
            </Button>
          </Link>

          <Stack gap={10} mt="lg">
            <Group gap={10} wrap="nowrap" align="center">
              <IconPhone size={16} color="#50B861" className="shrink-0" />
              <a href="tel:+912012345678" className="no-underline text-slate-700 text-xs font-medium">
                +91 20 1234 5678
              </a>
            </Group>
            <Group gap={10} wrap="nowrap" align="center">
              <IconMail size={16} color="#50B861" className="shrink-0" />
              <a
                href="mailto:info@sealox.com"
                className="no-underline text-slate-700 text-xs font-medium break-all"
              >
                info@sealox.com
              </a>
            </Group>
            <Group gap={10} wrap="nowrap" align="flex-start">
              <IconMapPin size={16} color="#50B861" className="mt-0.5 shrink-0" />
              <Text size="xs" c="dimmed" lh={1.4}>
                Plot No. 121, Industrial Area, Phase 2, APPL, INDIA
              </Text>
            </Group>
          </Stack>
        </Box>
      </Drawer>
    </Box>
  );
}
