import {useEffect, useState} from 'react';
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
  HERO_IMAGE, HERO_IMAGE_ALT, AVATARS,
} from './data.js';

const BOT_COUNT = TEAMS.reduce((n, t) => n + t.bots.length, 0);

function useNarrow(px = 640) {
  const q = `(max-width: ${px}px)`;
  const [narrow, setNarrow] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setNarrow(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [q]);
  return narrow;
}

function HeroArt() {
  if (HERO_IMAGE) {
    return <img src={HERO_IMAGE} alt={HERO_IMAGE_ALT} width="100%" />;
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

function Flow({narrow}) {
  const n = STEPS.length;
  const bw = 112, bh = 44, gap = 36;
  const W = narrow ? 200 : n * bw + (n - 1) * gap;
  const H = narrow ? n * bh + (n - 1) * gap : bh;
  const desc = `일하는 순서: ${STEPS.join(' → ')}`;
  return (
    <svg viewBox={`-4 -4 ${W + 8} ${H + 8}`} width="100%" role="img" aria-label={desc}
         style={{maxWidth: narrow ? 220 : W + 8, color: 'var(--color-icon-primary)'}}>
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
        </marker>
      </defs>
      {STEPS.map((s, i) => {
        const last = i === n - 1;
        const x = narrow ? (W - bw) / 2 : i * (bw + gap);
        const y = narrow ? i * (bh + gap) : 0;
        return (
          <g key={s}>
            <rect x={x} y={y} width={bw} height={bh} rx="12"
                  fill={last ? 'var(--color-accent)' : 'var(--color-background-surface)'}
                  stroke={last ? 'none' : 'currentColor'} strokeWidth="2" />
            <text x={x + bw / 2} y={y + bh / 2 + 5} textAnchor="middle" fontSize="15" fontWeight="600"
                  fill={last ? 'var(--color-background-surface)' : 'currentColor'}>{s}</text>
            {!last && (narrow
              ? <line x1={x + bw / 2} y1={y + bh + 3} x2={x + bw / 2} y2={y + bh + gap - 3} stroke="currentColor" strokeWidth="2" markerEnd="url(#arr)" />
              : <line x1={x + bw + 3} y1={y + bh / 2} x2={x + bw + gap - 3} y2={y + bh / 2} stroke="currentColor" strokeWidth="2" markerEnd="url(#arr)" />)}
          </g>
        );
      })}
    </svg>
  );
}

export default function App() {
  const narrow = useNarrow();
  return (
    <Layout
      height="auto"
      contentWidth={960}
      content={
        <LayoutContent role="main" padding={6}>
          <VStack gap={10}>
            {/* 1. 히어로 */}
            <VStack gap={5} hAlign="center" paddingBlock={6}>
              <Badge label="미리보기" variant="neutral" />
              <Heading level={1} type="display-2" justify="center" textWrap="balance" style={{wordBreak: 'keep-all'}}>
                AI 직원으로 운영하는 1인 회사
              </Heading>
              <Text type="large" color="secondary" justify="center" textWrap="balance" style={{wordBreak: 'keep-all'}}>
                사람은 한 명, 일하는 AI 직원은 {BOT_COUNT}명. 야근은 안 하지만 회의는 아주 잘해요.
              </Text>
              <HeroArt />
              <HStack gap={3} wrap="wrap" hAlign="center">
                <Button label="SNS 보기" variant="primary" size="lg" href="#links" />
                <Button label="셋업 상담 문의" variant="secondary" size="lg" href="#contact" />
              </HStack>
            </VStack>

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
                          <Avatar name={b.name} src={AVATARS[b.name]} size="lg" tooltip={false} />
                          <VStack gap={0.5}>
                            <Text weight="semibold">{b.name}</Text>
                            <Text type="supporting" color="secondary">{b.role}</Text>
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
              <Flow narrow={narrow} />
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
                        <Link href={a.instagram} isExternalLink>Instagram</Link>
                        <Link href={a.threads} isExternalLink>Threads</Link>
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
                  {SERVICES.join(' · ')}을 문의 받고 있어요. 내용은 아직 준비 중이라 편하게 물어봐 주세요.
                </Text>
                <Button label="Instagram DM으로 문의하기" variant="primary" size="lg" href={CONTACT_URL} />
              </VStack>
            </Section>
          </VStack>
        </LayoutContent>
      }
      footer={
        <LayoutFooter>
          <VStack gap={1} hAlign="center" paddingBlock={4}>
            <Divider />
            <Text type="supporting" color="secondary" justify="center">
              미리보기 페이지예요. 정식 공개 전이라 검색에는 나오지 않아요.
            </Text>
          </VStack>
        </LayoutFooter>
      }
    />
  );
}
