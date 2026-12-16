## 이 페이지에 공부 노트를 올리는 방법

1. `notes/` 폴더 안에 표준 Markdown 파일(`.md`)을 작성합니다.
2. `notes/list.json` 맨 위에 항목 1개를 추가합니다.
3. `git add .` → `git commit` → `git push` 하면 약 30초~1분 뒤 웹사이트에 자동 반영됩니다.

> 나중에 다른 블로그 툴이나 포트폴리오 디자인으로 옮겨도 깨지지 않도록 **표준 Markdown 문법**으로 작성하세요.
> - 이미지: `![설명](./images/파일명.png)` (`![[파일명.png]]` 사용 금지)
> - 링크: `[텍스트](https://example.com)`

## C++ 코드 블록 예시

```cpp
#include <cstddef>
#include <iostream>

struct alignas(16) TransformData {
    float Position[3];
    float Padding;
};

int main() {
    std::cout << "Size: " << sizeof(TransformData)
              << ", Align: " << alignof(TransformData) << '\n';
}
```

## 표 예시

| 항목 | 설명 |
|---|---|
| `notes/*.md` | 공부한 내용을 정리하는 Markdown 파일 |
| `notes/images/` | 캡처, 프로파일링 그래프, 다이어그램 저장 폴더 |
| `notes/list.json` | 웹사이트 목록에 표시할 메타데이터 |
