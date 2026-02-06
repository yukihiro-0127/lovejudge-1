import type { LoveTypeId, CompatEntry } from './types'

type CompatMatrix = Record<LoveTypeId, Record<LoveTypeId, CompatEntry>>

const H = 'High' as const
const M = 'Medium' as const
const L = 'Low' as const

function e(
  grade: 'High' | 'Medium' | 'Low',
  rJa: string, rEn: string,
  tJa: string, tEn: string,
): CompatEntry {
  return { grade, reasonJa: rJa, reasonEn: rEn, tipsJa: tJa, tipsEn: tEn }
}

// Self-compatibility for each type
const selfCompat: Record<LoveTypeId, CompatEntry> = {
  anchor: e(H,
    '同じ安定感を求めるため穏やかな関係を築ける',
    'Shared need for stability creates a calm partnership',
    '変化が足りなくなる前に、二人で新しい体験を',
    'Introduce new experiences together before monotony sets in'),
  chaser: e(L,
    'どちらも追いたいため主導権争いになりやすい',
    'Both want to pursue, leading to power struggles',
    '交互にリードする仕組みを作ろう',
    'Create a system where you take turns leading'),
  caretaker: e(M,
    'お互いを思いやれるが、自分のケアが後回しに',
    'Mutual caring, but both neglect their own needs',
    '「受け取る日」を交互に設定しよう',
    'Set alternating "receiving days" for each partner'),
  architect: e(M,
    '論理的に設計された関係だが感情面が薄れがち',
    'A well-designed relationship, but emotion may fade',
    '週に一度、計画なしの時間を過ごしてみよう',
    'Spend one unstructured evening per week together'),
  resonator: e(M,
    '深い共鳴が生まれるが、不安が増幅されるリスク',
    'Deep resonance, but anxiety can amplify between you',
    '外の友人関係も大切にしてバランスを取ろう',
    'Maintain outside friendships to balance the intensity'),
  explorer: e(H,
    '互いの自由を尊重できる理想的な関係',
    'Both respect each other\'s freedom naturally',
    '共有の思い出づくりも意識的に行おう',
    'Be intentional about creating shared memories'),
  fortress: e(L,
    '二人とも壁が厚く、関係が深まりにくい',
    'Both struggle to open up, making depth difficult',
    '小さな自己開示を少しずつ増やしていこう',
    'Gradually increase small acts of vulnerability'),
  teammate: e(H,
    '最も安定した対等なパートナーシップを築ける',
    'Builds the most balanced, egalitarian partnership',
    'ロマンティックな要素を忘れずに',
    'Don\'t forget to add romantic gestures'),
  spark: e(L,
    'エネルギーが高すぎて消耗が早い',
    'Too much energy can lead to rapid burnout',
    '静かに過ごす日も計画的に入れよう',
    'Schedule deliberate quiet days together'),
  phoenix: e(H,
    '互いの変化を理解し成長を支え合える',
    'Both understand transformation and support growth',
    '過去に囚われず「今の二人」に集中しよう',
    'Focus on who you are now, not who you were'),
}

