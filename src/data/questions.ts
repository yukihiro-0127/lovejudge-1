import type { Question } from './types'

/**
 * 30 questions – each has weights for factors (avoidance, anxiety, chase,
 * stability, novelty, care, leadership, boundary).
 * Weight range: -2 to +2. A positive weight means answering "strongly agree"
 * pushes that factor UP.
 */
export const QUESTIONS: Question[] = [
  // Q1-5
  {
    id: 1,
    textJa: '返信が遅いと、相手の気持ちが離れたのではないかと不安になる',
    textEn: 'When replies are slow, I worry the other person is losing interest',
    weights: { anxiety: 2, boundary: -1 },
  },
  {
    id: 2,
    textJa: '一人の時間がないと息が詰まる',
    textEn: 'I feel suffocated without enough alone time',
    weights: { avoidance: 2, boundary: 1 },
  },
  {
    id: 3,
    textJa: '気になる人がいるとき、自分からアプローチしたい',
    textEn: 'When someone catches my eye, I prefer to make the first move',
    weights: { chase: 2, leadership: 1 },
  },
  {
    id: 4,
    textJa: '週末の予定は事前にきっちり決めたい',
    textEn: 'I like to plan weekends well in advance',
    weights: { stability: 2, novelty: -1 },
  },
  {
    id: 5,
    textJa: '予定が急に変わっても、むしろワクワクする',
    textEn: 'When plans change unexpectedly, I actually feel excited',
    weights: { novelty: 2, stability: -1 },
  },
  // Q6-10
  {
    id: 6,
    textJa: '相手が困っていたら、自分のことは後回しにしてでも助けたい',
    textEn: 'If my partner is in trouble, I\'d set aside my own needs to help',
    weights: { care: 2, boundary: -1 },
  },
  {
    id: 7,
    textJa: '関係のルールや役割分担は早めに話し合いたい',
    textEn: 'I prefer to discuss relationship rules and roles early on',
    weights: { leadership: 2, stability: 1 },
  },
  {
    id: 8,
    textJa: '「NO」と言うのは苦手で、相手に合わせることが多い',
    textEn: 'I find it hard to say "no" and tend to go along with others',
    weights: { boundary: -2, anxiety: 1 },
  },
  {
    id: 9,
    textJa: '恋愛では相手を「攻略」する過程が最も楽しい',
    textEn: 'In romance, the pursuit phase is the most exciting part',
    weights: { chase: 2, novelty: 1 },
  },
  {
    id: 10,
    textJa: '長く付き合うほど愛情が深まると思う',
    textEn: 'I believe love deepens the longer a relationship lasts',
    weights: { stability: 2, care: 1, novelty: -1 },
  },
  // Q11-15
  {
    id: 11,
    textJa: 'パートナーから連絡がないと、自分から何度もメッセージを送ってしまう',
    textEn: 'When I don\'t hear from my partner, I send multiple messages',
    weights: { anxiety: 2, avoidance: -1 },
  },
  {
    id: 12,
    textJa: '深い話をするよりも、一緒に何かを体験するほうが好きだ',
    textEn: 'I\'d rather share experiences than have deep conversations',
    weights: { novelty: 1, avoidance: 1, care: -1 },
  },
  {
    id: 13,
    textJa: '人に頼るのは弱さだと感じることがある',
    textEn: 'I sometimes see relying on others as a sign of weakness',
    weights: { avoidance: 2, boundary: 1, care: -1 },
  },
  {
    id: 14,
    textJa: '相手の気持ちを察して先回りするのが得意だ',
    textEn: 'I\'m good at sensing what my partner needs before they say it',
    weights: { care: 2, anxiety: 1 },
  },
  {
    id: 15,
    textJa: 'デートの計画を立てるのは自分がリードしたい',
    textEn: 'I prefer to take the lead in planning dates',
    weights: { leadership: 2, chase: 1 },
  },
  // Q16-20
  {
    id: 16,
    textJa: '恋人がいても、友人との時間はきちんと確保したい',
    textEn: 'Even in a relationship, I make sure to keep time for friends',
    weights: { boundary: 2, avoidance: 1 },
  },
  {
    id: 17,
    textJa: '同じレストランに通うより、毎回違う店を開拓したい',
    textEn: 'I\'d rather try new restaurants than revisit the same one',
    weights: { novelty: 2, stability: -1 },
  },
  {
    id: 18,
    textJa: '相手が泣いていたら、理由を聞くより先にそばにいたい',
    textEn: 'If my partner is crying, I want to be by their side before asking why',
    weights: { care: 2, leadership: -1 },
  },
  {
    id: 19,
    textJa: '仕事も恋愛も、戦略的に進めたほうがうまくいくと思う',
    textEn: 'I believe a strategic approach works best in both work and love',
    weights: { leadership: 2, stability: 1, chase: 1 },
  },
  {
    id: 20,
    textJa: '過去の恋愛を引きずることが多い',
    textEn: 'I often have a hard time moving on from past relationships',
    weights: { anxiety: 2, avoidance: -1 },
  },
  // Q21-25
  {
    id: 21,
    textJa: '自分の弱さを見せるのは、信頼している証だと思う',
    textEn: 'Showing vulnerability is a sign of trust for me',
    weights: { avoidance: -2, care: 1 },
  },
  {
    id: 22,
    textJa: '恋人との将来について具体的に計画するのが好きだ',
    textEn: 'I enjoy making concrete plans about the future with my partner',
    weights: { stability: 2, leadership: 1 },
  },
  {
    id: 23,
    textJa: '「追われるより追いたい」タイプだと思う',
    textEn: 'I\'m more of a pursuer than someone who waits to be pursued',
    weights: { chase: 2, anxiety: -1 },
  },
  {
    id: 24,
    textJa: '相手に尽くしすぎて疲れたことがある',
    textEn: 'I\'ve exhausted myself by giving too much to a partner',
    weights: { care: 2, boundary: -2 },
  },
  {
    id: 25,
    textJa: 'マンネリ化すると関係を見直したくなる',
    textEn: 'When things get stale, I feel the urge to reassess the relationship',
    weights: { novelty: 2, stability: -2 },
  },
  // Q26-30
  {
    id: 26,
    textJa: '大きな決断でも、直感を信じて即断できる',
    textEn: 'I can make big decisions quickly by trusting my gut',
    weights: { chase: 1, leadership: 1, novelty: 1, stability: -1 },
  },
  {
    id: 27,
    textJa: '好きな人の前でも自分の意見ははっきり言える',
    textEn: 'I can clearly state my opinions even in front of someone I like',
    weights: { boundary: 2, anxiety: -1, leadership: 1 },
  },
  {
    id: 28,
    textJa: '恋愛がうまくいかなくても、その経験から学べると前向きに考える',
    textEn: 'Even when love doesn\'t work out, I see it as a learning experience',
    weights: { novelty: 1, boundary: 1, anxiety: -1 },
  },
  {
    id: 29,
    textJa: '生活リズムが合わない相手との恋愛は難しいと思う',
    textEn: 'I think it\'s hard to date someone with a very different lifestyle rhythm',
    weights: { stability: 2, novelty: -1, avoidance: 1 },
  },
  {
    id: 30,
    textJa: '相手が自分なしでも楽しそうにしていると少し寂しい',
    textEn: 'I feel a bit lonely when my partner seems happy without me',
    weights: { anxiety: 2, care: 1, boundary: -1 },
  },
]
