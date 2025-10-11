import { createStyles, css } from "antd-style";

export const useStyles = createStyles(({ token }) => ({
  navbar: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background-color: ${token.colorBgBase};
    box-shadow: 0 0.25rem 0.5rem rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 1000;
  `,
  logo: css`
    font-size: 1.5rem;
    font-weight: 600;
  `,
  navLinks: css`
    display: flex;
    gap: 2rem;

    @media (max-width: 48rem) {
      display: none;
    }
  `,
  navItem: css`
    font-size: 1rem;
    font-weight: 500;
    &:hover {
      color: ${token.colorPrimary};
    }
  `,
  menuButton: css`
    display: none;

    @media (max-width: 48rem) {
      display: block;
    }
  `,
  drawerLinks: css`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding: 2rem 1.5rem;
  `,
}));