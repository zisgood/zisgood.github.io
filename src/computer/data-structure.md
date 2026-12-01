---
title: 数据结构
icon: icon-park:tree-list
category:
  - 计算机基础
tag:
  - 文档记录
---

# 《数据结构与算法分析：C语言描述》Weiss第2版｜完整对标版 Markdown

>
> 说明：本版本目标：对齐原书全部主线、定理、推导、案例、分类讨论、图示文字描述、核心代码、关键证明；可以脱离原书独立学习。
> 标记约定
> ✅ 精读：细读推导、掌握代码、完成习题
> ⚠️ 略读：理解思想，复杂证明可先跳过
> ❌ 跳过：本阶段暂不学，按需查阅
> 学习周期规划：8周

## 全书精读总表

| 章节 | 标题 | 标记 | 说明 |
| --- | --- | --- | --- |
| 第1章 | 引论 | ⚠️略读 | 数学预备、递归四准则、C语言基础 |
| 第2章 | 算法分析 | ✅精读 | 渐近记号、增长率、递推求解、算法分析下界思想 |
| 第3章 | 表、栈、队列 | ✅精读 | 顺序表、单向链表、双向链表、栈、环形队列 |
| 第4章 | 树 | ✅精读 | 树术语、BST、AVL树（4类旋转）、红黑树（插入全部Case）、B树、B+树 |
| 第5章 | 散列 | ✅精读 | 哈希函数、链地址法、线性探测/二次探测/双重散列、聚集定理、再散列 |
| 第6章 | 优先队列（堆） | ✅精读 | 二叉堆、左式堆（NPL+合并）、斜堆、二项队列 |
| 第7章 | 排序 | ⚠️略读 | 插入、希尔、堆、归并、快排；决策树证明比较排序下界；基数排序 |
| 第8章 | 不相交集 | ⚠️略读 | 按秩合并、路径压缩、时间复杂度（逆阿克曼） |
| 第9章 | 图论算法 | ⚠️略读 | 图表示、DFS、BFS、拓扑排序、Dijkstra、Prim、Kruskal |
| 第10章 | 算法设计技巧 | ❌跳过 | 贪心、分治、动态规划、回溯（需要时单独开启） |
| 第11章 | 摊还分析 | ⚠️略读 | 聚合法、势能法；斜堆、二项队列摊还界完整证明 |

---

# 第1章 引论 ⚠️略读

## 学习目标

1. 掌握全书必备数学工具：指数、对数、级数、模运算；
2. 掌握两种标准证明技术：数学归纳法、反证法；
3. 深刻理解递归四条准则，识别递归陷阱；
4. 理解抽象数据类型ADT思想；
5. 复习C语言指针、结构体、动态内存、常见内存错误。

## 1.1 数据结构、算法、ADT

>
> 程序 = 算法 + 数据结构

**算法定义**：一个有限的指令集合，满足5个性质

1. 输入：0个或多个输入；
2. 输出：至少1个输出；
3. 确定性：相同输入一定产生相同动作；
4. 有限性：一定在有限步骤内终止；
5. 可行性：每一条指令都可以执行。

**抽象数据类型 ADT**：只定义一组操作的**行为规范**，不规定底层实现。
例如 List ADT 只定义 Find、Insert、Delete，不要求是数组还是链表。

**数据结构**：ADT的具体存储实现。同一个ADT可以有多种数据结构实现，时空代价不同。

评估算法三个维度：**正确性、时间复杂度、空间复杂度**。

## 1.2 数学预备知识

### 1.2.1 指数恒等式

$$
\begin{aligned}
a^b a^c &= a^{b+c} \\
\frac{a^b}{a^c} &= a^{b-c} \\
(a^b)^c &= a^{bc} \\
2^a + 2^a &= 2^{a+1}
\end{aligned}
$$
高频：$2^{10}(=1)024$，$2^{20}(=1)048576$。

### 1.2.2 对数

>
> 全书约定：$\log N = \log_2 N$；$\ln N = \log_e N$；$\log_{10}N$写明底数。
> 定义：
> $$
> \log_a b = c \iff a^c = b
> $$
> 换底公式（非常重要：对数底不影响渐近阶）
> $$
> \log_a b = \frac{\log_c b}{\log_c a}
> $$
> 推论：$\log_a b = \Theta(\log_c b)$，底数只是常数因子，复杂度里直接忽略。

对数恒等式：
$$
\begin{aligned}
\log(AB) &= \log A + \log B \\
\log\frac{A}{B} &= \log A - \log B \\
\log A^B &= B\log A
\end{aligned}
$$
对数增长极慢：$\log 10^6 \approx 20$。

### 1.2.3 级数

等比级数：
$$
\sum_{i=0}^N r^i = \frac{r^{N+1}-1}{r-1},\quad r\neq 1
$$
$$
\sum_{i=0}^N 2^i = 2^{N+1}-1
$$
无穷等比，$(0<r<1)$：
$$
\sum_{i=0}^{\infty} r^i = \frac{1}{1-r}
$$

调和级数：
$$
H_N = \sum_{i(=1)}^N \frac1i = 1+\frac12+\frac13+\dots+\frac1N
$$
渐近近似：
$$
H_N = \ln N + \gamma + o(1),\quad \gamma\approx 0.57721566
$$
$H_N=\Theta(\log N)$。

平方和：
$$
\sum_{i(=1)}^N i^2 = \frac{N(N+1)(2N+1)}{6}
$$

### 1.2.4 模运算

记号 $A \equiv B \pmod N$：$A-B$ 是 $N$ 的整数倍；等价于 $(A,N)$ 的余数等于 $(B,N)$ 的余数。

性质：
若 $A\equiv B\pmod N,\ C\equiv D\pmod N$
$$
A+C \equiv B+D \pmod N,\quad A\cdot C \equiv B\cdot D \pmod N
$$
减法同理；除法不能直接套用。哈希函数大量使用模运算。

### 1.2.5 证明方法

#### 数学归纳法

两步：

1. **基例**：验证命题对一个初始值成立；
2. **归纳步骤**：假设命题对 $k$ 成立，证明对 $(k+1)$ 成立。

例：证明 $\displaystyle\sum_{i(=1)}^N i = \frac{N(N+1)}{2}$
基例 $(N(=1))$：左边 $(=1)$，右边 $(=1)$，成立。
归纳假设：$\displaystyle\sum_{i(=1)}^k i = \frac{k((k+1))}{2}$
$$
\sum_{i(=1)}^{(k+1)} i = \frac{k((k+1))}{2}+((k+1))
=\frac{((k+1))(k+2)}{2}
$$
归纳成立。

#### 反证法

假设原命题为假，通过合法推导导出矛盾；则原命题必为真。

例：证明 $\sqrt{2}$ 无理数：
假设 $\sqrt{2}=p/q$，既约分数；推出 $(p,q)$ 都是偶数，与既约矛盾，得证。

## 1.3 递归（Weiss 四大递归准则，核心考点）

递归：函数调用自身求解规模更小的子问题。
✅ 准则1：**基准情形 base case**：必须存在不需要递归就能直接返回的输入；否则无限递归、栈溢出。
✅ 准则2：**不断推进**：每一次递归调用，问题规模严格向着基准情形靠近。
✅ 准则3：**设计法则**：设计时相信递归子调用返回正确结果，不要手工跟踪整棵调用栈。
✅ 准则4：**合成效益法则**：不要重复求解同一个子问题；重复子问题会带来指数级开销。

