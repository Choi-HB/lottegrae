import { useRef, useState } from 'react';
import { BookOpenCheck, Clock, Tag, ChevronRight, Sparkles, Scale, Landmark, Globe2, Brain } from 'lucide-react';
import AdBanner from '../components/AdBanner';
import SeoHead from '../components/SeoHead';

interface Article {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  readTime: string;
  updatedAt: string;
  icon: 'scale' | 'sparkles' | 'landmark' | 'globe' | 'brain';
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  takeaway: string;
}

const ARTICLES: Article[] = [
  {
    id: 'venus-machine',
    category: '추첨 과학',
    title: '로또 추첨기 "비너스(Venus)"의 물리적 원리와 공정성 검증 절차',
    subtitle: '프랑스 림베르(Ryo-Catteau)사의 공기 혼합식 추첨기가 완전 무작위를 보장하는 방식',
    readTime: '약 4분',
    updatedAt: '2026-12-01',
    icon: 'scale',
    summary:
      '매주 토요일 저녁 생방송으로 진행되는 로또 6/45 추첨은 조작이 가능할까요? 추첨 공의 규격 검사부터 비너스 추첨기의 에어 제트(Air-Jet) 역학, 참관인 검증 프로세스까지 물리적 공정성의 원리를 상세히 살펴봅니다.',
    sections: [
      {
        heading: '1. 왜 기계식 암(Arm) 대신 공기 혼합 방식을 쓸까?',
        paragraphs: [
          '대한민국 로또 6/45가 채택하고 있는 추첨기는 프랑스 아카니스(Akanis, 구 림베르 Ryo-Catteau)사가 제작한 비너스(Venus) 모델입니다. 투명한 아크릴 챔버 하단에서 고속의 압축 공기가 불규칙한 와류를 형성해 45개의 공을 공중으로 띄우고 무작위로 섞는 에어 믹스(Air-Mix) 방식을 사용합니다.',
          '기계적 회전 날개나 자석, 물리적 집게를 사용하지 않기 때문에 공의 표면 마찰이나 회전 관성에 의한 편향을 극도로 줄일 수 있으며, 전 세계 주요 국가 복권(유로밀리언, 영국 내셔널 로터리 등)에서도 동일한 계열의 공압 추첨기를 표준 장비로 운용합니다.'
        ]
      },
      {
        heading: '2. 생방송 전 진행되는 3단계 사전 검수',
        paragraphs: [
          '추첨의 공정성은 추첨기 내부의 역학뿐 아니라 공 자체의 물리적 균일성에 달려 있습니다. 만약 특정 공이 다른 공보다 0.5g만 무거워도 공기 흐름 속에서 하단에 머무를 확률이 달라지기 때문입니다.'
        ],
        bullets: [
          '공 무게 및 직경 계측: 경찰관 및 일반인 방청객 참관 하에 전자 저울과 버니어 캘리퍼스로 45개 공의 무게(약 4g, 오차 ±5% 이내)와 직경(44.5mm)을 전수 측정합니다.',
          '예비 세트 봉인 관리: 추첨용 공 세트는 총 5세트가 준비되며, 방송 당일 방청객이 직접 추첨에 사용할 세트를 무작위로 고릅니다. 사용 후에는 즉시 봉인해 경찰 입회 하에 보관고에 잠금 처리됩니다.',
          '테스트 모의 추첨: 본 방송 전 2회 이상의 리허설 추첨을 통해 센서 및 공 배출구 오작동 여부를 점검합니다.'
        ]
      },
      {
        heading: '3. 판매 마감 후 추첨까지 35분의 시간차 이유',
        paragraphs: [
          '토요일 오후 8시 00분에 판매를 마감한 뒤 8시 35분경 추첨 방송이 시작되는 이유는 전국 복권 단말기에서 수집된 판매 데이터를 중앙 서버와 감사 시스템에 이중으로 봉인(Locking)하고, 회차별 총 판매액과 예상 당첨금 풀을 확정하기 위한 필수 보안 절차입니다. 따라서 추첨 결과에 맞춰 사후적으로 티켓 데이터를 위변조하는 것은 구조적으로 불가능합니다.'
        ]
      }
    ],
    takeaway: '로또 추첨은 공압 와류 역학과 다중 봉인 시스템으로 작동하므로, 과거 출현 결과에 영향받지 않는 독립시행으로 이해해야 합니다.'
  },
  {
    id: 'ac-value-math',
    category: '조합 수학',
    title: '로또 조합론의 핵심 지표 "AC값(산술적 복잡도)" 완벽 해부',
    subtitle: '숫자 간 간격의 다양성을 측정하는 AC값 공식과 7~10 구간의 수학적 의미',
    readTime: '약 5분',
    updatedAt: '2026-12-03',
    icon: 'sparkles',
    summary:
      '번호 조합을 분석할 때 총합이나 홀짝 비율보다 더 정교하게 숫자 분포의 산개 정도를 측정하는 지표가 바로 AC값(Arithmetic Complexity)입니다. AC값의 정의와 계산 예시, 8,145,060개 전체 조합에서의 분포 비중을 정리했습니다.',
    sections: [
      {
        heading: '1. AC값이란 무엇이며 어떻게 계산할까?',
        paragraphs: [
          'AC값(산술적 복잡도)은 선택한 6개의 번호 쌍이 만들어내는 서로 다른 차이(Difference)의 개수에서 5(선택 개수 - 1)를 뺀 값입니다. 수식으로는 AC = D - (r - 1)로 표현하며, 6개 번호를 고르는 로또 6/45에서는 6C2 = 15개의 쌍(5+4+3+2+1=15)이 존재하므로 최소 0부터 최대 10까지의 정수를 가집니다. 가장 큰 번호에서 나머지 5개 번호를 뺀 서로 다른 차이 5개가 항상 존재하므로 D는 5 이상이고, 15쌍의 차이가 모두 다를 때 D = 15가 되어 AC = 15 - 5 = 10이 최댓값이 됩니다.',
          '예를 들어 [1, 2, 3, 4, 5, 6]처럼 1씩 일정하게 증가하는 조합은 두 수의 차이가 {1, 2, 3, 4, 5}의 5종류뿐이므로 AC = 5 - 5 = 0이 됩니다. 반대로 [1, 3, 7, 12, 20, 35]는 15개 차이값(2, 6, 11, 19, 34, 4, 9, 17, 32, 5, 13, 28, 8, 23, 15)이 모두 서로 다르므로 AC = 15 - 5 = 10이 됩니다.'
        ]
      },
      {
        heading: '2. 전체 8,145,060개 조합의 AC값 분포 특성',
        paragraphs: [
          '흥미로운 사실은 특정 숫자에 편향이 없어서가 아니라, 순수하게 조합론적 경우의 수(Combinatorics) 자체만으로도 AC값 7~10에 속하는 조합이 압도적으로 많다는 점입니다.'
        ],
        bullets: [
          'AC값 0~4 (극단적 규칙 배열): 전체 814만 조합 중 약 1.7%에 불과하며, [5, 10, 15, 20, 25, 30] 같은 등차수열 형태가 여기에 해당합니다.',
          'AC값 5~6 (부분 규칙 포함): 약 13% 수준으로, 연속수나 동일 간격 쌍이 여러 번 겹치는 조합입니다.',
          'AC값 7~10 (고르게 퍼진 조합): 전체 8,145,060개 조합의 정확히 85.24%(6,943,080개)를 차지하며(AC 8이 약 32.85%로 최다), 실제 추첨 번호도 같은 분포를 따르므로 대다수가 이 구간에 속합니다.'
        ]
      },
      {
        heading: '3. 실전 활용 시 올바른 해석',
        paragraphs: [
          'AC값이 10이라고 해서 특정 단일 조합 [1, 3, 7, 12, 20, 35]의 당첨 확률이 [1, 2, 3, 4, 5, 6](AC 0)보다 높아지는 것은 아닙니다. 두 조합 모두 정확히 1 / 8,145,060의 동일한 확률을 가집니다. 다만 AC값이 높은 조합은 무작위 분포의 전형적인 형태(Typical Set)에 속하며, 동시에 사람들이 수동으로 자주 고르는 규칙적인 패턴(등차수열 등)과 겹칠 가능성이 낮다는 장점이 있습니다. AC값은 당첨을 보장하는 지표가 아니라 번호의 산개 구조를 보여주는 참고 지표입니다.'
        ]
      }
    ],
    takeaway: '로또그래 번호 생성 결과의 실시간 조합 분석기에서 각 조합의 AC값(7~10 권장)을 바로 확인할 수 있습니다.'
  },
  {
    id: 'game-theory-splitting',
    category: '게임 이론',
    title: '인기 패턴을 피해야 하는 진짜 이유: 1등 동시 당첨자와 기대 당첨금',
    subtitle: '당첨 확률은 모두 1/8,145,060으로 같지만, 내가 받는 실수령액은 번호 선택에 따라 수배 차이 납니다',
    readTime: '약 5분',
    updatedAt: '2026-12-04',
    icon: 'brain',
    summary:
      '로또 1등 당첨 확률은 어떤 번호를 찍어도 동일합니다. 하지만 같은 1등에 당첨되더라도 총 당첨금을 나눠 갖는 "동시 당첨자 수"는 사람들이 선호하는 숫자 패턴에 따라 극적으로 달라집니다. 게임 이론 관점에서 합리적인 번호 선택 원칙을 분석합니다.',
    sections: [
      {
        heading: '1. 한국 로또 역대 최다 1등 배출 회차의 교훈',
        paragraphs: [
          '국내 로또 역사상 1등 당첨자가 수십 명씩 쏟아져 나와 1인당 당첨금이 수억 원대로 급감한 회차들을 살펴보면 공통점이 있습니다. 세로줄 일렬 패턴, 1~31번 사이의 날짜(생일·기념일) 번호 집중, 혹은 직전 회차에서 화제가 된 번호 조합 등이 우연히 당첨 번호와 일치한 경우입니다.',
          '로또 1등 총 당첨금은 당첨 인원수(N)로 균등 분할(1/N)됩니다. 만약 나 혼자 당첨되면 25억 원을 받지만, 나와 똑같은 인기 패턴을 선택한 사람이 50명이라면 당첨금은 5천만 원으로 줄어듭니다.'
        ]
      },
      {
        heading: '2. 사람들이 몰리는 대표적인 편향 패턴 4가지',
        paragraphs: [
          '행동경제학과 실제 판매 데이터 분석에 따르면 수동 구매자들은 아래와 같은 번호대에 비정상적으로 높은 비중을 두는 경향이 있습니다.'
        ],
        bullets: [
          '달력 번호 편향 (1~31 집중): 본인이나 가족의 생일, 결혼기념일을 조합하면 32~45번 구간이 완전히 소외됩니다. 반대로 32번 이상 큰 숫자를 균형 있게 섞으면 공유 당첨자 수를 크게 낮출 수 있습니다.',
          '용지 기하학 패턴 (대각선·가로줄·세로줄): OMR 용지(7열 배열)에서 보기 좋게 대각선이나 테두리, 십자가 모양을 따라 마킹하는 조합은 매주 수천~수만 명이 동일하게 제출합니다.',
          '직전 회차 번호 그대로 재구매 및 1,2,3,4,5,6 조합: 의외로 매주 수천 명의 구매자가 [1, 2, 3, 4, 5, 6] 또는 [7, 14, 21, 28, 35, 42]를 구매합니다.',
          '행운의 숫자 7 및 홀수 쏠림: 문화적 선호로 인해 7, 17, 27, 37 등 특정 끝수나 짝수보다 홀수 위주 조합이 더 빈번하게 선택됩니다.'
        ]
      },
      {
        heading: '3. 합리적인 조합 전략 요약',
        paragraphs: [
          '수학적으로 당첨 확률 자체를 올릴 수는 없지만, "당첨되었을 때 독식 혹은 소수 분할을 기대할 수 있는 희소 조합"을 선택하는 것은 명백히 기대 당첨금을 개선하는 합리적 게임 이론 전략입니다. 32~45번 구간을 포함하고, OMR 용지상 특정 도형을 그리지 않는 분산된 조합이 가장 유리합니다.'
        ]
      }
    ],
    takeaway: '1~31번 생일 번호만 모으기보다 32~45번 구간을 고르게 섞고 규칙적 마킹을 피하면 1등 당첨 시 분할 위험을 낮출 수 있습니다.'
  },
  {
    id: 'post-win-roadmap',
    category: '세무·자산관리',
    title: '로또 1등 당첨 후 수령부터 세무·증여·자산 배분까지 실전 로드맵',
    subtitle: '당첨 확인 직후 실수 없는 복권 보관법, 농협 본점 절차, 분리과세 및 가족 증여 한도 정리',
    readTime: '약 6분',
    updatedAt: '2026-12-05',
    icon: 'landmark',
    summary:
      '막상 고액 당첨이 현실이 되었을 때 당황해 복권을 훼손하거나 세금·증여 문제를 잘못 처리하는 사례가 적지 않습니다. 당첨 확인 즉시 해야 할 행동부터 수령 당일 금융 실무까지 단계별로 정리했습니다.',
    sections: [
      {
        heading: 'STEP 1. 당첨 확인 직후 안전 조치',
        paragraphs: [
          '로또 복권은 분실 시 권리를 주장하기 어려운 무기명 유가증권에 준합니다. 당첨 사실을 확인했다면 흥분을 가라앉히고 즉시 복권 뒷면 서명란에 본인 성명과 주민등록번호 앞자리(또는 연락처)를 지워지지 않는 볼펜으로 기재하세요. 감열지 특성상 열이나 물, 직사광선에 글씨가 지워질 수 있으므로 코팅은 절대 하지 말고(감열지가 검게 변색됨!) 투명 비닐 지퍼백에 평평하게 보관해야 합니다.'
        ]
      },
      {
        heading: 'STEP 2. NH농협은행 본점 방문 및 수령 절차',
        paragraphs: [
          '1등 당첨금은 서울특별시 중구 충정로1가 소재 NH농협은행 본점(서대문역 5번 출구 인근)에서만 지급됩니다. 평일 은행 영업시간(오전 9시 ~ 오후 4시) 내에 방문해야 하며, 당첨 복권 원본과 본인 신분증(주민등록증, 운전면허증, 여권 중 택1)이 필수입니다.',
          '별도 공간에서 복권 진위 여부와 바코드·일련번호를 검증한 뒤, 22%/33% 세율을 적용한 소득세와 지방소득세를 원천징수하고 당일 현장에서 본인 명의 계좌 이체 또는 수표로 지급됩니다. 동행복권이나 농협은행 직원은 당첨자의 신상정보를 외부에 절대 공개하지 않으며, 비공개 동선으로 안내합니다.'
        ]
      },
      {
        heading: 'STEP 3. 세무 처리 및 가족 증여 시 핵심 주의사항',
        paragraphs: [
          '당첨금 수령 시 원천징수로 세금 신고 의무는 완전히 종료(무조건 분리과세)되므로 5월 종합소득세 신고 대상이 아닙니다. 또한 농협은행에서 발급해 주는 "당첨금 지급영수증(기타소득 원천징수영수증)"은 향후 부동산 매입이나 예금 자금출처 소명 시 결정적인 증빙 서류가 되므로 반드시 보관해야 합니다.'
        ],
        bullets: [
          '공동구매 시: 1명이 대표로 전액 수령한 뒤 다른 참여자에게 이체하면 세무서에서 "증여"로 오인해 최대 50%의 증여세를 부과할 수 있습니다. 반드시 수령 전 공동구매 약정서와 각자 이체 내역을 갖추거나 은행 방문 시 공동 지분 확인 절차를 밟아야 합니다.',
          '가족 증여 비과세 한도 (10년 합산): 배우자 6억 원, 성인 직계존비속(부모·성인 자녀) 5천만 원, 미성년 자녀 2천만 원, 기타 친족(형제·사위·며느리 등) 1천만 원까지 비과세됩니다.',
          '금융자산 분산: 2025년 9월부터 예금자보호 한도가 1억 원으로 상향되었으나, 수십억 원의 자산은 국공채, 정기예금, 단기채권 등으로 분산해 원금 안전성과 유동성을 확보하는 것이 권장됩니다.'
        ]
      }
    ],
    takeaway: '당첨 복권은 절대 열 코팅하지 말고 뒷면 서명 후 보관하며, 지급영수증을 챙겨 자금출처 증빙으로 활용하세요.'
  },
  {
    id: 'global-lottery-comparison',
    category: '글로벌 비교',
    title: '세계 주요 복권 비교: 한국 로또 6/45 vs 미국 파워볼 vs 유로밀리언',
    subtitle: '1등 확률, 티켓 가격, 이월 규정, 세율 및 수령 방식(연금 vs 일시불) 전격 비교',
    readTime: '약 4분',
    updatedAt: '2026-12-06',
    icon: 'globe',
    summary:
      '한국 로또 6/45의 평균 1등 당첨금이 약 20억 원 내외인 반면, 미국 파워볼은 왜 수천억~수조 원까지 치솟을까요? 각국 복권의 수학적 구조와 세법 차이를 객관적인 수치로 비교합니다.',
    sections: [
      {
        heading: '1. 모집합 설계와 1등 당첨 확률의 차이',
        paragraphs: [
          '한국 로또 6/45는 45개 숫자 중 6개를 맞히는 단일 풀 구조로 1등 확률이 1 / 8,145,060입니다. 반면 미국 파워볼(Powerball)은 1~69 중 5개 + 별도 파워볼 1~26 중 1개를 맞혀야 하므로 1등 확률이 무려 1 / 292,201,338로 한국보다 약 36배 어렵습니다.',
          '유럽 9개국이 연합해 운영하는 유로밀리언(EuroMillions) 역시 1~50 중 5개 + 1~12 럭키스타 2개를 맞혀야 해 1등 확률이 1 / 139,838,160에 달합니다. 당첨 확률이 극도로 낮고 1게임 가격이 약 2~3달러 수준으로 높으며, 당첨자가 없을 때 무제한으로 이월되기 때문에 수조 원대 잭팟이 탄생합니다.'
        ]
      },
      {
        heading: '2. 이월 한도 및 수령 방식 비교',
        paragraphs: [
          '한국 로또 6/45는 매주 1등 당첨자가 나오지 않더라도 최대 2회까지만 이월되며, 3회차에도 1등이 없으면 2등 당첨자에게 배분되는 규정이 있어 초거대 이월을 제한하고 건전성을 유지합니다. 반면 미국 파워볼과 메가밀리언은 이월 횟수 제한이 없습니다.'
        ],
        bullets: [
          '한국 로또 6/45: 1게임 1,000원 / 확률 1/814만 / 일시불 지급 / 세율 22~33% (지방세 포함)',
          '미국 파워볼: 1게임 $2 / 확률 1/2억9,220만 / 30년 연금 또는 일시불(약 45~50% 수준) 선택 / 연방세+주세 최대 약 37~45%',
          '유럽 유로밀리언: 1게임 €2.50 / 확률 1/1억3,983만 / 일시불 지급 / 영국·프랑스 등 다수 가입국 당첨금 비과세(단, 스페인·스위스 등 일부 국가 과세)'
        ]
      },
      {
        heading: '3. 한국 로또 6/45만의 특징',
        paragraphs: [
          '한국 로또 6/45는 글로벌 복권과 비교해 1게임 가격(1,000원)이 매우 저렴하고, 1등 당첨 확률(약 814만 분의 1)이 상대적으로 현실적이며, 1회 구매 한도를 10만 원으로 제한해 사행성 과몰입을 제어하는 균형 잡힌 구조를 갖추고 있습니다.'
        ]
      }
    ],
    takeaway: '한국 로또 6/45는 1,000원의 소액으로 참여 가능하며 세계 주요 복권 대비 당첨 확률과 건전성 규제가 균형을 이룬 구조입니다.'
  }
];

