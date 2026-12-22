# 유지보수

- 배포 대상은 site/zombie_defense.html 하나다. 외부 런타임 및 CDN 의존성을 추가하지 않는다.
- 게임 수치는 CFG, waves, elements, rules, guns, traits, mod, enemies에 둔다. 엔진 경계 주석은 테스트가 읽으므로 유지한다.
- 전투 변경 후 tests/verify.js, tests/effects.js와 시뮬레이션을 다시 실행하고 BALANCE.md를 갱신한다.
- 세로 모바일 터치, PC 마우스, 기존 저장 호환성을 확인한다. 저장 구조가 달라지면 버전 이전 처리를 추가한다.