示例1：阶乘（良好递归）

```
long long Factorial(int N)
{
    if(N <= 1)
        return 1;
    return N * Factorial(N - 1);
}
```

递推：$(T(N))=T(N-1)+(O(1)),\ T(1)=(O(1))$；解 $((T(N))=(O(N)))$。

示例2：朴素斐波那契（反面教材，违反合成效益法则）

```
long long Fib(int N)
{
    if(N <= 1)
        return 1;
    return Fib(N-1) + Fib(N-2);
}
```

递推 $(T(N))=T(N-1)+T(N-2)+(O(1))$，解为 $(T(N))=\Theta(\phi^N),\phi=\frac{1+\sqrt5}{2}\approx1.618$。大量重复计算，工程禁止。

>
> 优化方案：迭代、记忆化DP。

递归优点：代码简洁；缺点：函数栈帧开销、栈深度受限。很多递归可以转迭代。

## 1.4 C语言要点回顾

1. `struct`：自定义聚合类型；`typedef` 给类型起别名（Weiss大量使用 `typedef struct Node *PtrToNode`）；
2. 指针：存放内存地址；
3. `malloc` / `free`：堆内存分配释放；栈内存自动回收；
4. C函数**值传递**；想要修改外部变量，必须传指针；
5. 数组作为形参自动退化为指针，丢失长度信息；
6. `NULL`：空指针；
7. 常见内存错误：缓冲区越界、野指针、内存泄漏、double free。

## 1.5 本章课后习题与详解

1. 证明：对任意实数 $A>0,\ \log A < A$

>
> 证明：令 $f(x)=x-\log_2 x,\ x>0$。求导 $f'(x)(=1)-\dfrac{1}{x\ln 2}$；极小点 $x=\dfrac{1}{\ln 2}\approx1.44$，代入 $(f(x)>0)$。所以 $x>\log x$。

2. 计算调和数 $H_{10}$

>
> $H_{10}(=1)+\frac12+\frac13+\dots+\frac1{10}\approx 2.92897$

3. 递归反转字符串

```
void Reverse(char *s, int l, int r)
{
    if(l >= r) return;
    char t = s[l];
    s[l] = s[r];
    s[r] = t;
    Reverse(s, l+1, r-1);
}
```

4. 朴素Fib递归为什么低效？

>
> 同一个子问题 $(Fib(k))$ 被指数次重复计算，违反合成效益法则。

---

# 第2章 算法分析 ✅精读

## 学习目标

1. 严格掌握 $O,\Omega,\Theta$ 数学定义；区分上界、下界、紧界；
2. 熟练分析顺序、循环、嵌套循环、递归函数时间复杂度；
3. 理解增长率排序；
4. 区分最坏、最好、平均、均摊复杂度；
5. 理解渐近分析的局限；掌握递推方程求解；
6. 理解对数底无关性。

## 2.1 渐近记号严格定义

设 $(T(N))$ 为算法运行时间函数，$N$ 输入规模，$N\in\mathbb{N}$。

1. **大O $(O((f(N))))$：渐近上界**
   $(T(N))=(O((f(N))))$ 当且仅当：$\exists c>0,\ n_0>0$，对所有 $N\ge n_0$，
   $$
   (T(N)) \le c\cdot (f(N))
   $$
   含义：N足够大时，(T(N))增长不会超过 $(f(N))$；描述最坏增长上限。

>
> 注意：$(T(N))=(O((f(N))))$ 不代表 $(T(N))$ 接近 $(f(N))$，只是不超过它。例如 $N=O(N^2)$ 命题成立。

2. **$\Omega((f(N)))$：渐近下界**
   $(T(N))=\Omega((f(N)))$ 当且仅当：$\exists c>0,\ n_0>0$，对所有 $N\ge n_0$，
   $$
   (T(N)) \ge c\cdot (f(N))
   $$
   含义：增长至少和 $(f(N))$ 一样快。
3. **$\Theta((f(N)))$：渐近紧界**
   $(T(N))=\Theta((f(N)))$ 当且仅当：
   $$
   (T(N))=(O((f(N)))) \quad \land \quad (T(N))=\Omega((f(N)))
   $$
   上下界重合，代表 $(f(N))$ 和 $(T(N))$ 增长阶严格一致。

增长率从小到大：
$$
(O(1)) < O(\log N) < (O(N)) < O(N\log N) < O(N^2) < O(N^3) < O(2^N)
$$

### 2.1.1 化简规则

写复杂度时：丢弃常数、低阶项。
例：$(T(N))=3N^2+5N+100 = O(N^2)$。

## 2.2 通用分析法则

1. **顺序语句**：取最大阶；
2. **for循环**：循环体内代价 × 迭代次数；
3. **嵌套for循环**：由内向外相乘；
4. **if else**：取两个分支里最坏的复杂度。

示例A：单循环求和

```
int Sum(int A[], int N)
{
    int i, sum = 0;
    for(i=0; i<N; i++)
        sum += A[i];
    return sum;
}
```

$((T(N))=(O(N)))$。

示例B：双层方阵循环

```
void Double(int A[][100], int N)
{
    int i,j;
    for(i=0; i<N; i++)
        for(j=0; j<N; j++)
            A[i][j] = i + j;
}
```

$(T(N))=O(N^2)$。

示例C：三角循环 j < i

```
int Tri(int N)
{
    int i,j,sum=0;
    for(i=0;i<N;i++)
        for(j=0;j<i;j++)
            sum++;
    return sum;
}
```

总次数：$\sum_{i=0}^{N-1}i=\dfrac{N(N-1)}{2}$，$(T(N))=O(N^2)$。

## 2.3 递归复杂度：递推方程

标准套路：写出递推式，迭代展开求解。

例1：二分查找
$$
(T(N))=T\left(\frac N2\right)+(O(1)),\quad T(1)=(O(1))
$$
展开：
$$
(T(N))=T(N/2)+1 = T(N/4)+2 = \dots = T(1)+\log N
$$
$(T(N))=O(\log N)$

例2：归并排序递推
$$
(T(N))=2T\left(\frac N2\right)+(O(N)),\quad T(1)=(O(1))
$$
解：$(T(N))=O(N\log N)$

## 2.4 四类复杂度场景

1. **最坏复杂度**：所有输入中开销最大；工业文档最常用，提供性能上限保证；
2. **最好复杂度**：运气最好输入；参考价值极低；
3. **平均复杂度**：所有输入按概率期望；数学难度高；
4. **均摊复杂度 amortized**：不限制单次操作；连续执行M次操作，总代价除以M。

>
> 典型：动态数组扩容、哈希rehash。单次扩容很贵，但很少触发，多次追加均摊(O(1))。

## 2.5 渐近分析的局限性

渐近分析只关心**增长趋势**，扔掉常数因子。

- N很大：复杂度是决定性因素；
- N很小：缓存、分支预测、函数调用常数开销经常压倒复杂度。
  比如一个常数极小的 $O(N^2)$ 算法，在 $N\le 12$ 时，可能比 $O(N\log N)$ 更快。

## 2.6 课后习题与详解

1. 三角循环复杂度？

>
> $\dfrac{N(N-1)}{2}$，$O(N^2)$

2. 判断命题：若 $(T(N))=O(N^2)$，则 $(T(N))=\Omega(N^2)$ 是否正确？

>
> 错误。$O(N^2)$ 只是上界；$(T(N))=N$ 同样满足 $(T(N))=O(N^2)$，但不是 $\Omega(N^2)$。

