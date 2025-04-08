import { ThemeConfig } from 'antd';

import { colors } from '@/theme/colors';
import { lighten } from '@/theme/colorsUtils';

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
    defaultHoverBg: '#CFD7FF',
    defaultHoverBorderColor: colors.surface,
    defaultHoverColor: token.colorPrimary,
    defaultActiveBg: colors.surface,
    defaultActiveBorderColor: colors.surface,
    defaultActiveColor: colors.accent,
    defaultColor: token.colorPrimary,
    colorBorder: 'transparent',
    colorText: colors.base,
    colorLink: token.colorPrimary,
    colorPrimary: colors.primary,
    colorPrimaryHover: lighten(colors.primary, 20),
    colorPrimaryActive: lighten(colors.primary, 10),

    controlHeight: 44,

    fontSize: 14,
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

  Tag: {
    defaultBg: colors.surface,
    defaultColor: token.colorPrimary,
    colorBorder: 'transparent',
  },
};

export const theme: ThemeConfig = { cssVar: true, token, components };
