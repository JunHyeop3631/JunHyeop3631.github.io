object 형식은 참조 형식이기 때문에 힙에 데이터를 할당합니다. int 형식이나 double 형식은 값 형식이기 때문에 스택에 데이터를 할당하고요. 그런데 우리는 앞에서 값 형식의 데이터를 object 형식 객체에 담았습니다. 이 경우에는 어느 메모리에 데이터가 할당되는 것일까요? 스택? 힙?

object 형식은 값 형식의 데이터를 힙에 할당하기 위한 '박싱(Boxing)' 기능을 제공합니다. object 형식에 값 형식의 데이터를 할당하려는 시도가 이루어지면 object 형식은 박싱을 수행해서 해당 데이터를 힙에 할당합니다. 박싱이라는 영어를 쓰니 굉장히 어려운 단어처럼 느껴지는데, 사실 별것 아닙니다. 상자로 포장한다는 뜻이니까요.

예를 하나 들어볼게요. 다음 코드를 같이 보시죠.

```csharp
object a = 20;
```

이 코드에서 20은 [그림 3.15](#figure-3-15)에서처럼 박스에 담겨 힙에 할당되고, a는 그 주소를 참조하고 있습니다.

<a id="figure-3-15" name="figure-3-15"></a>
![값 형식의 데이터를 박싱하는 과정](<./images/Figure 3.15.png>)

**그림 3.15.** 값 형식의 데이터를 박싱하는 과정.

이렇게 박싱이 일어나는 경우가 있는 한편, 힙에 있던 값 형식 데이터를 값 형식 객체에 다시 할당해야 하는 경우가 있습니다. 다음 코드가 그런 예입니다.

```csharp
object a = 20;
int b = (int)a;
```

이 코드에서 a는 20이 박싱되어 저장된 힙을 참조하고 있습니다. b는 a가 참조하고 있는 메모리로부터 값을 복사하려고 하는 중이고요. 이때 박싱된 값을 꺼내 값 형식 변수에 저장하는 과정을 일컬어서 '언박싱(Unboxing)'이라고 합니다. [그림 3.16](#figure-3-16)은 앞의 코드에서 언박싱이 일어나는 과정을 설명합니다.

<a id="figure-3-16" name="figure-3-16"></a>
![힙에 저장된 값을 언박싱하는 과정](<./images/Figure 3.16.png>)

**그림 3.16.** 힙에 저장된 값을 언박싱하는 과정.

다음 예제 프로그램은 박싱과 언박싱을 테스트합니다.

**03장/BoxingUnboxing/MainApp.cs**

```csharp
using System;

namespace BoxingUnboxing
{
    class MainApp
    {
        static void Main(string[] args)
        {
            int a = 123;
            object b = (object)a;   // a에 담긴 값을 박싱해서 힙에 저장
            int c = (int)b;         // b에 담긴 값을 언박싱해서 스택에 저장

            Console.WriteLine(a);
            Console.WriteLine(b);
            Console.WriteLine(c);

            double x = 3.1414213;
            object y = x;           // x에 담긴 값을 박싱해서 힙에 저장
            double z = (double)y;   // y에 담긴 값을 언박싱해서 스택에 저장

            Console.WriteLine(x);
            Console.WriteLine(y);
            Console.WriteLine(z);
        }
    }
}
```

**실행 결과**

```text
123
123
123
3.1414213
3.1414213
3.1414213
```

앞의 예제 코드에서 데이터 형식 양 옆에 소괄호 (와 )로 둘러싼 코드는 해당 데이터 형식으로 변환하라는 의미입니다. 이에 대해서는 잠시 후에 자세히 다루겠습니다. 일단은 해당 형식으로 변경된다는 것만 알아두세요.
