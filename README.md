# JunHyeop3631.github.io

게임 클라이언트 개발자 포트폴리오 및 학습 기록 사이트 (`https://junhyeop3631.github.io`).

## 새 공부 노트 올리기

1. `notes/` 폴더에 `.md` 파일 생성 (이미지는 `notes/images/`에 넣고 `![설명](./images/파일명.png)`로 참조)
2. `notes/list.json`에 항목 추가:
   ```json
   {
     "slug": "unique-url-name",
     "title": "글 제목",
     "category": "C++",
     "date": "2026-12-16",
     "summary": "한 줄 요약",
     "file": "파일명.md"
   }
   ```
3. Git 커밋 & 푸시:
   ```bash
   git add .
   git commit -m "Add note: 글 제목"
   git push
   ```

## 로컬 미리보기

브라우저에서 `index.html`을 더블클릭(`file://`)하면 보안 정책 때문에 `fetch()`가 차단됩니다.
아래 명령어로 로컬 서버를 띄워 `http://localhost:8000`에서 확인하세요.

```powershell
python -m http.server 8000
```
