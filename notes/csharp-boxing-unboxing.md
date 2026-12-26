게임에서 현재 점수 20점을 `object`에 담아 두고, 적을 처치해 10점을 더했다. 이제 `object`에서 꺼낸 점수는 20일까, 30일까?

```csharp
int score = 20;
object saved = score;
score += 10;

int restored = (int)saved;
Console.WriteLine(score);     // 30
Console.WriteLine(restored);  // 20
```

## 박싱할 때 무엇이 복사될까?

`object saved = score;`에서 **박싱(Boxing)** 이 일어난다. 이때 관리 힙에 만들어진 객체에는 그 순간의 `int` 값인 20이 복사된다. `saved`는 이 객체를 참조한다. 이후 `score`를 바꿔도 객체 안에 담긴 20은 그대로다.

그렇다면 `object` 변수를 하나 더 만들면 박싱도 한 번 더 일어날까?

```csharp
object alias = saved;
object another = 20;

Console.WriteLine(object.ReferenceEquals(saved, alias));    // True
Console.WriteLine(object.ReferenceEquals(saved, another));  // False
```

`alias`에는 기존 참조가 복사된다. 반면 `another`에는 정수 20을 새로 박싱한 객체의 참조가 들어간다. 두 객체에 담긴 숫자가 같아도 `ReferenceEquals`로 확인한 결과는 다르다.

여기서 값 형식은 항상 스택에 저장된다고 생각하기 쉽다. 하지만 `int[]`의 각 원소도 값 형식이고, 배열 객체 안에 그대로 저장된다. 배열이 관리 힙에 있어도 원소마다 박싱이 일어나지는 않는다.

## 왜 int를 바로 long으로 꺼낼 수 없을까?

`int restored = (int)saved;`에서는 객체에 담긴 값의 형식이 `int`인지 확인한 뒤 값을 복사한다. 이 과정이 **언박싱(Unboxing)** 이다.

```csharp
object boxed = 20;

// long wrong = (long)boxed;  // 실행하면 InvalidCastException
long total = (int)boxed;      // int로 꺼낸 뒤 long으로 암시적 변환

object time = 3.5;
double seconds = (double)time;
```

20은 `long`으로 충분히 표현할 수 있다. 그런데 `(long)boxed`는 객체 안에 이미 `long`이 들어 있다고 가정하고 꺼내려 한다. 실제로 박싱된 형식은 `int`이므로 실패한다. **언박싱과 숫자 형식 변환은 별개의 단계**다.

## 매 프레임 점수를 기록한다면

두 리스트에 미리 같은 용량을 확보해 두면 배열을 늘리는 비용과 박싱 비용을 구분하기 쉽다.

```csharp
var objects = new System.Collections.Generic.List<object>(1000);
var scores = new System.Collections.Generic.List<int>(1000);

for (int frame = 0; frame < 1000; frame++)
{
    objects.Add(frame);  // int를 매번 박싱
    scores.Add(frame);   // int를 그대로 저장
}
```

`List<object>`는 원소를 넣을 때마다 박싱된 객체가 필요하다. 리스트가 참조를 유지하는 동안 이 객체들은 가비지 컬렉터가 회수할 수 없다. 정수 점수만 기록한다면 `List<int>`를 쓰면 이 추가 할당을 피할 수 있고, 읽을 때도 캐스팅이 필요 없다.

직접 비교하려면 Unity Profiler에서 두 반복문을 따로 실행해 **GC Alloc**을 확인해 보자. 리스트 생성과 로그 출력은 측정 구간에서 빼고, 두 리스트가 같은 개수의 값을 저장했는지도 확인한다.

---

참고 도서 · 『이것이 C#이다』 3판, 3.4.6 박싱과 언박싱