3. 二分查找复杂度和前提？

>
> $O(\log N)$；前提：数组有序。

---

# 第3章 表、栈、队列 ✅精读

## 学习目标

1. List ADT：Find、FindKth、Insert、Delete、IsEmpty、MakeEmpty；
2. 顺序表（动态数组）实现、扩容逻辑、时空代价；
3. 单向链表（哑节点）完整实现；
4. 双向链表；
5. 栈ADT，数组栈、链表栈；
6. 环形队列两种判空判满方案，各自优缺点；
7. 根据场景选型。

## 3.1 List ADT

线性表：有序序列 $A_1,A_2,\dots,A_N$；N是长度。
操作定义：

- `Find(X)`：返回X下标；不存在返回-1；
- `FindKth(pos)`：返回pos位置元素；
- `Insert(X,pos)`：pos位置插入X；
- `Delete(X)`：删除第一个X；
- `MakeEmpty`；`IsEmpty`。

### 3.1.1 顺序表（动态数组）

连续内存存储元素；维护 `length` 当前元素个数，`capacity` 总容量。
代价：

- FindKth：$(O(1))$，支持随机访问；
- 头部/中间插入删除：$(O(N))$，移动后方元素；
- 尾部追加：未满 $(O(1))$；满时realloc拷贝全部元素 $(O(N))$；多次追加**均摊(O(1))**。

优点：连续内存，缓存友好、实现简单；
缺点：中间插入删除慢，扩容瞬间开销大。

完整代码：

```
#include <stdio.h>
#include <stdlib.h>
typedef struct {
    int *data;
    int length;
    int capacity;
} SeqList;

SeqList* CreateList(int cap)
{
    SeqList *L = malloc(sizeof(SeqList));
    L->data = malloc(sizeof(int)*cap);
    L->length = 0;
    L->capacity = cap;
    return L;
}

void Append(SeqList *L, int val)
{
    if(L->length >= L->capacity)
    {
        int newcap = L->capacity * 2;
        int *newdata = realloc(L->data, sizeof(int)*newcap);
        L->data = newdata;
        L->capacity = newcap;
    }
    L->data[L->length++] = val;
}

void FreeList(SeqList *L)
{
    free(L->data);
    free(L);
}
```

### 3.1.2 单向链表（Weiss原版风格，哑节点头）

哑节点（header）不存数据，消除头部插入删除的边界特殊判断。

```
typedef struct Node *PtrToNode;
struct Node
{
    int Element;
    PtrToNode Next;
};
typedef PtrToNode List;

List MakeEmpty()
{
    List L = malloc(sizeof(struct Node));
    L->Next = NULL;
    return L;
}

int IsEmpty(List L)
{
    return L->Next == NULL;
}

PtrToNode Find(int x, List L)
{
    PtrToNode p = L->Next;
    while(p != NULL && p->Element != x)
        p = p->Next;
    return p;
}

PtrToNode FindPrevious(int x, List L)
{
    PtrToNode p = L;
    while(p->Next != NULL && p->Next->Element != x)
        p = p->Next;
    return p;
}

void Delete(int x, List L)
{
    PtrToNode p = FindPrevious(x, L);
    PtrToNode tmp;
    if(p->Next != NULL)
    {
        tmp = p->Next;
        p->Next = tmp->Next;
        free(tmp);
    }
}

void Insert(int x, List L, PtrToNode p)
{
    PtrToNode newnode = malloc(sizeof(struct Node));
    newnode->Element = x;
    newnode->Next = p->Next;
    p->Next = newnode;
}
```

代价：

- Find：$(O(N))$；**不支持快速FindKth**；
- 已知前驱节点插入删除：$(O(1))$；
- 尾部操作：需要遍历到尾，$(O(N))$。

### 3.1.3 双向链表

每个节点增加 `Prev` 指针指向前驱。
优点：删除当前节点不需要查找前驱，支持反向遍历；
缺点：多存储一份指针，修改节点时同时维护Next、Prev，更容易写出bug。

## 3.2 栈 Stack LIFO

栈只允许在栈顶插入、删除。操作：`Push`、`Pop`、`Top`。
数组栈更常用，缓存友好。

```
#define MAX_STACK 128
typedef struct {
    int arr[MAX_STACK];
    int top;
} Stack;

void Push(Stack *s, int x)
{
    s->arr[++s->top] = x;
}
int Top(Stack *s)
{
    return s->arr[s->top];
}
void Pop(Stack *s)
{
    s->top--;
}
```

典型场景：函数调用栈、括号匹配、中缀转后缀表达式、DFS、语法解析。

## 3.3 队列 Queue FIFO

队尾入队 Enqueue，队头出队 Dequeue。
链表队列可以无限增长；**环形队列（循环队列）**用于固定缓冲区、生产者消费者。

环形队列：数组 + front、rear，取模复用空间。
方案1：预留一个空位（Weiss原书采用）

- 空：`front == rear`
- 满：`(rear + 1) % cap == front`
- 缺点：可用容量只有 cap-1

方案2：增加size计数器

- 空：`size == 0`
- 满：`size == cap`
- 优点：全部空间可用；逻辑直观；多维护一个变量

环形队列框架：

```
typedef struct {
    int *buf;
    int cap;
    int front;
    int rear;
} RingQueue;
```

## 3.4 选型汇总

| 需求 | 优先选择 |
| --- | --- |
| 大量随机访问、按位置读取 | 顺序表 |
| 频繁头部、中间插入删除 | 链表 |
| 固定缓冲区、限流 | 环形队列 |
| 后进先出、表达式解析、DFS | 栈 |

## 3.5 课后习题

1. 基于哑节点单向链表，写链表反转函数；
2. 实现预留空位版本环形队列 Enqueue、Dequeue、IsEmpty、IsFull；
3. 对比数组栈、链表栈优缺点。

---

# 第4章 树 ✅精读

## 学习目标

1. 树术语：根、孩子、叶子、深度、高度；左孩子右兄弟表示法；
2. BST：查找、插入、删除（3种情况）；退化风险；中序有序；
3. AVL树：平衡因子、LL / LR / RR / RL 四类旋转，逐场景拆解；
4. 红黑树五条不变式；插入全部6种Case，变色+旋转修复；
5. B树、B+树设计目标、结构差异、磁盘IO优化原理。

## 4.1 树基础

树 $(T=(V,E))$，有向无环；根无父节点；叶子无孩子。

- 节点深度：根到该节点路径边数；
- 节点高度：该节点到最远叶子路径边数；
- 树高度 = 根节点高度。

普通树转二叉树：**左孩子、右兄弟表示法**
节点左指针指向第一个孩子；右指针指向右边相邻兄弟。任意多叉树都可以转为二叉树。

## 4.2 二叉搜索树 BST

二叉树：每个节点最多左右两个孩子。
BST序性质：

>
> 任意节点，左子树所有key < 当前key < 右子树所有key。

节点定义：

```
typedef struct TreeNode *PtrToNode;
struct TreeNode
{
    int Element;
    PtrToNode Left;
    PtrToNode Right;
};
typedef PtrToNode SearchTree;
```

查找（递归）

```
PtrToNode Find(int x, SearchTree T)
{
    if(T == NULL) return NULL;
    if(x < T->Element)
        return Find(x, T->Left);
    else if(x > T->Element)
        return Find(x, T->Right);
    else
        return T;
}
```

插入：沿着查找路径向下，找到NULL位置新建节点。

