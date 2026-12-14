"use client";

import styles from './MenuBar.module.css';
import Image from 'next/image';
import { useState, useEffect } from 'react';

interface MenuBarProps {
  onOpenPortfolio?: () => void;
  onOpenContact?: () => void;
}

export default function MenuBar({ onOpenPortfolio, onOpenContact }: MenuBarProps) {
  const [timeString, setTimeString] = useState<string>('');

  useEffect(() => {
    const initialUpdate = setTimeout(() => setTimeString(new Date().toLocaleTimeString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })), 0);
    
    // Optional: update time every minute
    const interval = setInterval(() => {
      setTimeString(new Date().toLocaleTimeString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }));
    }, 60000);
    
    return () => { clearTimeout(initialUpdate); clearInterval(interval); };
  }, []);

  return (
    <div className={styles.menuBar}>
      <div className={styles.left}>
        <span className={styles.appleLogo}>
          <Image src="/images/logo.svg" alt="Apple" width={19} height={19} />
        </span>
        <button type="button" className={styles.brand} onClick={onOpenPortfolio}>
          Ansh&apos;s Portfolio
        </button>
        <span className={styles.menuItem} onClick={onOpenPortfolio}>Projects</span>
        <span className={styles.menuItem} onClick={onOpenContact}>Contact</span>
        <span className={styles.menuItem} onClick={() => window.open('/files/resume.pdf', '_blank')}>Resume</span>
      </div>
      <div className={styles.right}>
        <span className={styles.icon}>
          <Image src="/icons/wifi.svg" alt="Wifi" width={19} height={19} />
        </span>
        <span className={styles.icon}>
          <Image src="/icons/search.svg" alt="Search" width={19} height={19} />
        </span>
        <span className={styles.icon}>
          <Image src="/icons/info.svg" alt="Info" width={19} height={19} />
        </span>
        <span className={styles.time}>{timeString}</span>
      </div>
    </div>
  );
}
