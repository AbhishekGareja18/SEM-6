"use client";
import { AppBar, Toolbar, Typography, Box, IconButton, useMediaQuery } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Sidebar, { drawerWidth } from './Sidebar';
import ClientThemeProvider from './ClientThemeProvider';
import HeaderSearchBar from './components/HeaderSearchBar';
import React, { useState, useEffect } from 'react';
import { useTheme } from '@mui/material/styles';
import { useRouter } from 'next/navigation';

const gradientAnimation = `
  @keyframes animatedGradient {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
`;

export default function AppLayout({ children }: React.PropsWithChildren<{}>) {
  const theme = useTheme();
  const isDesktopQuery = useMediaQuery(theme.breakpoints.up('sm'));
  const [isDesktop, setIsDesktop] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  // Prevent hydration mismatch by setting isDesktop after mount
  useEffect(() => {
    setMounted(true);
    setIsDesktop(isDesktopQuery);
  }, [isDesktopQuery]);

  // Show loading state during hydration to prevent mismatch
  if (!mounted) {
    return (
      <ClientThemeProvider>
        <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography>Loading...</Typography>
        </Box>
      </ClientThemeProvider>
    );
  }

  const handleDrawerToggle = () => setSidebarOpen((open) => !open);
  const handleDrawerClose = () => setSidebarOpen(false);

  // Handle global search
  const handleGlobalSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/books?search=${encodeURIComponent(query)}`);
    }
  };

  return (
    <ClientThemeProvider>
      <style>{gradientAnimation}</style>
      <AppBar
        position="fixed"
        sx={{
          zIndex: 1201,
          color: 'common.white',
          background: 'none',
          boxShadow: 0,
        }}
        elevation={0}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
            backgroundImage:
              'linear-gradient(120deg, rgba(30,40,60,0.7) 0%, #1976d2 40%, #42a5f5 60%, rgba(30,40,60,0.7) 100%), url(/library-bg.jpg)',
            backgroundSize: '200% 200%, cover',
            backgroundPosition: '0% 50%, center',
            animation: 'animatedGradient 8s ease-in-out infinite',
            pointerEvents: 'none',
          }}
        />
        <Toolbar sx={{ gap: 2, position: 'relative', zIndex: 1 }}>
          {!isDesktop && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
              aria-label="open sidebar"
            >
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" noWrap sx={{ flexGrow: 1, fontWeight: 700, color: 'common.white', textShadow: '0 2px 8px rgba(0,0,0,0.25)' }}>
            Library Management System
          </Typography>
          <Box
            sx={{
              minWidth: 220,
              maxWidth: 400,
              width: '100%',
              maxWidth: { xs: 200, sm: 300, md: 400 },
            }}
          >
            <HeaderSearchBar
              onSearch={handleGlobalSearch}
              placeholder="Search library..."
            />
          </Box>
        </Toolbar>
      </AppBar>
      {/* Sidebar: permanent on desktop, temporary on mobile */}
      {isDesktop ? (
        <Sidebar variant="permanent" open={true} />
      ) : (
        <Sidebar variant="temporary" open={sidebarOpen} onClose={handleDrawerClose} />
      )}
      <Box component="main" sx={{ flexGrow: 1, p: 3, ml: isDesktop ? `${drawerWidth}px` : 0 }}>
        <Toolbar />
        {children}
      </Box>
    </ClientThemeProvider>
  );
} 