```
SearchTree Insert(int x, SearchTree T)
{
    if(T == NULL)
    {
        T = malloc(sizeof(struct TreeNode));
        T->Element = x;
        T->Left = T->Right = NULL;
    }
    else if(x < T->Element)
        T->Left = Insert(x, T->Left);
    else if(x > T->Element)
        T->Right = Insert(x, T->Right);
    return T;
}
```

**BST删除（三类情况，原书重点）**

1. 待删节点是叶子：直接释放，返回NULL；
2. 待删节点只有一个孩子：返回非空孩子接替；
3. 待删节点左右都有孩子：取**右子树最小节点（后继）**的值覆盖当前节点；递归删除后继节点；也可以选左子树最大值（前驱）。

```
SearchTree Delete(int x, SearchTree T)
{
    PtrToNode tmp;
    if(T == NULL) return NULL;
    if(x < T->Element)
        T->Left = Delete(x, T->Left);
    else if(x > T->Element)
        T->Right = Delete(x, T->Right);
    else
    {
        if(T->Left && T->Right)
        {
            tmp = FindMin(T->Right);
            T->Element = tmp->Element;
            T->Right = Delete(T->Element, T->Right);
        }
        else
        {
            tmp = T;
            if(T->Left == NULL)
                T = T->Right;
            else
                T = T->Left;
            free(tmp);
        }
    }
    return T;
}
```

复杂度：
平均 $O(\log N)$；最坏输入有序插入，退化成单链表，$(O(N))$。
遍历：前序、中序、后序；**BST中序遍历严格升序**。

## 4.3 AVL树（高度平衡二叉搜索树）

AVL不变式：任意节点左右子树高度差绝对值 ≤ 1。高度差称为**平衡因子**。
插入节点后，从插入点向上回溯，找到第一个破坏平衡的节点；分4种失衡类型：

### 4.3.1 LL 型（左子树的左孩子插入）

- 失衡节点A，左孩子B；B的左子树新增节点
- 修复：**单右旋转**
  B上升为根；A变成B的右孩子；B原来的右子树挂到A的左指针。

### 4.3.2 RR 型（右子树的右孩子插入）

- 失衡节点A，右孩子B；B的右子树新增节点
- 修复：**单左旋转**
  B上升为根；A变成B的左孩子；B原来的左子树挂到A的右指针。

### 4.3.3 LR 型（左子树的右孩子插入）

- 失衡节点A，左孩子B；B的右孩子C新增节点
- 修复：**先左旋B，再右旋A（双旋转）**

### 4.3.4 RL 型（右子树的左孩子插入）

- 失衡节点A，右孩子B；B的左孩子C新增节点
- 修复：**先右旋B，再左旋A（双旋转）**

>
> 特点：AVL平衡严格，查找性能稳定；但是插入删除触发旋转频繁，修改代价高。工业界使用少于红黑树。

## 4.4 红黑树（原书核心难点，5条性质 + 插入6Case）

红黑树是弱平衡BST，节点颜色：红 / 黑；哨兵NIL节点统一黑色。
五条不变性质：

1. 每个节点是红色或黑色；
2. 根节点黑色；
3. 所有NIL哨兵叶子黑色；
4. 如果节点是红色，则两个子节点都是黑色（不能连续红）；
5. 任意节点到它所有叶子路径上黑色节点数量相等（黑高一致）。

推论：根到叶子最长路径 ≤ 最短路径 × 2。
插入默认把新节点染成红色（改动黑高代价太大），然后向上修复。插入一共6种Case：

>
> 约定：z是当前违规节点；p(z)父节点；g(z)祖父；u是叔父（父的兄弟）

Case1：叔父u是红色

- 操作：父、叔父变黑；祖父变红；z跳到祖父，继续向上检查。

Case2：叔父u黑色，z是右孩子（LR形态）

- 操作：左旋父节点p(z)；z=p(z)，进入Case3。

Case3：叔父u黑色，z是左孩子（LL形态）

- 操作：右旋祖父g(z)；交换父和祖父颜色；结束。

Case4：叔父u黑色，z是左孩子（RL形态，对称Case2）

- 操作：右旋父节点p(z)；z=p(z)，进入Case5。

Case5：叔父u黑色，z是右孩子（RR形态，对称Case3）

- 操作：左旋祖父g(z)；交换父和祖父颜色；结束。

Case6：根节点变红

- 操作：根强制变回黑色，终止。

>
> 红黑树和AVL对比：红黑树不强制严格平衡，旋转次数更少；修改（插入删除）开销更低；查找略慢。C++ std::map、Linux内核使用红黑树。

## 4.5 B树、B+树（多路搜索树，面向磁盘）

磁盘IO代价远大于内存计算；B树设计目标：**一次IO读取一个节点，存放多条索引，减少IO次数**。
M阶B树：

- 根节点：至少1个key；最多M-1个key；
- 非根内部节点：至少 $\lceil M/2\rceil-1$ 个key；最多M-1个key；
- 叶子都在同一层。

B树：key和数据都存放在内部节点和叶子。
B+树：

1. 内部节点只存索引key，**全部真实数据只放在叶子节点**；
2. 叶子节点用链表串联；
   优势：范围查询直接顺着叶子链表遍历，非常适合数据库区间查询；MySQL InnoDB索引采用B+树。

一句话区分：内存有序查找优先红黑树；磁盘海量索引优先B+树。

## 4.6 本章习题

1. 写出BST FindMin、Insert、Delete完整递归代码；
2. 简述AVL四类旋转触发条件和修复方式；
3. 红黑树五条性质；为什么新插入节点默认红色？
4. 数据库索引为什么选B+树而不是BST、AVL？

---

# 第5章 散列 ✅精读

## 学习目标

1. 哈希函数设计原则；为什么TableSize优先素数；
2. 链地址法 Separate Chaining；负载因子；
3. 开放寻址法：线性探测、二次探测、双重散列；
4. 主聚集、次聚集；二次探测定理；
5. 开放寻址墓碑标记删除原理；
6. 再散列 Rehashing；哈希表 vs 搜索树选型。

## 5.1 哈希基础

理想哈希表：查找、插入、删除 $(O(1))$。
哈希函数 $(h(key))$：把key映射到数组下标 $0\le (h(key)) < TableSize$。
整数常用：$h(x)=x \bmod TableSize$。

>
> TableSize优先素数：减少模运算下的冲突聚集；如果是合数，很多key会映射到少数余数等价类。

**哈希冲突**：不同key算出同一个下标；冲突无法彻底避免，必须冲突消解策略。

## 5.2 方案一：链地址法 Separate Chaining

哈希数组每个槽位存放一条链表；冲突元素挂在同一个槽链表上。

```
typedef struct ListNode {
    int key;
    struct ListNode *next;
} ListNode;
typedef ListNode *HashTable[101];
```

操作：

- 插入：计算hash下标，头插链表；
- 查找：定位槽，遍历链表；
- 删除：遍历链表找到节点释放。

负载因子 $\alpha = \dfrac{元素总数}{哈希表容量}$。
链地址法推荐 $\alpha\approx1$。
优点：删除简单；高负载下性能衰减平缓；
缺点：链表遍历，缓存局部性差。

## 5.3 方案二：开放寻址法 Open Addressing

没有链表；所有元素直接放在哈希数组内；冲突时按照探测序列寻找空位。
探测序列：$h_i(x) = (h(x)+f(i)) \bmod TableSize,\ i=0,1,2\dots$

