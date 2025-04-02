import { ThemeConfig } from 'antd';

const colors = {
  purple: '#AD1FEA',
  blue: '#4661E6',
  darkBlue: '#373F68',
  white: '#FFFFFF',
  ice: '#F2F4FF',
  gray: '#F7F8FD',
  leadGray: '#3A4374',
  darkGray: '#647196',
  orange: '#F49F85',
  lightBlue: '#62BCFA',
};

const token: ThemeConfig['token'] = {
  fontSizeHeading1: 24,
  fontSizeHeading2: 20,
  fontSizeHeading3: 18,
  fontSizeHeading4: 14,
  fontSize: 16,
  fontFamily: 'Jost',

  borderRadius: 10,

  colorPrimary: colors.blue,
  colorText: colors.darkBlue,
  colorTextSecondary: colors.leadGray,
};

const components: ThemeConfig['components'] = {
  Button: {
    defaultBg: colors.ice,
    defaultHoverBg: colors.ice,
    defaultHoverBorderColor: colors.blue,
    defaultHoverColor: token.colorPrimary,
    defaultColor: token.colorPrimary,
    colorBorder: 'transparent',
    colorText: colors.white,
    fontWeight: 600,

    colorLink: token.colorPrimary,
  },
  Typography: {
    titleMarginBottom: 6,
    colorTextDescription: colors.darkGray,
  },
  Grid: {
    margin: 0,
  },
};

export const theme: ThemeConfig = { cssVar: true, token, components };
