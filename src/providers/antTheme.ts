import { ThemeConfig } from 'antd';

export const colors = {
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
  colorBgBase: colors.white,

  controlHeight: 48,
  paddingSM: 20,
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
    colorLink: token.colorPrimary,
    controlHeight: 44,

    colorPrimary: colors.purple,
    colorPrimaryHover: '#be45f1',

    fontWeight: 600,
  },

  Typography: {
    titleMarginBottom: 6,
    colorTextDescription: colors.darkGray,
  },

  Grid: {
    margin: 0,
    padding: 0,
  },

  Select: {
    borderRadius: 5,
    colorBorder: 'transparent',
    controlHeight: 48,
    colorBgContainer: colors.gray,
    optionSelectedBg: 'transparent',
    optionSelectedColor: colors.darkBlue,
    optionSelectedFontWeight: 400,
    optionPadding: '12px 24px',
    selectorBg: colors.gray,
  },
};

export const theme: ThemeConfig = { cssVar: true, token, components };