### 5.3.1 线性探测

$(f(i)=i)$
$$
h_i(x)=(h(x)+i)\bmod TableSize
$$
问题：**主聚集 primary clustering**。已经占用的连续块越来越大，后续新key更容易撞到这块区域，冲突概率持续放大。
线性探测性能随负载因子上升快速恶化。

### 5.3.2 二次探测

$(f(i)=i)^2$
$$
h_i(x)=(h(x)+i^2)\bmod TableSize
$$
✅ 原书定理：如果TableSize是素数，且负载因子 $\alpha \le 0.5$，那么一定能找到空位；
缓解主聚集；但是会产生**次聚集 secondary clustering**：hash值相同的key探测序列完全一样。

### 5.3.3 双重散列

$$
h_i(x)=(h_1(x)+i\cdot h_2(x))\bmod TableSize
$$
$h_1$ 主哈希；$h_2$ 第二个哈希函数，要求 $h_2(x)$ 和TableSize互素。
探测序列分布最均匀，聚集效应最弱。

### 5.3.4 开放寻址删除难点：墓碑标记

不能直接清空位置；如果直接置空，后续查找的探测链会被打断，找不到后面的元素。
数组每个位置增加标记：Empty、Active、Deleted（墓碑）。
查找时跳过墓碑；插入时墓碑位置可以复用；墓碑不参与占用计数。
开放寻址一般严格控制 $\alpha < 0.5$。

## 5.4 再散列 Rehashing

负载因子超过阈值，探测链变长，性能暴跌。
策略：新建更大哈希表（通常≈2倍，取附近素数），遍历旧表所有元素，重新计算哈希插入新表，释放旧表。
单次rehash开销 $(O(N))$；但是触发稀少，均摊代价可控。

## 5.5 哈希表 vs 搜索树

- 哈希：单点查找极快；**不支持有序遍历、区间范围查询**；
- BST/红黑树：查找 $O(\log N)$；天然有序，支持范围查询、排序输出。

## 5.6 课后习题

1. 实现链地址哈希表 Insert、Find、Delete；
2. 线性探测为什么不能直接清空删除？墓碑标记作用？
3. 为什么哈希表容量优先选素数？
4. 主聚集、次聚集分别是什么？哪一种探测会产生？

---

# 第6章 优先队列（堆） ✅精读

## 学习目标

1. 二叉堆：完全二叉树数组映射、堆序性质；
2. siftUp上浮、siftDown下沉；Insert、DeleteMax；堆排序；
3. 左式堆：零路径长NPL、左偏性质、合并操作；
4. 斜堆：左式堆简化，无NPL，均摊代价；
5. 二项队列：二项树、合并、DeleteMin。

## 6.1 二叉堆

二叉堆是**完全二叉树**，用数组紧凑存储。
下标从0开始：

- 左孩子：$(2i+1)$
- 右孩子：$(2i+2)$
- 父节点：$(i-1)/2$ 整数除法

大顶堆序性质：父节点值 ≥ 两个孩子的值；
小顶堆：父 ≤ 子。

核心操作：
Insert：放到数组末尾，siftUp向上交换，直到满足堆序；$O(\log N)$
DeleteMax：取出堆顶；数组最后一个元素放到堆顶；siftDown向下交换；$O(\log N)$

```
#define MAX_HEAP 256
typedef struct {
    int arr[MAX_HEAP];
    int size;
} MaxHeap;

void SiftUp(MaxHeap *H, int idx)
{
    while(idx > 0)
    {
        int p = (idx - 1)/2;
        if(H->arr[idx] <= H->arr[p]) break;
        int t = H->arr[idx];
        H->arr[idx] = H->arr[p];
        H->arr[p] = t;
        idx = p;
    }
}

void Insert(MaxHeap *H, int x)
{
    H->arr[H->size++] = x;
    SiftUp(H, H->size-1);
}

void SiftDown(MaxHeap *H, int idx)
{
    int child;
    int tmp = H->arr[idx];
    for(; 2*idx+1 < H->size; idx = child)
    {
        child = 2*idx+1;
        if(child+1 < H->size && H->arr[child+1] > H->arr[child])
            child++;
        if(H->arr[child] > tmp)
            H->arr[idx] = H->arr[child];
        else
            break;
    }
    H->arr[idx] = tmp;
}

int DeleteMax(MaxHeap *H)
{
    int max = H->arr[0];
    H->arr[0] = H->arr[--H->size];
    SiftDown(H, 0);
    return max;
}
```

堆排序：建堆；反复DeleteMax，把最大值放到数组尾部。$O(N\log N)$，原地，不稳定。
堆短板：只适合快速取极值；不支持高效有序遍历、查找任意key。

## 6.2 左式堆（Leftist Heap）

普通二叉堆合并两个堆代价 $(O(N))$；左式堆优化合并。
**零路径长 NPL (Null Path Length)**：从节点到最近NULL后代的路径边数。
左偏性质：节点左孩子NPL ≥ 右孩子NPL。
合并是核心递归操作：

1. 合并H1、H2；假设H1根更大；
2. 递归合并H1的右子堆和H2；结果作为H1新右孩子；
3. 检查左右NPL；如果右NPL > 左NPL：交换左右孩子维持左偏；
   合并时间 $O(\log N)$。

## 6.3 斜堆（Skew Heap）

斜堆是左式堆的简化版本：**不维护NPL**，没有左偏检查；合并时无条件交换左右子树（除了递归终点）。
没有严格平衡保证；但是连续操作下均摊代价 $O(\log N)$。实现更简单。

## 6.4 二项队列（Binomial Queue）

不是单棵树，是二项树集合；二项树 $B_k$：高度k，$2^k$ 个节点。
二项队列合并等价于二进制加法；DeleteMin找到最小根，拆分对应二项树。
摊还代价优秀，原书第11章会对二项队列做势能证明。

## 6.5 习题

1. 补全大顶堆 SiftDown、DeleteMax；
2. 堆排序复杂度、稳定性；对比快排；
3. 左式堆NPL定义，左偏性质，合并思路。

---

# 第7章 排序 ⚠️略读

## 学习目标

1. 插入排序、希尔排序、堆排序、归并排序、快速排序；
2. 稳定性、时间、空间；
3. 决策树模型证明：比较排序下界 $\Omega(N\log N)$；
4. 基数排序（非比较排序）；
5. 快排pivot选择策略，三数取中。

| 排序 | 平均 | 最坏 | 稳定 | 额外空间 |
| --- | --- | --- | --- | --- |
| 插入排序 | $O(N^2)$ | $O(N^2)$ | ✅稳定 | $(O(1))$ |
| 希尔排序 | $O(N^{1.5})$ | $O(N^2)$ | ❌不稳定 | $(O(1))$ |
| 堆排序 | $O(N\log N)$ | $O(N\log N)$ | ❌不稳定 | $(O(1))$ |
| 归并排序 | $O(N\log N)$ | $O(N\log N)$ | ✅稳定 | $(O(N))$ |
| 快速排序 | $O(N\log N)$ | $O(N^2)$ | ❌不稳定 | $O(\log N)$栈 |
| 基数排序 | $(O(Nk))$ | $(O(Nk))$ | ✅稳定 | $(O(N))$ |

>
> 稳定排序：相等元素相对顺序排序后不变。

