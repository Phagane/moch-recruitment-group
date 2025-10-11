import { createStyles, css } from "antd-style";

export const useStyles = createStyles(() => ({
  navbar: css`
    position: sticky;
    top: 0;
    width: 100%;
    background-color: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(10px);
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    z-index: 1000;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  `,

  logo: css`
    font-size: 1.5rem;
    font-weight: 700;
    a {
      color: #052659; /* dark text for contrast */
      text-decoration: none;
    }
  `,

  navLinks: css`
    display: flex;
    gap: 2rem;

    a {
      color: #052659;
      font-weight: 500;
      padding-bottom: 4px;
      position: relative;
      transition: color 0.3s;

      &:hover {
        color: #000000;
      }

      &.active::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: -2px;
        width: 100%;
        height: 3px;
        background-color: #052659;
        border-radius: 2px;
      }
    }

    @media (max-width: 768px) {
      display: none;
    }
  `,

  hamburger: css`
    display: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #052659;

    @media (max-width: 768px) {
      display: block;
    }
  `,

  mobileMenu: css`
    position: absolute;
    top: 100%;
    right: 0;
    width: 100%;
    background-color: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    display: flex;
    flex-direction: column;
    padding: 1.5rem 2rem;
    gap: 1rem;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);

    a {
      color: #052659;
      font-weight: 500;
      text-decoration: none;
      font-size: 1.2rem;

      &:hover {
        color: #000000;
      }

    }

    @media (min-width: 769px) {
      display: none;
    }
  `,
}));
