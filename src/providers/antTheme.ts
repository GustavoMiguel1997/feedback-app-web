import { ThemeConfig } from 'antd';

const token: ThemeConfig['token'] = {
  fontSizeHeading1: 24,
  fontSizeHeading2: 20,
  fontSizeHeading3: 18,
  fontSizeHeading4: 14,
  fontSize: 16,

  colorPrimary: '#4661E6',
  colorText: '#fff',
};

const components: ThemeConfig['components'] = {
  Typography: {
    titleMarginBottom: 6,
  },
  Grid: {
    margin: 0,
  },
};

export const theme: ThemeConfig = { cssVar: true, token, components };