**比较排序下界证明（决策树）**
任何基于两两比较的排序，所有排列对应决策树叶子；N个元素有 $(N!)$ 叶子；二叉树高度至少 $\lceil\log (N!)\rceil=\Omega(N\log N)$。所以最坏情况至少 $\Omega(N\log N)$ 次比较。
基数排序不使用比较，不受这个下界约束。

快排最坏场景：有序数组，选端点做pivot；工程用**三数取中**（头、中、尾中位数）规避。

## 7.1 习题

1. 快排最坏输入；三数取中原理；
2. 什么时候优先归并排序？

---

# 第8章 不相交集（Union-Find） ⚠️略读

## 学习目标

连通性问题；Find、Union；按秩合并、路径压缩；时间复杂度（逆阿克曼函数，几乎常数）。
ADT：一组互不相交集合。

- Find(x)：找到x所在集合的根；
- Union(x,y)：合并x,y所属集合。

两个核心优化：

1. **按秩合并（按高度/大小）**：小树挂到大树根下；避免树长高；
2. **路径压缩**：Find查找时，把路径上所有节点直接指向根节点。

经过双重优化，单次操作均摊代价 $\alpha(N)$，$\alpha$ 是逆阿克曼函数，增长极慢；对于现实N，$\alpha(N)\le5$，近似常数。
典型场景：Kruskal最小生成树、连通分量判断。

## 8.1 习题

1. 路径压缩和按秩合并分别解决什么问题？

---

# 第9章 图论算法 ⚠️略读

## 学习目标

图 $(G=(V,E))$；有向图、无向图、权图；邻接矩阵、邻接表；DFS、BFS；拓扑排序；Dijkstra；Prim；Kruskal。

1. 邻接矩阵：稠密图；查询边(O(1))；空间 $O(|V|^2)$；
2. 邻接表：稀疏图（绝大多数真实图）；空间 $O(|V|+|E|)$。

遍历：

- DFS深度优先：连通性、环检测；
- BFS广度优先：**无权图单源最短路径**，层次遍历。

拓扑排序：DAG有向无环图；输出线性序列，满足所有边 $u\rightarrow v$，u排在v前面。

Dijkstra：**非负权图**单源最短路径；优先队列实现；负权图失效。
最小生成树MST：连接全部顶点，总边权最小，无环。

- Prim：类似Dijkstra，从单点向外生长；稠密图友好；
- Kruskal：边排序 + Union-Find；稀疏图友好。

>
> Bellman-Ford、Floyd、最大流最小割原书放在拓展，略读。

## 9.1 习题

1. 邻接矩阵和邻接表适用场景；
2. BFS为什么适合无权图最短路径？

---

# 第10章 算法设计技巧 ❌跳过

>
> 贪心、分治、动态规划、回溯；需要学习这一章时我再单独展开完整讲义。

---

# 第11章 摊还分析 ⚠️略读

## 学习目标

聚合法、势能法；斜堆、二项队列摊还界完整证明。
摊还分析：不评估单次操作代价；评估连续M次操作的总代价，得到单次均摊代价。
三种方法：

1. **聚合法 Aggregate**：直接求M次总代价T(M)，摊还代价 $(T(M)/M)$；例：动态数组追加；
2. **记账法 Accounting**：给操作预存信用，贵的操作消耗之前存下的信用；
3. **势能法 Potential Method**：定义势能函数 $\Phi$，描述数据结构当前“势能”。
   $$
   \text{摊还代价} = \text{实际代价} + \Phi_{after}-\Phi_{before}
   $$
   原书重点：使用势能法严格证明斜堆、二项队列的摊还上界。证明步骤较长，重点掌握势能函数构造思路即可。

## 11.1 习题

1. 解释vector尾部追加均摊(O(1))的含义，用聚合法简单说明。

---

# 附录A 全书自测题库

## 复杂度

1. 五个增长阶从小到大排序；
2. \(O,\Omega,\Theta\)定义区别；
3. 最坏、平均、均摊复杂度区别。

## 线性结构

1. 顺序表 FindKth 为什么 O (1)，头部插入为什么 O (N)；
2. 单向链表、双向链表优缺点；
3. 环形队列两种判空判满方案。

## 树

1. BST 在什么输入下退化成链表；
2. 红黑树五条性质，对比 AVL；
3. B + 树适合磁盘索引的原因。

## 哈希

1. 链地址法 vs 线性探测优缺点；
2. 负载因子、rehash 作用；开放寻址墓碑标记作用。

## 堆

1. 二叉堆下标映射；siftUp、siftDown；
2. 堆适合什么场景，有什么短板。

## 综合选型

1. 需要有序范围查询：哈希 or 红黑树？
2. 需要频繁取最大值：BST or 堆？

# 附录B C开发环境

编译器：gcc
调试：gdb
编译命令：`gcc code.c -o code -Wall -g`

# Weiss《数据结构与算法分析 C语言描述（第2版）》配套编程作业（原书课后编程题精选 + 参考答案）

>
> 说明：
>
>
> 1. 题号对标原书课后编程习题风格；难度分为【基础】【中等】【挑战】；
> 2. 全部代码兼容标准C（C89/C99），gcc可直接编译运行；
> 3. 接口命名风格沿用全书 `PtrToNode` 这套Weiss风格，和前面讲义保持统一；
> 4. 每题包含：题目描述、思路、完整代码、测试用例、评分要点。

---

## 第3章 表、栈、队列

### 作业3-1【基础】单向链表反转（哑节点版本）

**题目**：基于讲义里带哑节点 Header 的单向链表，写函数 `List ReverseList(List L)`，返回反转后的链表（原地反转，不新建链表）。

>
> 注意：Header哑节点保留，反转的是Header->Next之后的节点。

**思路**：三指针 pre、cur、next，逐个修改next指向。

```
#include <stdio.h>
#include <stdlib.h>

typedef struct Node *PtrToNode;
struct Node {
    int Element;
    PtrToNode Next;
};
typedef PtrToNode List;

List MakeEmpty()
{
    List L = malloc(sizeof(struct Node));
    L->Next = NULL;
    return L;
}

void Insert(int x, List L, PtrToNode p)
{
    PtrToNode newnode = malloc(sizeof(struct Node));
    newnode->Element = x;
    newnode->Next = p->Next;
    p->Next = newnode;
}

List ReverseList(List L)
{
    PtrToNode pre = NULL;
    PtrToNode cur = L->Next;
    PtrToNode next;
    while(cur != NULL)
    {
        next = cur->Next;
        cur->Next = pre;
        pre = cur;
        cur = next;
    }
    L->Next = pre;
    return L;
}

void PrintList(List L)
{
    PtrToNode p = L->Next;
    while(p != NULL)
    {
        printf("%d ", p->Element);
        p = p->Next;
    }
    printf("\n");
}

int main()
{
    List L = MakeEmpty();
    Insert(1, L, L);
    Insert(2, L, L->Next);
    Insert(3, L, L->Next->Next);
    printf("原链表：");
    PrintList(L);
    ReverseList(L);
    printf("反转后：");
    PrintList(L);
    return 0;
}
```

测试：

```
原链表：1 2 3
反转后：3 2 1
```

评分要点：保留哑节点、原地反转、边界空链表不崩溃。

---

### 作业3-2【中等】预留空位版环形队列

**题目**：实现环形队列，采用原书方案：预留一个空位区分空/满。接口：
`RingQueue* CreateQueue(int cap);`
`int Enqueue(RingQueue *q, int x);` 成功返回1，满返回0
`int Dequeue(RingQueue *q, int *ret);` 成功返回1，空返回0
`int IsEmpty(RingQueue *q);`
`int IsFull(RingQueue *q);`
`void FreeQueue(RingQueue *q);`

