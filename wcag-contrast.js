const pairs = [
  // LIGHT THEME — text on surfaces
  { name: 'L textSecondary #5A4E4E on white', fg: '#5A4E4E', bg: '#FFFFFF' },
  { name: 'L textSecondary #5A4E4E on desk', fg: '#5A4E4E', bg: '#FAF5F0' },
  { name: 'L textMuted #625656 on white', fg: '#625656', bg: '#FFFFFF' },
  { name: 'L textMuted #625656 on desk', fg: '#625656', bg: '#FAF5F0' },
  { name: 'L textPrimary #201515 on white', fg: '#201515', bg: '#FFFFFF' },
  { name: 'L textPrimary #201515 on desk', fg: '#201515', bg: '#FAF5F0' },
  
  // LIGHT THEME — accent with white text
  { name: 'L accent #8C2F09 w/ white text', fg: '#FFFFFF', bg: '#8C2F09' },
  { name: 'L accentHover #7C2908 w/ white text', fg: '#FFFFFF', bg: '#7C2908' },
  
  // LIGHT THEME — activity card text on backgrounds
  { name: 'L actBlueText #0D4F8C on #E3F2FD', fg: '#0D4F8C', bg: '#E3F2FD' },
  { name: 'L actGreenText #165A1E on #E8F5E9', fg: '#165A1E', bg: '#E8F5E9' },
  { name: 'L actPurpleText #641988 on #F3E5F5', fg: '#641988', bg: '#F3E5F5' },
  { name: 'L actAmberText #6E4B00 on #FFF8E1', fg: '#6E4B00', bg: '#FFF8E1' },
  { name: 'L actPinkText #960C44 on #FCE4EC', fg: '#960C44', bg: '#FCE4EC' },
  
  // LIGHT THEME — category colors on white and desk
  { name: 'L catMath #5A2ED0 on white', fg: '#5A2ED0', bg: '#FFFFFF' },
  { name: 'L catMath #5A2ED0 on desk', fg: '#5A2ED0', bg: '#FAF5F0' },
  { name: 'L catEnglish #A21A1A on white', fg: '#A21A1A', bg: '#FFFFFF' },
  { name: 'L catEnglish #A21A1A on desk', fg: '#A21A1A', bg: '#FAF5F0' },
  { name: 'L catSocial #704C00 on white', fg: '#704C00', bg: '#FFFFFF' },
  { name: 'L catSocial #704C00 on desk', fg: '#704C00', bg: '#FAF5F0' },
  { name: 'L catScience #136030 on white', fg: '#136030', bg: '#FFFFFF' },
  { name: 'L catScience #136030 on desk', fg: '#136030', bg: '#FAF5F0' },
  { name: 'L catCompSci #005980 on white', fg: '#005980', bg: '#FFFFFF' },
  { name: 'L catCompSci #005980 on desk', fg: '#005980', bg: '#FAF5F0' },
  { name: 'L catWorldLang #5E3EA0 on white', fg: '#5E3EA0', bg: '#FFFFFF' },
  { name: 'L catWorldLang #5E3EA0 on desk', fg: '#5E3EA0', bg: '#FAF5F0' },
  { name: 'L catArts #A01848 on white', fg: '#A01848', bg: '#FFFFFF' },
  { name: 'L catArts #A01848 on desk', fg: '#A01848', bg: '#FAF5F0' },
  { name: 'L catPhysEd #005C65 on white', fg: '#005C65', bg: '#FFFFFF' },
  { name: 'L catPhysEd #005C65 on desk', fg: '#005C65', bg: '#FAF5F0' },
  
  // LIGHT THEME — status
  { name: 'L statusSuccess #1A6020 on white', fg: '#1A6020', bg: '#FFFFFF' },
  { name: 'L statusLive #0B6028 on #DCFCE7', fg: '#0B6028', bg: '#DCFCE7' },
  
  // DARK THEME — text on surfaces
  { name: 'D textSecondary #B8B0B0 on paper', fg: '#B8B0B0', bg: '#252120' },
  { name: 'D textSecondary #B8B0B0 on desk', fg: '#B8B0B0', bg: '#2F2426' },
  { name: 'D textMuted #BAB1B1 on paper', fg: '#BAB1B1', bg: '#252120' },
  { name: 'D textMuted #BAB1B1 on desk', fg: '#BAB1B1', bg: '#2F2426' },
  { name: 'D textPrimary #F0EBE6 on paper', fg: '#F0EBE6', bg: '#252120' },
  { name: 'D textPrimary #F0EBE6 on desk', fg: '#F0EBE6', bg: '#2F2426' },
  
  // DARK THEME — accent with dark text
  { name: 'D accent #FF8040 w/ dark text #201515', fg: '#201515', bg: '#FF8040' },
  { name: 'D accentHover #FF9058 w/ dark text', fg: '#201515', bg: '#FF9058' },
  
  // DARK THEME — activity card text on backgrounds
  { name: 'D actBlueText #8ED4FF on #1E3A5F', fg: '#8ED4FF', bg: '#1E3A5F' },
  { name: 'D actGreenText #98D89A on #1E3E28', fg: '#98D89A', bg: '#1E3E28' },
  { name: 'D actPurpleText #D8A0E8 on #2E1F3D', fg: '#D8A0E8', bg: '#2E1F3D' },
  { name: 'D actAmberText #FBBF24 on #3D3520', fg: '#FBBF24', bg: '#3D3520' },
  { name: 'D actPinkText #F8A0BE on #3D1E2E', fg: '#F8A0BE', bg: '#3D1E2E' },
  
  // DARK THEME — category colors on desk and paper
  { name: 'D catMath #BEA4FF on desk', fg: '#BEA4FF', bg: '#2F2426' },
  { name: 'D catMath #BEA4FF on paper', fg: '#BEA4FF', bg: '#252120' },
  { name: 'D catEnglish #FF9494 on desk', fg: '#FF9494', bg: '#2F2426' },
  { name: 'D catEnglish #FF9494 on paper', fg: '#FF9494', bg: '#252120' },
  { name: 'D catWorldLang #C4A2FF on desk', fg: '#C4A2FF', bg: '#2F2426' },
  { name: 'D catWorldLang #C4A2FF on paper', fg: '#C4A2FF', bg: '#252120' },
  { name: 'D catArts #FF8EC4 on desk', fg: '#FF8EC4', bg: '#2F2426' },
  { name: 'D catArts #FF8EC4 on paper', fg: '#FF8EC4', bg: '#252120' },
  // Already passing dark cats for reference:
  { name: 'D catSocial #FFB860 on desk', fg: '#FFB860', bg: '#2F2426' },
  { name: 'D catScience #7EFFC0 on desk', fg: '#7EFFC0', bg: '#2F2426' },
  { name: 'D catCompSci #60D4FF on desk', fg: '#60D4FF', bg: '#2F2426' },
  { name: 'D catPhysEd #40F0FF on desk', fg: '#40F0FF', bg: '#2F2426' },
  
  // DARK THEME — status
  { name: 'D statusLive #58E690 on #1E3E28', fg: '#58E690', bg: '#1E3E28' },
  
  // CSS OVERRIDES — placeholder text
  { name: 'L placeholder #5E5252 on white', fg: '#5E5252', bg: '#FFFFFF' },
  { name: 'D placeholder #B8B0B0 on paper', fg: '#B8B0B0', bg: '#252120' },
  
  // CSS OVERRIDES — error text
  { name: 'L error #A52020 on white', fg: '#A52020', bg: '#FFFFFF' },
  { name: 'D error #FF9494 on paper', fg: '#FF9494', bg: '#252120' },
  
  // CSS OVERRIDES — alert titles
  { name: 'L alert blue #0E4C85 on #D0EBFF', fg: '#0E4C85', bg: '#D0EBFF' },
  { name: 'L alert green #155C2A on #D3F9D8', fg: '#155C2A', bg: '#D3F9D8' },
  { name: 'L alert yellow #6E4900 on #FFF9DB', fg: '#6E4900', bg: '#FFF9DB' },
  { name: 'L alert red #961616 on #FFE3E3', fg: '#961616', bg: '#FFE3E3' },
  { name: 'L alert orange #8C2F09 on white', fg: '#8C2F09', bg: '#FFFFFF' },
  
  // DARK THEME - accent as text on surfaces (for links etc)
  { name: 'D accent #FF8040 as text on desk', fg: '#FF8040', bg: '#2F2426' },
  { name: 'D accent #FF8040 as text on paper', fg: '#FF8040', bg: '#252120' },
];

// WCAG contrast ratio calculation
function hexToRgb(hex) {
  hex = hex.replace('#', '');
  return {
    r: parseInt(hex.substr(0, 2), 16) / 255,
    g: parseInt(hex.substr(2, 2), 16) / 255,
    b: parseInt(hex.substr(4, 2), 16) / 255,
  };
}

function linearize(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

function contrastRatio(hex1, hex2) {
  const l1 = luminance(hex1);
  const l2 = luminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

for (const p of pairs) {
  const ratio = contrastRatio(p.fg, p.bg);
  const passNormal = ratio >= 7.0 ? 'PASS' : 'FAIL';
  const passLarge = ratio >= 4.5 ? 'pass' : 'FAIL';
  const passUI = ratio >= 3.0 ? 'pass' : 'FAIL';
  console.log(`${p.name}: ${ratio.toFixed(2)}:1 [Normal:${passNormal}] [Large:${passLarge}] [UI:${passUI}]`);
}
