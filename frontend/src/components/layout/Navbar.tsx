import { Link, useLocation, type Location } from 'react-router-dom';
import {
  Box,
  Container,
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
import { useState } from 'react';
import { useDisclosure } from '@mantine/hooks';

function HoverMenuItem({
  child,
  location,
}: Readonly<{ child: { title: string; link: string }; location: Location }>) {
  const [hovered, setHovered] = useState(false);
  const isActive = location.pathname === child.link;

  return (
    <Menu.Item
      component={Link}
      to={child.link}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: '6px',
        padding: '10px 16px',
        marginTop: '2px',
        marginBottom: '2px',
        backgroundColor: hovered ? '#F3F4F6' : 'transparent',
        color: hovered || isActive ? '#50B861' : '#374151',
        fontWeight: isActive ? 600 : 500,
        transition: 'all 0.2s ease',
      }}
    >
      {child.title}
    </Menu.Item>
  );
}

export function Navbar() {
  const location = useLocation();
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const links = [
    { title: 'Home', link: '/' },
    {
      title: 'Products',
      link: '/products',
      children: [
        {
          title: 'Close / Stock Type Seal',
          link: '/products/close-stock-type-elastomer-unbalanced-seal',
        },
        {
          title: 'Open Type Elastomer Seal',
          link: '/products/open-type-elastomer-unbalanced-seal',
        },
        { title: 'All Products Overview', link: '/products' },
      ],
    },
    { title: 'About', link: '/about' },
  ];

  return (
    <Box
      component="header"
      bg="white"
      className="border-b border-slate-200 sticky top-0 z-50 shadow-xs"
      style={{
        paddingTop: 'max(8px, env(safe-area-inset-top))',
        paddingBottom: '8px',
      }}
    >
      <Container size="xl" px={{ base: 'md', sm: 'lg' }}>
        <Group justify="space-between" align="center" wrap="nowrap" h={{ base: 48, sm: 54 }}>
          {/* Brand Logo */}
          <Link
            to="/"
            style={{ display: 'flex', alignItems: 'center' }}
            onClick={closeDrawer}
            aria-label="Sealox Home"
            className="shrink min-w-0"
          >
            <Image
              src="/logo.png"
              alt="Sealox Logo"
              h={{ base: 34, sm: 44 }}
              w="auto"
              fit="contain"
              className="max-h-[38px] object-contain"
            />
          </Link>

          {/* Desktop Navigation and CTA (hidden below 1024px) */}
          <Group gap={28} align="center" visibleFrom="lg">
            <Group gap={32}>
              {links.map((itm) => {
                const isActive =
                  itm.link === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(itm.link);

                const activeColor = '#059669';
                const inactiveColor = '#4B5563';

                if (itm.children) {
                  return (
                    <Menu
                      key={itm.link}
                      trigger="hover"
                      openDelay={50}
                      closeDelay={200}
                      shadow="xl"
                      radius="sm"
                      offset={14}
                      withArrow
                      arrowPosition="center"
                    >
                      <Menu.Target>
                        <UnstyledButton
                          component={Link}
                          to={itm.link}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            color: isActive ? activeColor : inactiveColor,
                            fontWeight: isActive ? 600 : 500,
                            transition: 'color 0.2s ease',
                          }}
                        >
                          <Text size="md" className="capitalize" inherit>
                            {itm.title}
                          </Text>
                          <IconChevronDown
                            size={14}
                            style={{
                              marginTop: '2px',
                              color: isActive ? activeColor : '#9CA3AF',
                            }}
                          />
                        </UnstyledButton>
                      </Menu.Target>

                      <Menu.Dropdown bg="white" bd="1px solid #F3F4F6" p="xs">
                        {itm.children.map((child) => (
                          <HoverMenuItem key={child.link} child={child} location={location} />
                        ))}
                      </Menu.Dropdown>
                    </Menu>
                  );
                }

                return (
                  <UnstyledButton
                    key={itm.link}
                    component={Link}
                    to={itm.link}
                    style={{
                      color: isActive ? activeColor : inactiveColor,
                      fontWeight: isActive ? 600 : 500,
                      transition: 'color 0.2s ease',
                    }}
                  >
                    <Text size="md" className="capitalize" inherit>
                      {itm.title}
                    </Text>
                  </UnstyledButton>
                );
              })}
            </Group>

            <Link to="/contact" style={{ textDecoration: 'none' }}>
              <Button variant="green">
                Contact Us <IconArrowRight size={20} />
              </Button>
            </Link>
          </Group>

          {/* Mobile Action Controls (< 1024px) */}
          <Group gap="xs" hiddenFrom="lg" align="center" wrap="nowrap" className="shrink-0">
            {/* 1-Tap Quick Dial on Mobile (Min 44x44px touch area) */}
            <ActionIcon
              component="a"
              href="tel:+919664988493"
              size={40}
              radius="md"
              variant="light"
              color="teal"
              aria-label="Direct Phone Call"
              className="active:scale-95 transition-transform"
            >
              <IconPhone size={18} />
            </ActionIcon>

            {/* Mobile Hamburger Button with 44x44px Touch Target */}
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
        </Group>
      </Container>

      {/* Mobile Slide-over Drawer with Locked Background Scrolling */}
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
            <Image src="/logo.png" alt="Sealox" h={34} w="auto" fit="contain" />
          </Group>
        }
        styles={{
          content: {
            display: 'flex',
            flexDirection: 'column',
          },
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
            const isActive =
              itm.link === '/' ? location.pathname === '/' : location.pathname.startsWith(itm.link);

            if (itm.children) {
              return (
                <Box key={itm.link}>
                  <UnstyledButton
                    onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                    className="active:bg-slate-100 transition-colors"
                    style={{
                      width: '100%',
                      minHeight: 48,
                      padding: '12px 14px',
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: isActive ? '#EEF8F0' : 'transparent',
                      color: isActive ? '#50B861' : '#1F2937',
                      fontWeight: 600,
                      fontSize: '15px',
                    }}
                  >
                    <Text inherit>{itm.title}</Text>
                    <IconChevronDown
                      size={18}
                      style={{
                        transform: mobileProductsOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease',
                        color: '#6B7280',
                      }}
                    />
                  </UnstyledButton>

                  <Collapse expanded={mobileProductsOpen}>
                    <Stack gap={4} pl={14} pt={4} pb={4}>
                      {itm.children.map((child) => {
                        const isChildActive = location.pathname === child.link;
                        return (
                          <UnstyledButton
                            key={child.link}
                            component={Link}
                            to={child.link}
                            onClick={closeDrawer}
                            className="active:bg-slate-100 transition-colors"
                            style={{
                              minHeight: 44,
                              padding: '10px 14px',
                              borderRadius: 6,
                              fontSize: '14px',
                              fontWeight: isChildActive ? 600 : 500,
                              color: isChildActive ? '#50B861' : '#4B5563',
                              backgroundColor: isChildActive ? '#F0FDF4' : 'transparent',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                            }}
                          >
                            <IconChevronRight
                              size={14}
                              color={isChildActive ? '#50B861' : '#9CA3AF'}
                            />
                            {child.title}
                          </UnstyledButton>
                        );
                      })}
                    </Stack>
                  </Collapse>
                </Box>
              );
            }

            return (
              <UnstyledButton
                key={itm.link}
                component={Link}
                to={itm.link}
                onClick={closeDrawer}
                className="active:bg-slate-100 transition-colors"
                style={{
                  width: '100%',
                  minHeight: 48,
                  padding: '12px 14px',
                  borderRadius: 8,
                  fontSize: '15px',
                  fontWeight: isActive ? 600 : 500,
                  backgroundColor: isActive ? '#EEF8F0' : 'transparent',
                  color: isActive ? '#50B861' : '#1F2937',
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
            to="/contact"
            onClick={closeDrawer}
            className="active:bg-slate-100 transition-colors"
            style={{
              width: '100%',
              minHeight: 48,
              padding: '12px 14px',
              borderRadius: 8,
              fontSize: '15px',
              fontWeight: location.pathname === '/contact' ? 600 : 500,
              backgroundColor: location.pathname === '/contact' ? '#EEF8F0' : 'transparent',
              color: location.pathname === '/contact' ? '#50B861' : '#1F2937',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            Contact Us
          </UnstyledButton>

          {/* Quick Staff Admin Link */}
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

        {/* Mobile Drawer Bottom CTA & Quick Contacts */}
        <Box pt="xs">
          <Link
            to="/contact"
            onClick={closeDrawer}
            style={{ textDecoration: 'none', display: 'block', width: '100%' }}
          >
            <Button variant="green" style={{ width: '100%', minHeight: 48 }}>
              Request Engineering Quote <IconArrowRight size={18} />
            </Button>
          </Link>

          <Stack gap={12} mt="lg">
            <Group gap={10} wrap="nowrap" align="center">
              <IconPhone size={16} color="#50B861" className="shrink-0" />
              <a href="tel:+919664988493" className="no-underline text-slate-700 text-xs font-medium">
                +91 96649 88493
              </a>
            </Group>
            <Group gap={10} wrap="nowrap" align="center">
              <IconMail size={16} color="#50B861" className="shrink-0" />
              <a
                href="mailto:salessealox@gmail.com"
                className="no-underline text-slate-700 text-xs font-medium break-all"
              >
                salessealox@gmail.com
              </a>
            </Group>
            <Group gap={10} wrap="nowrap" align="flex-start">
              <IconMapPin size={16} color="#50B861" className="mt-0.5 shrink-0" />
              <Text size="xs" c="dimmed" lh={1.4}>
                Gala No. 39, Real Estate Commercial Complex, Rajosana Approach Road, Chappi, Gujarat, 385210
              </Text>
            </Group>
          </Stack>
        </Box>
      </Drawer>
    </Box>
  );
}