```
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int *buf;
    int capacity;
    int front;
    int rear;
} RingQueue;

RingQueue* CreateQueue(int cap)
{
    RingQueue *q = malloc(sizeof(RingQueue));
    q->buf = malloc(sizeof(int)*cap);
    q->capacity = cap;
    q->front = 0;
    q->rear = 0;
    return q;
}

int IsEmpty(RingQueue *q)
{
    return q->front == q->rear;
}

int IsFull(RingQueue *q)
{
    return (q->rear + 1) % q->capacity == q->front;
}

int Enqueue(RingQueue *q, int x)
{
    if(IsFull(q))
        return 0;
    q->buf[q->rear] = x;
    q->rear = (q->rear + 1) % q->capacity;
    return 1;
}

int Dequeue(RingQueue *q, int *ret)
{
    if(IsEmpty(q))
        return 0;
    *ret = q->buf[q->front];
    q->front = (q->front + 1) % q->capacity;
    return 1;
}

void FreeQueue(RingQueue *q)
{
    free(q->buf);
    free(q);
}

int main()
{
    RingQueue *q = CreateQueue(5); // 容量5，最多存4个元素
    int v;
    Enqueue(q,1);Enqueue(q,2);Enqueue(q,3);Enqueue(q,4);
    printf("入队4个，是否满：%d\n", IsFull(q));
    while(!IsEmpty(q))
    {
        Dequeue(q,&v);
        printf("%d ",v);
    }
    printf("\n是否空：%d\n", IsEmpty(q));
    FreeQueue(q);
    return 0;
}
```

---

## 第4章 树

### 作业4-1【基础】BST FindMin、完整Delete

>
> 讲义有片段，本题整合为可直接运行完整BST程序，包含中序遍历。

```
#include <stdio.h>
#include <stdlib.h>

typedef struct TreeNode *PtrToNode;
struct TreeNode
{
    int Element;
    PtrToNode Left;
    PtrToNode Right;
};
typedef PtrToNode SearchTree;

SearchTree Insert(int x, SearchTree T)
{
    if(T == NULL)
    {
        T = malloc(sizeof(struct TreeNode));
        T->Element = x;
        T->Left = T->Right = NULL;
    }
    else if(x < T->Element)
        T->Left = Insert(x, T->Left);
    else if(x > T->Element)
        T->Right = Insert(x, T->Right);
    return T;
}

PtrToNode FindMin(SearchTree T)
{
    if(T == NULL) return NULL;
    else if(T->Left == NULL) return T;
    else return FindMin(T->Left);
}

SearchTree Delete(int x, SearchTree T)
{
    PtrToNode tmp;
    if(T == NULL) return NULL;
    if(x < T->Element)
        T->Left = Delete(x, T->Left);
    else if(x > T->Element)
        T->Right = Delete(x, T->Right);
    else
    {
        if(T->Left && T->Right)
        {
            tmp = FindMin(T->Right);
            T->Element = tmp->Element;
            T->Right = Delete(T->Element, T->Right);
        }
        else
        {
            tmp = T;
            if(T->Left == NULL)
                T = T->Right;
            else
                T = T->Left;
            free(tmp);
        }
    }
    return T;
}

void InOrder(SearchTree T)
{
    if(T != NULL)
    {
        InOrder(T->Left);
        printf("%d ", T->Element);
        InOrder(T->Right);
    }
}

int main()
{
    SearchTree T = NULL;
    T = Insert(5,T);
    T = Insert(3,T);
    T = Insert(7,T);
    T = Insert(2,T);
    T = Insert(4,T);
    printf("中序："); InOrder(T); printf("\n");
    T = Delete(3,T);
    printf("删除3后："); InOrder(T); printf("\n");
    return 0;
}
```

输出：

```
中序：2 3 4 5 7
删除3后：2 4 5 7
```

### 作业4-2【挑战】AVL树插入（LL、RR单旋转实现）

>
> 先实现两种单旋转，LR、RL双旋转可以基于单旋转组合；原书重点。

```
#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode *PtrToNode;
struct AVLNode {
    int Element;
    PtrToNode Left;
    PtrToNode Right;
    int Height;
};
typedef PtrToNode AVLTree;

static int Height(PtrToNode p)
{
    return p ? p->Height : -1;
}

static int Max(int a, int b)
{
    return a > b ? a : b;
}

// 单右旋转 LL
static PtrToNode RotateRight(PtrToNode A)
{
    PtrToNode B = A->Left;
    A->Left = B->Right;
    B->Right = A;
    A->Height = Max(Height(A->Left), Height(A->Right)) + 1;
    B->Height = Max(Height(B->Left), Height(B->Right)) + 1;
    return B;
}

// 单左旋转 RR
static PtrToNode RotateLeft(PtrToNode A)
{
    PtrToNode B = A->Right;
    A->Right = B->Left;
    B->Left = A;
    A->Height = Max(Height(A->Left), Height(A->Right)) + 1;
    B->Height = Max(Height(B->Left), Height(B->Right)) + 1;
    return B;
}

AVLTree Insert(int x, AVLTree T)
{
    if(T == NULL)
    {
        T = malloc(sizeof(struct AVLNode));
        T->Element = x;
        T->Left = T->Right = NULL;
        T->Height = 0;
    }
    else if(x < T->Element)
    {
        T->Left = Insert(x, T->Left);
        if(Height(T->Left) - Height(T->Right) == 2)
        {
            if(x < T->Left->Element)
                T = RotateRight(T); // LL
            else
            {
                // LR：先左旋左孩子，再右旋自身
                T->Left = RotateLeft(T->Left);
                T = RotateRight(T);
            }
        }
    }
    else if(x > T->Element)
    {
        T->Right = Insert(x, T->Right);
        if(Height(T->Right) - Height(T->Left) == 2)
        {
            if(x > T->Right->Element)
                T = RotateLeft(T); // RR
            else
            {
                // RL：先右旋右孩子，再左旋自身
                T->Right = RotateRight(T->Right);
                T = RotateLeft(T);
            }
        }
    }
    T->Height = Max(Height(T->Left), Height(T->Right)) + 1;
    return T;
}

void InOrder(AVLTree T)
{
    if(T)
    {
        InOrder(T->Left);
        printf("%d ", T->Element);
        InOrder(T->Right);
    }
}

int main()
{
    AVLTree T = NULL;
    T = Insert(1,T);
    T = Insert(2,T);
    T = Insert(3,T); // RR失衡触发左旋
    printf("中序："); InOrder(T);
    return 0;
}
```

---

## 第5章 散列

### 作业5-1【中等】链地址哈希表 Insert / Find / Delete