// Helper – builds symmetric matrix
function buildMatrix(): CompatMatrix {
  const matrix = {} as CompatMatrix
  const types: LoveTypeId[] = [
    'anchor', 'chaser', 'caretaker', 'architect', 'resonator',
    'explorer', 'fortress', 'teammate', 'spark', 'phoenix',
  ]

  // Initialize with medium defaults
  for (const a of types) {
    matrix[a] = {} as Record<LoveTypeId, CompatEntry>
    for (const b of types) {
      if (a === b) {
        matrix[a][b] = selfCompat[a]
      } else {
        matrix[a][b] = e(M,
          'お互いの違いを理解すれば良い関係を築ける',
          'Understanding differences leads to a good relationship',
          '相手の価値観を否定せず、まず理解しよう',
          'Seek to understand your partner\'s values before judging')
      }
    }
  }

  // Override specific high/low pairs
  const set = (a: LoveTypeId, b: LoveTypeId, entry: CompatEntry) => {
    matrix[a][b] = entry
    matrix[b][a] = entry
  }

  // anchor combinations
  set('anchor', 'caretaker', e(H,
    'ケア職人の献身をAnchorが安定の中で受け止められる',
    'Caretaker\'s devotion is well-received in Anchor\'s stable environment',
    'Anchorも感謝を言葉にして返そう',
    'Anchor should express gratitude verbally'))

  set('anchor', 'teammate', e(H,
    '安定×対等で最強のパートナーシップ',
    'Stability meets equality for a powerhouse partnership',
    '外部との関わりも大切に',
    'Keep engaging with the world outside your partnership'))

  set('anchor', 'explorer', e(L,
    '安定 vs 自由で根本的にペースが合わない',
    'Stability clashes with freedom—fundamentally different paces',
    '「一緒にいる時間」と「自由な時間」を明確に分けよう',
    'Clearly define "together time" vs "free time"'))

  set('anchor', 'spark', e(L,
    '安定を求めるAnchorにSparkの変化は刺激が強すぎる',
    'Anchor craves calm, Spark craves chaos—a tough mix',
    'Sparkの遊び心をAnchorの安全圏の中で楽しむ工夫を',
    'Channel Spark\'s playfulness within Anchor\'s comfort zone'))

  // chaser combinations
  set('chaser', 'fortress', e(M,
    'Chaserは追い、Fortressは逃げる—情熱的だが疲れやすい',
    'Chaser pursues, Fortress retreats—passionate but draining',
    'Fortressのペースを尊重し、Chaserは余白を楽しむ練習を',
    'Respect Fortress\'s pace; Chaser, practice enjoying stillness'))

  set('chaser', 'resonator', e(H,
    '情熱と共鳴が合わさりドラマチックな恋に',
    'Passion meets resonance for a dramatic love story',
    '地に足をつける時間も大切にしよう',
    'Make time for grounded, everyday moments'))

  set('chaser', 'spark', e(H,
    'エネルギーの波長が合い、退屈しない関係',
    'Matched energy keeps boredom at bay',
    '燃え尽きる前に休む仕組みを二人で作ろう',
    'Build in rest periods before burnout hits'))

  // caretaker combinations
  set('caretaker', 'architect', e(M,
    'ケアの温かさとロジックの冷静さが補い合える',
    'Warmth of care balances the cool logic of architecture',
    'ArchitectはCaretakerの気持ちを論理で片付けないように',
    'Architect: don\'t rationalize Caretaker\'s emotions away'))

  set('caretaker', 'fortress', e(M,
    'Caretakerは壁を溶かす力があるが、消耗注意',
    'Caretaker can melt Fortress\'s walls, but may exhaust themselves',
    'Caretakerは自分のケアも忘れずに',
    'Caretaker, remember to take care of yourself too'))

  set('caretaker', 'resonator', e(H,
    '深い感情レベルで繋がり、温かい関係を築ける',
    'Deep emotional connection creates a warm relationship',
    '互いの境界線を意識して健全さを保とう',
    'Be mindful of boundaries to keep the relationship healthy'))

  // architect combinations
  set('architect', 'teammate', e(H,
    '設計者と共闘者は合理的で対等な関係を作れる',
    'Architect and Teammate build a rational, equal partnership',
    '感情の余白も残しておこう',
    'Leave room for emotional spontaneity'))

  set('architect', 'explorer', e(M,
    '設計 vs 冒険で方向性の違いが出やすい',
    'Structure vs adventure—directional conflict is common',
    '旅行計画はArchitect、行き先選びはExplorerと分担',
    'Let Architect plan logistics, Explorer picks destinations'))

  set('architect', 'spark', e(L,
    'Architectの秩序をSparkが壊しがち',
    'Spark tends to disrupt Architect\'s carefully built order',
    'Sparkの提案を即却下せず「実験」として試してみよう',
    'Don\'t reject Spark\'s ideas outright—try them as experiments'))

  // resonator combinations
  set('resonator', 'fortress', e(L,
    '共鳴を求めるResonatorにFortressの壁は辛い',
    'Resonator craves connection Fortress struggles to provide',
    '手紙や文章で気持ちを伝える方法を試してみよう',
    'Try expressing feelings through letters or writing'))

  set('resonator', 'explorer', e(M,
    '新しい体験を共有できるが、深さが足りない場面も',
    'Shared adventures, but depth of connection may vary',
    '旅先で深い会話をする時間を意識的に設けよう',
    'Carve out time for deep conversation during adventures'))

  // explorer combinations
  set('explorer', 'fortress', e(M,
    '距離感を許容できるが、関係が前に進みにくい',
    'Both tolerate distance, but forward momentum is slow',
    '月に1回、二人の関係の方向性を確認しよう',
    'Check in monthly on where the relationship is heading'))

  set('explorer', 'spark', e(H,
    '自由×刺激で最もエキサイティングなカップル',
    'Freedom meets excitement for the most thrilling pairing',
    '地に足をつける共通の場所（帰る家）を作ろう',
    'Create a shared grounding space—a place to call home'))

  // teammate combinations
  set('teammate', 'phoenix', e(H,
    '変化に強いPhoenixをTeammateが支える理想形',
    'Teammate provides the stability Phoenix needs through change',
    'Phoenixの変化をTeammateが「一緒に」楽しむ姿勢を',
    'Teammate, embrace Phoenix\'s transformations as shared journeys'))

  set('teammate', 'caretaker', e(H,
    '対等にケアし合える心地よい関係',
    'Equal exchange of care creates genuine comfort',
    '時にはケアを忘れて純粋に遊ぶ日も必要',
    'Sometimes forget about caring and just have fun'))

  // phoenix combinations
  set('phoenix', 'resonator', e(H,
    '変化と共鳴が合わさり、成長し続ける関係',
    'Transformation meets resonance for ever-evolving love',
    '「変わらない部分」も認め合おう',
    'Acknowledge what stays constant between you'))

  set('phoenix', 'anchor', e(M,
    'Anchorの安定がPhoenixの変化を支えられるが摩擦も',
    'Anchor\'s stability supports Phoenix but friction can arise',
    '変化の波が来たら一緒にサーフィンする気持ちで',
    'When change comes, surf the wave together'))

  set('phoenix', 'fortress', e(L,
    '変化を受け入れるPhoenixと変化を拒むFortressは対照的',
    'Phoenix embraces change while Fortress resists it—a contrast',
    'お互いの「怖いもの」を共有することから始めよう',
    'Start by sharing what each of you fears most'))

  return matrix
}

export const COMPAT_MATRIX = buildMatrix()

export function getCompatibility(a: LoveTypeId, b: LoveTypeId): CompatEntry {
  return COMPAT_MATRIX[a][b]
}
