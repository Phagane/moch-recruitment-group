import { createStyles, css } from "antd-style";

export const useStyles = createStyles(() => ({
  banner: css`
    width: 100%;
    height: 60vh;
    position: relative;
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
    overflow: hidden;

`,
  bannerText: css`
    font-size: 3rem;
    font-weight: 700;
    line-height: 1.3;
    margin-bottom: 1.5rem;

    @media (max-width: 48rem) {
        font-size: 2rem;
    }
    `,
  bannerButton: css`
    font-size: 1rem;
    padding: 0.75rem 2rem;
    border: none;
    background-color: #7da0c4;
    color: #021024;
    border-radius: 0.5rem;
    font-weight: 500;
    transition: all 0.3s ease;
    border-radius: 1rem;

    &:hover {
        background-color: #c1e8ff !important;
        color: #021024 !important;
    }
    `,
  intro: css`
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 4rem;   
    padding: 4rem 2rem;
    background-color: #f9fbfd;

    @media (max-width: 48rem) {
      flex-direction: column;
      text-align: center;
      align-items: center;
      gap: 1.5rem; 
    }
  `,

  introImage: css`
    flex: 0 0 auto;   
    display: flex;
    justify-content: center;
    max-width: 45%;           
    img {
      width: 100%;
      max-width: 450px;         
      max-height: 350px;        
      object-fit: cover;
      border-radius: 1rem;
      display: block;
    }

    @media (max-width: 48rem) {
      max-width: 100%;       
    }
  `,

  introText: css`
    font-size: 1.1rem;
    color: #021024;
    line-height: 1.8;

    h2 {
      font-size: 2rem;
      margin-bottom: 1.5rem;
      color: #052659;
    }
  `,

services: css`
  padding: 4rem 2rem;
  background-color: #052659;
  color: #fff;
  text-align: center;
  overflow-x: auto;
`,

servicesHeading: css`
  font-size: 2rem;
  margin-bottom: 3rem;
  color: #c1e8ff;
`,

serviceCard: css`
  background-color: #5483b3 !important;
  color: #fff;
  border-radius: 1rem;
  text-align: center;
  padding: 2rem 1.5rem;
  width: 100%;
  min-height: 22rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  .ant-card-body {
    padding: 0;
  }

  h3 {
    font-size: 1.25rem;
    margin: 1rem 0;
    color: #c1e8ff;
  }

  p {
    color: #f0f8ff;
    min-height: 4rem;
  }
`,

button: css`
  margin-top: 1.5rem;
  background-color: #7da0c4;
  border: none;
  font-weight: 500;
  &:hover {
    background-color: #c1e8ff !important;
    color: #021024 !important;
  }
`,
}));