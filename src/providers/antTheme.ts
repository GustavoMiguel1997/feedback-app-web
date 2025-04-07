import { ThemeConfig } from 'antd';

export const colors = {
  primary: '#AD1FEA', // purple
  secondary: '#3A4374',
  accent: '#4661E6', // blue (secundária)
  action: '#62BCFA', // lightBlue (ações menores)

  background: '#F7F8FD', // gray (background secundário)
  surface: '#F2F4FF', // ice (cards, containers)
  base: '#FFFFFF', // white (background base)
  overlay: '#373F68', // darkBlue (área densa)

  text: '#373F68', // darkBlue (texto principal)
  textSecondary: '#3A4374', // leadGray
  textMuted: '#647196', // darkGray (usado em texto desabilitado, por exemplo)

  onPrimary: '#FFFFFF', // texto em cima do primary
  warning: '#F49F85', // orange
  danger: '#D73737',
};

const token: ThemeConfig['token'] = {
  fontSizeHeading1: 24,
  fontSizeHeading2: 20,
  fontSizeHeading3: 18,
  fontSizeHeading4: 14,
  fontSize: 16,
  fontFamily: 'Jost',

  borderRadius: 10,

  colorPrimary: colors.accent,
  colorText: colors.text,
  colorTextSecondary: colors.textSecondary,
  colorBgBase: colors.base,
  colorFillSecondary: colors.background,
  colorFillTertiary: colors.background,

  blue: colors.secondary,
  purple: colors.primary,
  red: colors.danger,

  controlHeight: 48,
  paddingSM: 20,
};

const components: ThemeConfig['components'] = {
  Button: {
    defaultBg: colors.surface,
    defaultHoverBg: colors.surface,
    defaultHoverBorderColor: colors.accent,
    defaultHoverColor: token.colorPrimary,
    defaultColor: token.colorPrimary,
    colorBorder: 'transparent',
    colorText: colors.base,
    colorLink: token.colorPrimary,
    controlHeight: 44,
    fontSize: 14,

    colorPrimary: colors.primary,
    colorPrimaryHover: '#be45f1',

    fontWeight: 600,
  },

  Typography: {
    titleMarginBottom: 6,
    colorTextDescription: colors.textMuted,
  },

  Grid: {
    margin: 0,
    padding: 0,
  },

  Input: {
    borderRadius: 5,
    colorBgContainer: colors.background,
    colorBorder: 'transparent',
  },

  Form: { fontSize: 14 },

  Select: {
    borderRadius: 5,
    colorBorder: '',
    controlHeight: 48,
    optionSelectedBg: 'transparent',
    optionSelectedColor: colors.overlay,
    optionSelectedFontWeight: 400,
    optionPadding: '12px 24px',
    selectorBg: colors.background,
  },
};

export const theme: ThemeConfig = { cssVar: true, token, components };
