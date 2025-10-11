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

  aboutImage: css`
  width: 100%;
  display: flex;
  justify-content: center; /* center image in column */
  img {
    width: 100%;
    max-width: 500px; /* limit width */
    max-height: 400px; /* limit height */
    object-fit: cover; /* cover the box nicely */
    border-radius: 1rem;
    display: block;
  }
`,

  aboutSection: css`
  padding: 6rem 2rem;
  background-color: #f9fbfd;

  /* Ensure Row children align top */
  .ant-row {
    align-items: flex-start;
  }
`,

  aboutText: css`
    font-size: 1.1rem;
    color: #021024;
    line-height: 1.8;

    h2 {
      font-size: 2rem;
      margin-bottom: 1.5rem;
      color: #052659;
    }
  `,

  servicesDetails: css`
    padding: 6rem 2rem;
    background-color: #052659;
  `,

  servicesHeading: css`
    font-size: 2rem;
    text-align: center;
    margin-bottom: 3rem;
    color: #ffffff;
  `,

  serviceCard: css`
    background-color: #ffffff !important;
    border-radius: 1rem;
    padding: 2rem;
    min-height: 18rem;
    text-align: left;
    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.05);

    h3 {
      font-size: 1.4rem;
      margin-bottom: 1rem;
      color: #052659;
    }

    p {
      color: #021024;
      font-size: 1rem;
      line-height: 1.6;
    }
  `,
}));
