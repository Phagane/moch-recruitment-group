import { createStyles, css } from "antd-style";

export const useStyles = createStyles(() => ({
  banner: css`
    width: 100%;
    height: 50vh;
    background: linear-gradient(
        rgba(0, 0, 0, 0.45),
        rgba(0, 0, 0, 0.45)
      ),
      url("/banner.jpg") center/cover no-repeat;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 0 2rem;
    color: #ffffff;
  `,

  bannerText: css`
    font-size: 3rem;
    font-weight: 700;
    line-height: 1.3;
    margin-bottom: 1rem;
    @media (max-width: 48rem) {
      font-size: 2rem;
    }
  `,

  bannerSubtext: css`
    font-size: 1.2rem;
    max-width: 40rem;
    @media (max-width: 48rem) {
      font-size: 1rem;
    }
  `,

  contactSection: css`
  padding: 6rem 2rem;
  background-color: #f0f4f8; /* softer page background */
  display: flex;
  justify-content: center;
`,

  contactFormWrapper: css`
    width: 100%;
    max-width: 650px;
    background-color: #5483B3; /* slightly tinted form background */
    padding: 3rem 2rem;
    border-radius: 1rem;
    box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.1);
    `,

  contactHeading: css`
    font-size: 2rem;
    color: #052659;
    text-align: center;
    margin-bottom: 2rem;
  `,

  formItem: css`
    margin-bottom: 1.5rem;
    color: #ffffff;

    .ant-form-item-label > label {
      color: #ffffff;
      font-size: 1rem;
    }
  `,

  submitButton: css`
    background-color: #052659;
    border: none;
    color: #ffffff;
    font-weight: 500;
    padding: 0.75rem 2rem;
    border-radius: 1rem;
    transition: all 0.3s ease;
    width: 100%;

    &:hover {
      background-color: #c1e8ff !important;
      color: #021024 !important;
    }
  `,

   spinner: css`
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.45);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
  `,
}));
