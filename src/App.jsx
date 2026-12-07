import {Layout, LayoutContent, LayoutFooter, VStack, HStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Section} from '@astryxdesign/core/Section';
import {Card} from '@astryxdesign/core/Card';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {Avatar} from '@astryxdesign/core/Avatar';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {
  TEAMS, STEPS, ACCOUNTS, APPS, CONTACT_URL, SERVICES,
  HERO_IMAGE, HERO_IMAGE_SIZE, HERO_IMAGE_ALT, AVATARS, AVATAR_ALT, FLOW_ICONS,
} from './data.js';

const BOT_COUNT = TEAMS.reduce((n, t) => n + t.bots.length, 0);

function HeroArt() {
  if (HERO_IMAGE) {
    // 히어로는 첫 화면이라 lazy 없이 바로 불러오고, width·height로 레이아웃 밀림을 막는다.
    return (
      <img src={HERO_IMAGE} alt={HERO_IMAGE_ALT} width={HERO_IMAGE_SIZE[0]} height={HERO_IMAGE_SIZE[1]}
           fetchpriority="high" decoding="async"
           style={{width: '100%', height: 'auto', aspectRatio: '16 / 10', objectFit: 'cover', objectPosition: 'right center', borderRadius: 16, display: 'block'}} />
    );
  }
  // 임시 SVG 일러스트: 사람 1명 + 봇 3개의 연결. 장식이라 스크린리더에서는 숨긴다.
  const bots = [[60, 40], [260, 40], [160, 150]];
  return (
    <svg viewBox="0 0 320 200" width="100%" role="img" aria-hidden="true" focusable="false"
         style={{maxWidth: 360, color: 'var(--color-icon-primary)'}}>
      {bots.map(([x, y], i) => (
        <line key={i} x1="160" y1="95" x2={x} y2={y} stroke="var(--color-border-emphasized)" strokeWidth="2" strokeDasharray="4 4" />
      ))}
      <circle cx="160" cy="95" r="26" fill="var(--color-accent)" />
      <circle cx="160" cy="88" r="8" fill="var(--color-background-surface)" />
      <path d="M144 112 q16 -16 32 0" fill="var(--color-background-surface)" />
      {bots.map(([x, y], i) => (
        <g key={i} transform={`translate(${x - 22} ${y - 18})`}>
          <rect width="44" height="36" rx="10" fill="var(--color-background-surface)" stroke="currentColor" strokeWidth="2" />
          <circle cx="15" cy="17" r="3.5" fill="currentColor" />
          <circle cx="29" cy="17" r="3.5" fill="currentColor" />
          <line x1="22" y1="0" x2="22" y2="-7" stroke="currentColor" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

function FlowCards() {
  const last = FLOW_ICONS.length - 1;
  return (
    <Grid columns={{minWidth: 150, repeat: 'fill'}} gap={3} width="100%" role="list" aria-label={`일하는 순서: ${STEPS.join(' → ')}`}>
      {FLOW_ICONS.map((f, i) => (
        <Card key={f.label} padding={4} role="listitem" style={i === last ? {borderColor: 'var(--color-accent)'} : undefined}>
          <VStack gap={2} hAlign="center">
            {/* 크림색 배경이 아이콘에 포함돼 있어 둥근 타일로 그대로 보여준다(라이트·다크 모두 동일). 감싸는 div·고정색 없음 */}
            <img src={f.icon} alt={f.alt} width={72} height={72} loading="lazy" decoding="async"
                 style={{borderRadius: 'var(--radius-lg)', display: 'block'}} />
            <Text type="supporting" color="secondary">{String(i + 1).padStart(2, '0')}</Text>
            <HStack gap={1} align="center" justify="center" wrap="wrap">
              <Text weight="semibold">{f.label}</Text>
              {i === last && <Badge label="사람" variant="neutral" />}
            </HStack>
            <Text type="supporting" color="secondary" justify="center" textWrap="balance" style={{wordBreak: 'keep-all'}}>{f.desc}</Text>
          </VStack>
        </Card>
      ))}
    </Grid>
  );
}

export default function App() {
  return (
    <Layout
      height="auto"
      contentWidth={960}
      content={
        <LayoutContent role="main" padding={6}>
          <VStack gap={10}>
            {/* 1. 히어로: 넓은 화면은 글(왼쪽)+그림(오른쪽), 좁은 화면은 세로로 쌓는다 */}
            <Grid columns={{minWidth: 400, max: 2}} gap={8} align="center" justify="stretch">
              <VStack gap={5} paddingBlock={4}>
                <Badge label="미리보기" variant="neutral" />
                <Heading level={1} type="display-2" textWrap="balance" style={{wordBreak: 'keep-all'}}>
                  AI 직원으로 운영하는 1인 회사
                </Heading>
                <Text type="large" color="secondary" textWrap="balance" style={{wordBreak: 'keep-all'}}>
                  사람은 한 명, 일하는 AI 직원은 {BOT_COUNT}명. 쉬는 날은 없지만 회의는 아주 잘해요.
                </Text>
                <HStack gap={3} wrap="wrap">
                  <Button label="SNS 보기" variant="primary" size="lg" href="#links" />
                  <Button label="셋업 상담 문의" variant="secondary" size="lg" href="#contact" />
                </HStack>
              </VStack>
              <HeroArt />
            </Grid>

            {/* 2. 팀 */}
            <VStack gap={5} as="section" aria-labelledby="team">
              <VStack gap={1}>
                <Heading level={2} id="team">AI 직원 {BOT_COUNT}명</Heading>
                <Text color="secondary">부서별로 맡은 일이 달라요.</Text>
              </VStack>
              {TEAMS.map((t) => (
                <VStack key={t.name} gap={3}>
                  <HStack gap={2} align="center" wrap="wrap">
                    <Heading level={3}>{t.name}</Heading>
                    <Text color="secondary" type="supporting">{t.note}</Text>
                  </HStack>
                  <Grid columns={{minWidth: 240, repeat: 'fill'}} gap={3}>
                    {t.bots.map((b) => (
                      <Card key={b.name} padding={4}>
                        <HStack gap={3} align="center">
                          <Avatar name={b.name} src={AVATARS[b.name]} alt={AVATAR_ALT[b.name]} size={64} shape="rounded" tooltip={false} />
                          <VStack gap={0.5}>
                            <Text weight="semibold">{b.name}</Text>
                            <Text type="supporting" color="secondary" style={{wordBreak: 'keep-all'}}>{b.role}</Text>
                          </VStack>
                        </HStack>
                      </Card>
                    ))}
                  </Grid>
                </VStack>
              ))}
            </VStack>

            {/* 3. 일하는 방식 */}
            <VStack gap={4} hAlign="center" as="section" aria-labelledby="flow">
              <VStack gap={1} hAlign="center">
                <Heading level={2} id="flow">일하는 방식</Heading>
                <Text color="secondary" justify="center" textWrap="balance" style={{wordBreak: 'keep-all'}}>
                  PO가 기획하면 디자인, 개발, QA를 거쳐요. 실제 게시와 배포는 마지막에 사람이 승인해요.
                </Text>
              </VStack>
              <FlowCards />
            </VStack>

            {/* 4. 링크 */}
            <VStack gap={5} as="section" aria-labelledby="links-h" id="links">
              <Heading level={2} id="links-h">계정과 앱</Heading>
              <Grid columns={{minWidth: 280, repeat: 'fill'}} gap={3}>
                {ACCOUNTS.map((a) => (
                  <Card key={a.handle} padding={5}>
                    <VStack gap={3}>
                      <VStack gap={0.5}>
                        <Heading level={3}>{a.handle}</Heading>
                        <Text color="secondary">{a.desc}</Text>
                      </VStack>
                      <HStack gap={4} wrap="wrap">
                        <Link href={a.instagram} isExternalLink aria-label={`${a.handle} Instagram 열기(새 탭)`}>Instagram</Link>
                        <Link href={a.threads} isExternalLink aria-label={`${a.handle} Threads 열기(새 탭)`}>Threads</Link>
                      </HStack>
                    </VStack>
                  </Card>
                ))}
              </Grid>
              <Grid columns={{minWidth: 280, repeat: 'fill'}} gap={3}>
                {APPS.map((a) => (
                  <Card key={a} padding={5} variant="muted">
                    <HStack gap={3} align="center" justify="between">
                      <Text weight="semibold">{a}</Text>
                      <Badge label="준비 중" variant="warning" />
                    </HStack>
                  </Card>
                ))}
              </Grid>
            </VStack>

            {/* 5. 문의 */}
            <Section variant="muted" padding={6} id="contact">
              <VStack gap={4} hAlign="center">
                <Heading level={2} justify="center">셋업 상담 문의</Heading>
                <Text color="secondary" justify="center" textWrap="balance" style={{wordBreak: 'keep-all'}}>
                  {SERVICES.join(' · ')} 문의를 받고 있어요. 자세한 내용은 준비 중이니 궁금한 점은 편하게 물어봐 주세요.
                </Text>
                <Button label="Instagram DM으로 문의하기" variant="primary" size="lg" href={CONTACT_URL} />
              </VStack>
            </Section>
          </VStack>
        </LayoutContent>
      }
      footer={
        <LayoutFooter role="contentinfo">
          <VStack gap={1} hAlign="center" paddingBlock={4}>
            <Divider />
            <Text type="supporting" color="secondary" justify="center">
              미리보기 페이지예요. 정식 공개 전이라 검색에는 나오지 않아요.
            </Text>
            <Text type="supporting" color="secondary" justify="center">
              이미지는 AI로 생성했어요.
            </Text>
          </VStack>
        </LayoutFooter>
      }
    />
  );
}
