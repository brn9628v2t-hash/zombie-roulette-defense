# 에셋 안내

외부 파일이나 폰트 없이 Canvas에서 만든 픽셀 그래픽을 사용한다. HTML 안의 그래픽 구역에서 수정한다.

| 대상 | 함수 또는 저장소 | 기본 크기 |
|---|---|---|
| 총기 | gunSprite, g0~g7, g0e0~g7e7 | 32×26 |
| 원소 및 특성 | icons, e0~e7, t0~t7 | 24×24 |
| 적 | monster, zombies[종류][복장×2+프레임] | 28×32 |
| 체력, 골드, 보관함, 잠금, 회전 | heart, coin, box, lock, roll | 16~21 픽셀 |
| 전투 배경 | paintRoad, road | 220×225 |
| PC 도시 배경 | city | 높이 330, 가변 폭 |
| 전투 효과와 소리 | fx, render, tone | Canvas와 Web Audio |

원본 화상은 투명 배경에 외곽선 여백 1픽셀을 둔다. HTML 버튼은 생성 시 PNG 데이터 URL을 사용하고 전투 중 적은 메모리 캔버스에서 직접 그린다. WebP로 교체할 때는 같은 비율의 투명 이미지를 data:image/webp;base64 형식으로 포함한다. 아이콘은 initReels 전에 icons 키에 새 값을 넣는다. 적은 Image 객체를 만들고 decode 완료 후 해당 zombies 배열 원소를 바꾼다. 기본 이미지를 남겨 놓으면 디코딩 실패에도 계속 플레이할 수 있다. 등급 테두리와 별, 반동, 발광은 CSS가 담당한다.