```
#include <stdio.h>
#include <stdlib.h>

#define TABLE_SIZE 101

typedef struct ListNode {
    int key;
    struct ListNode *next;
} ListNode;
typedef ListNode *HashTable[TABLE_SIZE];

static int Hash(int key)
{
    return key % TABLE_SIZE;
}

void InitHash(HashTable H)
{
    int i;
    for(i=0;i<TABLE_SIZE;i++)
        H[i] = NULL;
}

ListNode* Find(int key, HashTable H)
{
    ListNode *p = H[Hash(key)];
    while(p != NULL && p->key != key)
        p = p->next;
    return p;
}

void Insert(int key, HashTable H)
{
    ListNode *p = Find(key, H);
    if(p != NULL) return; // 已存在，不重复插入
    int idx = Hash(key);
    ListNode *newNode = malloc(sizeof(ListNode));
    newNode->key = key;
    newNode->next = H[idx];
    H[idx] = newNode;
}

void Delete(int key, HashTable H)
{
    int idx = Hash(key);
    ListNode *p = H[idx];
    ListNode *pre = NULL;
    while(p != NULL && p->key != key)
    {
        pre = p;
        p = p->next;
    }
    if(p == NULL) return;
    if(pre == NULL)
        H[idx] = p->next;
    else
        pre->next = p->next;
    free(p);
}

int main()
{
    HashTable H;
    InitHash(H);
    Insert(202, H);
    Insert(303, H);
    printf("查找303：%p\n", Find(303,H));
    Delete(303,H);
    printf("查找303：%p\n", Find(303,H));
    return 0;
}
```

---

## 第6章 优先队列（堆）

### 作业6-1【基础】大顶堆 + 堆排序

```
#include <stdio.h>

#define MAX_HEAP 256
typedef struct {
    int arr[MAX_HEAP];
    int size;
} MaxHeap;

static void SiftUp(MaxHeap *H, int idx)
{
    while(idx > 0)
    {
        int p = (idx - 1)/2;
        if(H->arr[idx] <= H->arr[p]) break;
        int t = H->arr[idx];
        H->arr[idx] = H->arr[p];
        H->arr[p] = t;
        idx = p;
    }
}

void Insert(MaxHeap *H, int x)
{
    H->arr[H->size++] = x;
    SiftUp(H, H->size-1);
}

static void SiftDown(MaxHeap *H, int idx)
{
    int child;
    int tmp = H->arr[idx];
    for(; 2*idx+1 < H->size; idx = child)
    {
        child = 2*idx+1;
        if(child+1 < H->size && H->arr[child+1] > H->arr[child])
            child++;
        if(H->arr[child] > tmp)
            H->arr[idx] = H->arr[child];
        else
            break;
    }
    H->arr[idx] = tmp;
}

int DeleteMax(MaxHeap *H)
{
    int max = H->arr[0];
    H->arr[0] = H->arr[--H->size];
    SiftDown(H,0);
    return max;
}

// 堆排序：原地，输出升序
void HeapSort(int a[], int n)
{
    MaxHeap H;
    H.size = 0;
    int i;
    for(i=0;i<n;i++) Insert(&H, a[i]);
    for(i = n-1; i >=0; i--)
        a[i] = DeleteMax(&H);
}

int main()
{
    int a[] = {3,1,4,1,5,9,2,6};
    int n = sizeof(a)/sizeof(a[0]);
    HeapSort(a,n);
    for(int i=0;i<n;i++) printf("%d ", a[i]);
    return 0;
}
```

---

## 第7章 排序

### 作业7-1【中等】快速排序（三数取中pivot）

```
#include <stdio.h>

static void Swap(int *a, int *b)
{
    int t = *a; *a = *b; *b = t;
}

static int Median3(int a[], int left, int right)
{
    int mid = (left + right)/2;
    if(a[left] > a[mid]) Swap(&a[left], &a[mid]);
    if(a[left] > a[right]) Swap(&a[left], &a[right]);
    if(a[mid] > a[right]) Swap(&a[mid], &a[right]);
    // 中位数放到right-1位置
    Swap(&a[mid], &a[right-1]);
    return a[right-1];
}

void QSort(int a[], int left, int right)
{
    if(left + 5 <= right)
    {
        int pivot = Median3(a, left, right);
        int i = left;
        int j = right -1;
        for(;;)
        {
            while(a[++i] < pivot);
            while(a[--j] > pivot);
            if(i < j) Swap(&a[i], &a[j]);
            else break;
        }
        Swap(&a[i], &a[right-1]);
        QSort(a, left, i-1);
        QSort(a, i+1, right);
    }
    else
    {
        // 小规模用插入排序
        int p, q;
        for(p = left+1; p <= right; p++)
        {
            int tmp = a[p];
            for(q = p; q>left && a[q-1]>tmp; q--)
                a[q] = a[q-1];
            a[q] = tmp;
        }
    }
}

void QuickSort(int a[], int n)
{
    QSort(a, 0, n-1);
}

int main()
{
    int arr[] = {8,1,4,9,0,3,5,2,7,6};
    int n = sizeof(arr)/sizeof(arr[0]);
    QuickSort(arr,n);
    for(int i=0;i<n;i++) printf("%d ", arr[i]);
    return 0;
}
```

>
> 这个版本就是Weiss原书快排实现：三数取中 + 小数组插入排序优化。

---

## 第8章 不相交集 Union-Find

### 作业8-1【基础】按秩合并 + 路径压缩

```
#include <stdio.h>

#define N 100
int parent[N];
int rank[N];

void InitSet(int n)
{
    int i;
    for(i=0;i<n;i++)
    {
        parent[i] = i;
        rank[i] = 0;
    }
}

int Find(int x)
{
    if(parent[x] != x)
        parent[x] = Find(parent[x]); // 路径压缩
    return parent[x];
}

void Union(int x, int y)
{
    int rx = Find(x);
    int ry = Find(y);
    if(rx == ry) return;
    // 按秩合并，矮树挂高树
    if(rank[rx] < rank[ry])
        parent[rx] = ry;
    else
    {
        parent[ry] = rx;
        if(rank[rx] == rank[ry])
            rank[rx]++;
    }
}

int main()
{
    InitSet(10);
    Union(1,2);
    Union(2,3);
    printf("Find(3)=%d, Find(1)=%d\n", Find(3), Find(1));
    return 0;
}
```

---

## 第9章 图

### 作业9-1【中等】邻接表 BFS（无权最短路径）

```
#include <stdio.h>
#include <stdlib.h>
#define INF -1

typedef struct AdjNode {
    int v;
    struct AdjNode *next;
} AdjNode;

#define V_MAX 100
AdjNode *graph[V_MAX];
int dist[V_MAX];
int queue[V_MAX];
int front,rear;

void AddEdge(int u, int v)
{
    AdjNode *n = malloc(sizeof(AdjNode));
    n->v = v;
    n->next = graph[u];
    graph[u] = n;
}

void BFS(int start, int n)
{
    int i;
    for(i=0;i<n;i++) dist[i]=INF;
    front=rear=0;
    dist[start] = 0;
    queue[rear++] = start;
    while(front < rear)
    {
        int u = queue[front++];
        AdjNode *p = graph[u];
        while(p != NULL)
        {
            int v = p->v;
            if(dist[v]==INF)
            {
                dist[v] = dist[u]+1;
                queue[rear++] = v;
            }
            p = p->next;
        }
    }
}

int main()
{
    AddEdge(0,1); AddEdge(0,2);
    AddEdge(1,3); AddEdge(2,3);
    BFS(0,4);
    for(int i=0;i<4;i++)
        printf("0到%d最短距离：%d\n", i, dist[i]);
    return 0;
}
```

---

# 工程目录打包方案（如果你要把所有代码拆成独立文件）

```
weiss-ds/
├── list.c/h        // 链表、栈、环形队列
├── bst.c/h         // BST
├── avl.c/h         // AVL树
├── hash.c/h        // 链地址哈希
├── heap.c/h        // 二叉堆、堆排序
├── sort.c/h        // 快排（三数取中）
├── uf.c/h          // 并查集
├── graph.c/h       // BFS图
└── main.c          // 测试入口
```