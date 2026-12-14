"use client";

import Image from 'next/image';
import styles from './DesktopIcon.module.css';

interface DesktopIconProps {
  label: string;
  iconPath?: string;
  onClick?: () => void;
}

export default function DesktopIcon({ label, iconPath = '/images/folder.png', onClick }: DesktopIconProps) {
  return (
    <button type="button" className={styles.iconContainer} onClick={onClick}>
      <span className={styles.iconWrapper}>
        <Image src={iconPath} alt="" draggable={false} width={96} height={96} className={styles.iconImage} />
      </span>
      <span className={styles.label}>{label}</span>
    </button>
  );
}
