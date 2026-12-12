# PoWeb — Mac806 Portfolio

정적 포트폴리오 사이트.

- 빌드 도구 없음: `index.html` / `style.css` / `script.js` 세 파일

## 로컬 실행
`index.html`을 브라우저로 열거나:
```bash
python -m http.server 8000
```

## 배포 (GitHub Pages)
1. GitHub에 `PoWeb` 저장소 생성 후 push
2. Settings → Pages → Branch: `main` / `(root)` → Save
3. `https://mac806.github.io/PoWeb/` 에서 확인

> `Mac806.github.io` 이름으로 저장소를 만들면 `https://mac806.github.io/` 루트 주소로 배포됩니다.

## 수정 포인트
- 콘텐츠: `index.html`
- 프로젝트 썸네일: `assets/projects/` (자세한 건 그 폴더의 README)
