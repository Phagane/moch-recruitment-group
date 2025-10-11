import { createStyles, css } from "antd-style";

export const useStyles = createStyles(() => ({
    footer: css`
        background-color: #5483b3 !important;
        color: #c1e8ff;
        padding: 3rem 2rem 1rem 2rem;
        font-size: 0.9rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
        `,

    footerContent: css`
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        max-width: 1200px;

        @media (max-width: 768px) {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
        }
        `,

    footerLogo: css`
        font-size: 1.25rem;
        font-weight: 700;

        a {
            color: #052659;
            text-decoration: none;
        }
        `,

    footerLinks: css`
        display: flex;
        gap: 2rem;

        a {
            color: #052659;
            text-decoration: none;
            transition: color 0.3s;

            &:hover {
            color: #ffffff;
            }
        }

        @media (max-width: 768px) {
            flex-wrap: wrap;
            justify-content: center;
        }
        `,

    socialLinks: css`
        display: flex;
        gap: 1rem;
        font-size: 1.5rem;

        a {
            color: #052659;
            transition: color 0.3s;

            &:hover {
            color: #ffffff;
            }
        }
        `,

    footerCopyright: css`
        text-align: center;
        color: #c1e8ff;
        font-size: 0.8rem;
        `,

}));
