# 호텔 아벤트리 여의도 · 디지털 컨시어지

투숙객에게 보여 드리는 안내 페이지입니다. GitHub Pages로 정적 배포됩니다.

- 주소: <https://jacob-klee.github.io/aventree-yeouido-guide/>
- 13개 언어 전환 (KO · EN · JA · ZH · ZH-Hant · ID · DE · MS · FIL · TH · NE · VI · RU)
- 지도: Leaflet + OpenStreetMap — 확대·이동, 호텔과 주변 16곳 핀·팝업
- 전화(`tel:`)·지도·택시·배달 등 외부 링크는 확인 창 없이 바로 열립니다.

## 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 모든 화면과 링크가 정적으로 들어 있는 페이지 |
| `style.css` | 호텔 톤(그린 마블·브라스·크림) 스타일 |
| `app.js` | 언어 전환, 화면 전환, 검색, 복사, 지도 이동 |
| `i18n.*.js` | 언어별 문구 (각 201개 항목) |
| `lobby.jpg` · `portrait.png` · `icon.svg` | 대표 사진, 만든이 사진, 파비콘 |

## 원본

Pickle 미니앱 `aventree-concierge`를 일반 웹용으로 옮긴 빌드입니다. 미니앱 전용 지도 임베드(`embed/googlemap/…`)는 일반 웹에서 동작하지 않아 Leaflet 지도로 바꾸었습니다.
