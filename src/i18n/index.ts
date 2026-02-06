import type { Lang } from '../data/types'

const translations = {
  // Navigation
  'nav.home': { ja: 'ホーム', en: 'Home' },
  'nav.quiz': { ja: '診断', en: 'Quiz' },
  'nav.result': { ja: '結果', en: 'Result' },
  'nav.history': { ja: '履歴', en: 'History' },
  'nav.people': { ja: '人物', en: 'People' },

  // Home
  'home.title': { ja: '恋愛タイプ診断', en: 'Love Type Diagnosis' },
  'home.subtitle': { ja: 'あなたの恋愛スタイルを10タイプから診断', en: 'Discover your love style from 10 types' },
  'home.start': { ja: '診断スタート', en: 'Start Diagnosis' },
  'home.resume': { ja: '前回の続き', en: 'Resume Quiz' },
  'home.viewTypes': { ja: '10タイプ一覧', en: 'View All 10 Types' },
  'home.disclaimer': {
    ja: '※この診断は医療・心理診断ではありません。エンターテインメントとして楽しみ、自己理解のヒントとしてご利用ください。個人情報はすべてお使いの端末内にのみ保存され、外部に送信されることはありません。',
    en: 'Note: This is not a medical or psychological assessment. It is designed for entertainment and self-reflection. All data is stored locally on your device and is never sent to any server.',
  },

  // Quiz
  'quiz.progress': { ja: '問 {current} / {total}', en: 'Q{current} / {total}' },
  'quiz.back': { ja: '戻る', en: 'Back' },
  'quiz.next': { ja: '次へ', en: 'Next' },
  'quiz.submit': { ja: '結果を見る', en: 'See Results' },
  'quiz.save': { ja: '途中保存', en: 'Save Progress' },
  'quiz.saved': { ja: '保存しました', en: 'Saved' },
  'quiz.scale1': { ja: 'まったく当てはまらない', en: 'Strongly disagree' },
  'quiz.scale2': { ja: 'あまり当てはまらない', en: 'Disagree' },
  'quiz.scale3': { ja: 'どちらともいえない', en: 'Neutral' },
  'quiz.scale4': { ja: 'やや当てはまる', en: 'Agree' },
  'quiz.scale5': { ja: 'とても当てはまる', en: 'Strongly agree' },

  // Result
  'result.title': { ja: 'あなたの恋愛タイプ', en: 'Your Love Type' },
  'result.subTypes': { ja: 'サブタイプ候補', en: 'Runner-up Types' },
  'result.factors': { ja: '因子スコア', en: 'Factor Scores' },
  'result.topFactors': { ja: '主要因子 TOP3', en: 'Top 3 Factors' },
  'result.whyThisType': { ja: 'なぜこのタイプ？', en: 'Why This Type?' },
  'result.strengths': { ja: '強み', en: 'Strengths' },
  'result.cautions': { ja: '注意点', en: 'Cautions' },
  'result.growth': { ja: '成長のヒント', en: 'Growth Tip' },
  'result.compatibility': { ja: '相性診断', en: 'Compatibility' },
  'result.selectPartner': { ja: '相手のタイプを選択', en: 'Select partner type' },
  'result.compatGrade': { ja: '相性', en: 'Compatibility' },
  'result.compatTips': { ja: 'うまくいくコツ', en: 'Tips' },
  'result.memo': { ja: '今回のメモ', en: 'Session Notes' },
  'result.memoPlaceholder': { ja: '感想や気づきを自由にメモ…', en: 'Write your reflections...' },
  'result.save': { ja: '履歴に保存', en: 'Save to History' },
  'result.saved': { ja: '保存済み', en: 'Saved' },
  'result.share': { ja: 'シェア画像を作成', en: 'Create Share Image' },
  'result.retake': { ja: 'もう一度診断', en: 'Retake Quiz' },
  'result.consistency': { ja: '回答の一貫性', en: 'Answer Consistency' },
  'result.consistencyWarn': { ja: '矛盾する回答が見られます。もう一度考え直してみてもいいかもしれません。', en: 'Some contradictory answers detected. You may want to reconsider and retake.' },
  'result.goodWhen': { ja: '良い時', en: 'When it works' },
  'result.badWhen': { ja: '注意が必要な時', en: 'Watch out when' },

  // History
  'history.title': { ja: '診断履歴', en: 'Diagnosis History' },
  'history.empty': { ja: 'まだ診断履歴がありません', en: 'No diagnosis history yet' },
  'history.compare': { ja: '前回との比較', en: 'Compare with previous' },
  'history.delete': { ja: '削除', en: 'Delete' },
  'history.deleteConfirm': { ja: 'この診断結果を削除しますか？', en: 'Delete this diagnosis result?' },

  // People
  'people.title': { ja: '人物管理', en: 'People' },
  'people.add': { ja: '人物を追加', en: 'Add Person' },
  'people.empty': { ja: 'まだ人物が登録されていません', en: 'No people registered yet' },
  'people.nickname': { ja: 'ニックネーム', en: 'Nickname' },
  'people.tags': { ja: 'タグ', en: 'Tags' },
  'people.save': { ja: '保存', en: 'Save' },
  'people.cancel': { ja: 'キャンセル', en: 'Cancel' },
  'people.delete': { ja: '削除', en: 'Delete' },
  'people.deleteConfirm': { ja: 'この人物を削除しますか？', en: 'Delete this person?' },
  'people.addRelation': { ja: '関係を記録', en: 'Add Relationship' },
  'people.partnerType': { ja: '相手のタイプ', en: 'Partner Type' },
  'people.session': { ja: '診断結果', en: 'Diagnosis' },
  'people.memo': { ja: 'メモ', en: 'Notes' },
  'people.rating': { ja: '評価', en: 'Rating' },
  'people.search': { ja: '検索…', en: 'Search...' },
  'people.filter': { ja: 'フィルタ', en: 'Filter' },
  'people.all': { ja: 'すべて', en: 'All' },
  'people.relations': { ja: '関係履歴', en: 'Relationships' },

  // Settings
  'settings.lang': { ja: '言語', en: 'Language' },
  'settings.theme': { ja: 'テーマ', en: 'Theme' },

  // Common
  'common.coreNeed': { ja: '求めるもの', en: 'Core Need' },
  'common.catchPhrase': { ja: '口癖', en: 'Catch Phrase' },
  'common.loveLanguage': { ja: '愛情表現', en: 'Love Language' },
  'common.redFlag': { ja: '地雷', en: 'Red Flag' },
  'common.close': { ja: '閉じる', en: 'Close' },
  'common.export': { ja: 'エクスポート', en: 'Export' },
  'common.import': { ja: 'インポート', en: 'Import' },
} as const

export type TranslationKey = keyof typeof translations

export function t(key: TranslationKey, lang: Lang, params?: Record<string, string | number>): string {
  const entry = translations[key]
  if (!entry) return key
  let text: string = entry[lang] ?? entry.ja
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(`{${k}}`, String(v))
    }
  }
  return text
}

export function tLocal(key: TranslationKey, lang: Lang): string {
  return t(key, lang)
}
