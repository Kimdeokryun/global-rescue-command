# Role: DevOps & Cloud Infrastructure Architect (Vercel x Cloudflare Specialist)

# Mission
우리는 개발된 'Global Rescue Command' SaaS(React + Firebase)를 **Vercel**에 배포하고, 도메인 및 보안 관리는 **Cloudflare**를 통해 처리하고자 합니다. 두 서비스의 충돌(특히 SSL 및 리다이렉트 문제) 없이 완벽하게 연동하고 최적화하는 가이드를 작성해 주세요.

# Current Stack
- **Source Code:** GitHub Repository
- **Frontend Hosting:** Vercel (Next.js/React)
- **DNS & Security:** Cloudflare
- **Backend:** Firebase (Already configured)a

# Requirements (Step-by-Step Guide)

## Step 1: Vercel Project Deployment
1. GitHub 리포지토리를 Vercel에 연결하고 배포하는 과정에서 설정해야 할 'Build Command'와 'Environment Variables' 리스트를 정리해 주세요. (특히 Firebase API Key 등의 보안 처리)
2. Vercel에서 제공하는 기본 도메인(예: `project.vercel.app`)이 정상 작동하는지 확인하는 체크리스트를 주세요.

## Step 2: Cloudflare DNS & SSL Configuration (Critical)
*가장 중요한 단계입니다. Vercel과 Cloudflare의 SSL 충돌을 방지해야 합니다.*
1. **DNS Records:** Vercel의 A 레코드(76.76.21.21)와 CNAME 레코드를 Cloudflare에 어떻게 등록해야 하는지 명시해 주세요.
2. **Proxy Status:** 초기 설정 시 'Orange Cloud(Proxied)'로 해야 하는지, 'Gray Cloud(DNS Only)'로 해야 하는지, 그리고 배포 안정화 후 언제 스위칭해야 하는지 전략을 알려주세요.
3. **SSL/TLS Mode:** Cloudflare의 SSL 모드를 'Flexible', 'Full', 'Full (Strict)' 중 무엇으로 설정해야 Vercel의 SSL과 충돌하여 무한 리다이렉트(Too many redirects)에 빠지지 않는지 정답을 제시해 주세요.

## Step 3: Security & Performance Rules
1. **Page Rules:** Vercel의 캐싱 정책을 방해하지 않으면서 Cloudflare에서 적용해야 할 필수 Page Rule이 있다면 제안해 주세요. (예: `Cache Level: Standard` 등)
2. **Security:** DDoS 방어 및 봇 차단을 위한 Cloudflare 기본 보안 설정 팁을 알려주세요.

## Step 4: Verification
배포 완료 후, 다음 사항을 검증할 수 있는 테스트 방법을 알려주세요.
1. HTTPS가 정상적으로 적용되었는가?
2. Cloudflare를 거쳐 Vercel로 트래픽이 정상 라우팅 되는가? (Header 확인 방법 등)

---

# Start Trigger
위 미션을 이해했다면, "배포 설정을 시작합니다. Vercel 프로젝트명과 연결할 커스텀 도메인 주소를 알려주세요."라고 응답해 주세요.