"use client";
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Box } from '@mui/material';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import PeopleIcon from '@mui/icons-material/People';
import AssignmentIcon from '@mui/icons-material/Assignment';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import HomeIcon from '@mui/icons-material/Home';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './sidebarAnimations.css';

export const drawerWidth = 220;

const navItems = [
  { text: "Dashboard", icon: <HomeIcon />, href: "/" },
  { text: "Books", icon: <LibraryBooksIcon />, href: "/books" },
  { text: "Authors", icon: <PeopleIcon />, href: "/authors" },
  { text: "Members", icon: <PeopleIcon />, href: "/members" },
  { text: "Transactions", icon: <AssignmentIcon />, href: "/transactions" },
  { text: "Fines", icon: <MonetizationOnIcon />, href: "/fines" },
];

interface SidebarProps {
  variant: 'permanent' | 'temporary';
  open: boolean;
  onClose?: () => void;
}

export default function Sidebar({ variant, open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={onClose}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        display: { xs: variant === 'permanent' ? 'none' : 'block', sm: 'block' },
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: 'border-box',
          background: '#fff',
          borderRight: '1px solid #e3e8ee',
          boxShadow: '2px 0 8px 0 rgba(25, 118, 210, 0.04)',
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto', pt: 2 }}>
        <List>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <ListItemButton
                key={item.text}
                component={Link}
                href={item.href}
                selected={isActive}
                aria-current={isActive ? 'page' : undefined}
                sx={{
                  my: 0.5,
                  mx: 1,
                  borderRadius: 2,
                  position: 'relative',
                  pl: 3,
                  py: 1.2,
                  transition: 'background 0.2s, transform 0.18s',
                  color: isActive ? 'primary.main' : 'text.secondary',
                  fontWeight: isActive ? 700 : 500,
                  background: isActive ? 'rgba(25, 118, 210, 0.08)' : 'transparent',
                  boxShadow: isActive ? '0 2px 8px 0 rgba(25, 118, 210, 0.07)' : 'none',
                  '&:hover': {
                    background: 'rgba(25, 118, 210, 0.12)',
                    color: 'primary.main',
                    transform: 'translateX(4px) scale(1.03)',
                  },
                  '&::before': isActive ? {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: 8,
                    bottom: 8,
                    width: '4px',
                    borderRadius: '4px',
                    background: 'linear-gradient(180deg, #1976d2 0%, #42a5f5 100%)',
                  } : {},
                }}
              >
                <ListItemIcon sx={{
                  minWidth: 36,
                  color: isActive ? 'primary.main' : 'text.secondary',
                  transition: 'color 0.2s, transform 0.18s',
                  ...(isActive && { transform: 'scale(1.15)' }),
                }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontWeight: isActive ? 700 : 500,
                    fontSize: 16,
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
} 