export default function Columns() {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [activeArticleId, setActiveArticleId] = useState<string>(ARTICLES[0].id);
  const articleRef = useRef<HTMLElement | null>(null);

  const scrollToArticle = () => {
    setTimeout(() => {
      articleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const categories = ['전체', ...Array.from(new Set(ARTICLES.map((a) => a.category)))];
  const filteredArticles =
    selectedCategory === '전체' ? ARTICLES : ARTICLES.filter((a) => a.category === selectedCategory);
  const activeArticle =
    filteredArticles.find((a) => a.id === activeArticleId) || filteredArticles[0] || ARTICLES[0];

  const renderIcon = (icon: Article['icon']) => {
    switch (icon) {
      case 'scale':
        return <Scale className="w-5 h-5" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'landmark':
        return <Landmark className="w-5 h-5" />;
      case 'globe':
        return <Globe2 className="w-5 h-5" />;
      case 'brain':
        return <Brain className="w-5 h-5" />;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 overflow-hidden">
      <SeoHead path="/columns" />

      {/* Header */}
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-xs font-semibold mb-4 border border-amber-200 dark:border-amber-800">
          <BookOpenCheck className="w-4 h-4" />
          <span>로또 데이터 백과 & 심층 리포트</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-3 sm:mb-4">
          로또그래 데이터 칼럼 아카이브
        </h1>
        <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          추첨기의 물리학부터 AC값 조합 수학, 게임 이론, 1등 당첨 후 세무·증여 로드맵까지 검증된 전문 지식을 정리했습니다.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              const nextList = cat === '전체' ? ARTICLES : ARTICLES.filter((a) => a.category === cat);
              if (nextList.length > 0) setActiveArticleId(nextList[0].id);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors border ${
              selectedCategory === cat
                ? 'bg-green-700 text-white border-green-700 shadow-xs'
                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:border-green-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Article Selector Grid + Active Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        {/* Left: Article List */}
        <aside className="lg:col-span-4 space-y-3">
          {filteredArticles.map((article) => {
            const isActive = article.id === activeArticle.id;
            return (
              <button
                key={article.id}
                onClick={() => {
                  setActiveArticleId(article.id);
                  if (window.innerWidth < 1024) {
                    scrollToArticle();
                  }
                }}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-green-50/70 dark:bg-green-950/30 border-green-600 dark:border-green-500 shadow-sm'
                    : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:border-green-400 dark:hover:border-green-700'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold mb-1.5">
                  <span className="text-green-700 dark:text-green-400 flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {article.category}
                  </span>
                  <span className="text-gray-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="font-bold text-gray-900 dark:text-white text-sm leading-snug mb-1.5">
                  {article.title}
                </h2>
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>업데이트: {article.updatedAt}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'text-green-600 translate-x-0.5' : 'text-gray-400'}`} />
                </div>
              </button>
            );
          })}
        </aside>

        {/* Right: Active Article Full Content */}
        <article ref={articleRef} className="lg:col-span-8 scroll-mt-20 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-green-50 dark:bg-green-950/50 text-green-700 dark:text-green-300 font-semibold">
              {renderIcon(activeArticle.icon)}
              {activeArticle.category}
            </span>
            <span>•</span>
            <span>읽기 시간 {activeArticle.readTime}</span>
            <span>•</span>
            <span>최종 검수 {activeArticle.updatedAt}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white leading-snug mb-2">
            {activeArticle.title}
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-6 pb-5 border-b border-gray-100 dark:border-gray-800">
            {activeArticle.subtitle}
          </p>

          <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800 text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            <strong className="text-gray-900 dark:text-white block mb-1">핵심 요약</strong>
            {activeArticle.summary}
          </div>

          <div className="space-y-6 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
            {activeArticle.sections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{sec.heading}</h3>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {sec.bullets && (
                  <ul className="list-disc pl-5 space-y-2 bg-gray-50/70 dark:bg-gray-800/30 p-4 rounded-xl border border-gray-100 dark:border-gray-800/80 text-sm">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-8 p-4 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 text-sm text-green-900 dark:text-green-200">
            <strong>로또그래 핵심 인사이트:</strong> {activeArticle.takeaway}
          </div>
        </article>
      </div>

      {/* All Articles Quick Index for Full Crawlability & Easy Reading */}
      <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-5 sm:p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          전체 칼럼 핵심 정리 한눈에 보기
        </h2>
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {ARTICLES.map((article) => (
            <div key={`summary-${article.id}`} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <button
                  onClick={() => {
                    setSelectedCategory('전체');
                    setActiveArticleId(article.id);
                    scrollToArticle();
                  }}
                  className="text-left font-bold text-gray-900 dark:text-white hover:text-green-700 dark:hover:text-green-400 transition-colors text-base"
                >
                  [{article.category}] {article.title}
                </button>
                <span className="text-xs text-gray-400">{article.updatedAt}</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {article.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      <AdBanner />
    </div>
  );
}
