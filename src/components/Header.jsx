import React from 'react';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <img src={import.meta.env.BASE_URL + 'prime-mark.svg'} alt="" width="38" height="38" />
      <span>PRIME / Sales console</span>
    </header>
  );
}
