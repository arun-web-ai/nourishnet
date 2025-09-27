import React from 'react';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import './AppHeader.css';

const AppHeader = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="14" fill="url(#gradient1)" stroke="url(#gradient2)" strokeWidth="2"/>
              <path d="M8 12h16c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2v-8c0-1.1.9-2 2-2z" fill="white"/>
              <path d="M10 14h12v6H10z" fill="url(#gradient3)"/>
              <circle cx="16" cy="17" r="1.5" fill="white"/>
              <path d="M14 20h4" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#667eea"/>
                  <stop offset="100%" stopColor="#764ba2"/>
                </linearGradient>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6"/>
                  <stop offset="100%" stopColor="#7c3aed"/>
                </linearGradient>
                <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b"/>
                  <stop offset="100%" stopColor="#d97706"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1>NurishNet</h1>
        </div>
        
        <div className="header-auth">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="signin-btn">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>
          
          <SignedIn>
            <UserButton 
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  avatarBox: "user-avatar-box",
                  userButtonPopoverCard: "user-popover-card",
                  userButtonPopoverActionButton: "user-popover-action",
                  userButtonPopoverActionButtonText: "user-popover-action-text",
                  userButtonPopoverFooter: "user-popover-footer"
                }
              }}
            />
          </SignedIn>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
